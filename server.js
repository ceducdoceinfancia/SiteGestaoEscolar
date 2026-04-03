const http = require("http");
const fs = require("fs");
const fsp = require("fs/promises");
const path = require("path");
const crypto = require("crypto");
const { URL } = require("url");

const seed = require("./data/seed");
const { getDb, setDb, loadDbFromDisk, persistDb, writeJsonAtomic, DATA_FILE } = require("./src/db");
const { TOKEN_KEY, SESSION_TTL_MS, createSession, cleanExpiredSessions, requireAuth, requireAdmin, sanitizeUser, verifyPassword, hashPassword } = require("./src/auth");
const { nextId, isValidIsoDate, todayIso, deepCopy, parseImageDataUrl, parseDocumentDataUrl, removeManagedUploadFile, isValidMediaSrc, parseJsonBody, sendJson, ALLOWED_MEDIA_UPLOAD_TYPES, MANAGED_MEDIA_PREFIX, sanitizeSiteTexts, sanitizeSiteCustomBlocks, buildDefaultSiteCustomBlocks, sanitizeSiteHomeCardsInput, sanitizeSiteFaqsInput } = require("./src/utils");
const { handleLogin, handleGetMessages, handleSendMessage, sanitizeSiteContent, buildBootstrapResponse } = require("./src/routes");
const PORT = Number(process.env.PORT || 3000);
const ROOT_DIR = __dirname;
const PUBLIC_DIR = path.join(ROOT_DIR, "public");
const UPLOADS_DIR = path.join(ROOT_DIR, "assets", "images");
const PRIVATE_FILES_DIR = path.join(ROOT_DIR, "data", "private_uploads");
const PRIVATE_FILE_PREFIX = "private://";
const MAX_BODY_SIZE = 8 * 1024 * 1024;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
};

const ALLOWED_DOC_STATUSES = new Set(["Pendente", "Em análise", "Disponivel", "Aprovado"]);
const ALLOWED_SEGMENTS = new Set(["infantil", "fundamental"]);
const ALLOWED_TARGETS = new Set(["all", "infantil", "fundamental"]);
const ALLOWED_PUBLIC_PAGES = new Set(["home", "institution", "education", "convênios", "mural", "login", "transição", "avaliação", "inclusao", "comunicação", "portal", "segurança"]);
const MAX_HOME_CARDS = 12;
const MAX_FAQS = 20;
const MAX_MEDIA_SRC_LENGTH = 260;
const MAX_MEDIA_UPLOAD_BYTES = 4 * 1024 * 1024;
const MAX_SITE_TEXT_ENTRIES = 500;
const MAX_SITE_TEXT_KEY_LENGTH = 80;
const MAX_SITE_TEXT_VALUE_LENGTH = 1200;
const SITE_PAGE_KEYS = ["home", "institution", "education", "convênios", "mural", "login", "transição", "avaliação", "inclusao", "comunicação", "portal", "segurança"];
const MAX_CUSTOM_BLOCKS_PER_PAGE = 40;
const ALLOWED_CUSTOM_BLOCK_TYPES = new Set([
  "text",
  "image",
  "button",
  "divider",
  "spacer",
  "placeholder",
  "youtube",
  "map",
  "embed",
  "drive",
  "carousel",
  "calendar",
  "docs",
  "slides",
  "sheets",
  "forms",
  "charts",
  "collapsible",
  "social",
  "columns2",
  "columns3",
  "toc",
  "testimonials",
  "pricing",
  "cta-banner",
]);

const DEFAULT_SITE_MEDIA = buildDefaultSiteMedia();
const ALLOWED_MEDIA_KEYS = new Set(Object.keys(DEFAULT_SITE_MEDIA));

const sessions = new Map();
let db = null;
const generatedSeedCredentials = [];
const TRUST_PROXY = String(process.env.TRUST_PROXY || "false").toLowerCase() === "true";

// Auth Cookies Cookie options
const COOKIE_OPTIONS = `HttpOnly; Path=/; SameSite=Lax${process.env.NODE_ENV === "production" ? "; Secure" : ""}`;

function sanitizePlainText(value, options = {}) {
  const maxLen = Number.isFinite(options.maxLen) ? Math.max(1, Math.floor(options.maxLen)) : 300;
  const allowNewLines = options.allowNewLines === true;
  let normalized = String(value || "");
  normalized = allowNewLines
    ? normalized.replace(/\r\n/g, "\n").replace(/\r/g, "\n")
    : normalized.replace(/\s+/g, " ");
  normalized = normalized.replace(/<[^>]*>/g, "");
  normalized = allowNewLines ? normalized.replace(/[^\S\n]+/g, " ") : normalized;
  normalized = normalized.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
  if (allowNewLines) {
    normalized = normalized.replace(/\n{3,}/g, "\n\n");
  }
  return normalized.trim().slice(0, maxLen);
}

function createStrongRandomPassword() {
  return crypto.randomBytes(18).toString("base64url");
}

function resolveSeedUserPassword(user) {
  const userIdToken = String(user && user.id ? user.id : "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "_");
  const byId = userIdToken ? process.env[`SEED_PASSWORD_${userIdToken}`] : "";
  const byRole = user && user.role === "admin" ? process.env.SEED_ADMIN_PASSWORD : process.env.SEED_PARENT_PASSWORD;
  const legacy = user && user.password ? String(user.password || "").trim() : "";
  const resolved = String(byId || byRole || legacy || "").trim();
  if (resolved) return resolved;

  if (process.env.NODE_ENV === "production") {
    const safeEmail = String(user && user.email ? user.email : "usuario-sem-email");
    throw new Error(`Senha de bootstrap ausente para ${safeEmail}. Configure as variáveis de ambiente de seed.`);
  }

  const generated = createStrongRandomPassword();
  generatedSeedCredentials.push({
    email: String(user && user.email ? user.email : "usuario-sem-email"),
    password: generated,
  });
  return generated;
}

function getClientIp(req) {
  if (TRUST_PROXY) {
    const forwarded = String(req.headers["x-forwarded-for"] || "")
      .split(",")[0]
      .trim();
    if (forwarded) return forwarded.slice(0, 128);
  }

  const remote = String(req.socket && req.socket.remoteAddress ? req.socket.remoteAddress : "unknown").trim();
  return remote || "unknown";
}

initialize()
  .then(() => {
    const server = http.createServer(requestHandler);
    server.listen(PORT, "0.0.0.0", () => {
      console.log(`Servidor ativo em http://0.0.0.0:${PORT} (Modo: ${process.env.NODE_ENV || "development"})`);
    });
  })
  .catch((error) => {
    console.error("Falha ao iniciar servidor:", error);
    process.exit(1);
  });

setInterval(() => cleanExpiredSessions(sessions), 60 * 1000).unref();

async function initialize() {
  await fsp.mkdir(UPLOADS_DIR, { recursive: true });
  await fsp.mkdir(PRIVATE_FILES_DIR, { recursive: true });
  await ensureDataFile();
  const loadedDb = await loadDbFromDisk();
  setDb(loadedDb);
  db = loadedDb;
  generatedSeedCredentials.length = 0;
  const rotatedWeakPasswords = rotateWeakSeedPasswords(db);
  if (rotatedWeakPasswords && generatedSeedCredentials.length) {
    console.warn("[SECURITY] Senhas fracas legadas foram rotacionadas automaticamente:");
    generatedSeedCredentials.forEach((item) => {
      console.warn(` - ${item.email}: ${item.password}`);
    });
  }
  if (ensureSiteContentStructure() || rotatedWeakPasswords) {
    await persistDb();
  }
}

async function ensureDataFile() {
  await fsp.mkdir(path.dirname(DATA_FILE), { recursive: true });

  try {
    await fsp.access(DATA_FILE, fs.constants.F_OK);
  } catch (_error) {
    generatedSeedCredentials.length = 0;
    const seeded = buildSeedDatabase();
    await writeJsonAtomic(DATA_FILE, seeded);
    if (generatedSeedCredentials.length) {
      console.warn("[SECURITY] Senhas iniciais geradas automaticamente (ambiente não produtivo):");
      generatedSeedCredentials.forEach((item) => {
        console.warn(` - ${item.email}: ${item.password}`);
      });
    }
  }
}

function buildSeedDatabase() {
  const now = new Date().toISOString();
  return {
    version: 1,
    createdAt: now,
    updatedAt: now,
    users: seed.users.map((user) => {
      const password = resolveSeedUserPassword(user);
      const { hash, salt } = hashPassword(password);
      return {
        id: user.id,
        role: user.role,
        name: user.name,
        email: user.email.toLowerCase(),
        studentIds: Array.isArray(user.studentIds) ? [...user.studentIds] : [],
        passwordHash: hash,
        passwordSalt: salt,
      };
    }),
    students: deepCopy(seed.students),
    documents: deepCopy(seed.documents),
    invoices: deepCopy(seed.invoices),
    announcements: deepCopy(seed.announcements),
    mural: seed.mural && Array.isArray(seed.mural) ? deepCopy(seed.mural) : [],
    messages: seed.messages && Array.isArray(seed.messages) ? deepCopy(seed.messages) : [],
    siteContent: buildDefaultSiteContent(),
  };
}

function rotateWeakSeedPasswords(currentDb) {
  if (!currentDb || !Array.isArray(currentDb.users)) return false;
  const weakPasswords = ["123456", "admin123", "Admin@DoceInfancia2026!"];
  let changed = false;

  currentDb.users.forEach((user) => {
    if (!user || !user.passwordSalt || !user.passwordHash) return;
    const weakMatch = weakPasswords.some((candidate) => {
      try {
        return verifyPassword(candidate, user.passwordSalt, user.passwordHash);
      } catch (_error) {
        return false;
      }
    });
    if (!weakMatch) return;

    const nextPassword = resolveSeedUserPassword(user);
    const { hash, salt } = hashPassword(nextPassword);
    user.passwordHash = hash;
    user.passwordSalt = salt;
    generatedSeedCredentials.push({
      email: String(user.email || user.id || "usuario-sem-email"),
      password: nextPassword,
    });
    changed = true;
  });

  return changed;
}

function buildDefaultSiteContent() {
  const raw = seed.siteContent && typeof seed.siteContent === "object" ? seed.siteContent : {};
  const homeCards = Array.isArray(raw.homeCards) ? raw.homeCards : [];
  const faqs = Array.isArray(raw.faqs) ? raw.faqs : [];

  return {
    homeCards: homeCards.map((item) => ({
      id: String(item.id || nextId("hc")),
      title: String(item.title || "").trim(),
      description: String(item.description || "").trim(),
      linkPage: ALLOWED_PUBLIC_PAGES.has(String(item.linkPage || "")) ? String(item.linkPage) : "login",
    })),
    faqs: faqs.map((item) => ({
      id: String(item.id || nextId("fq")),
      question: String(item.question || "").trim(),
      answer: String(item.answer || "").trim(),
    })),
    media: buildDefaultSiteMedia(raw.media),
    texts: sanitizeSiteTexts(raw.texts),
    customBlocks: sanitizeSiteCustomBlocks(raw.customBlocks),
  };
}

function buildDefaultSiteMedia(rawMedia) {
  const source =
    rawMedia && typeof rawMedia === "object"
      ? rawMedia
      : seed.siteContent && typeof seed.siteContent.media === "object"
        ? seed.siteContent.media
        : {};
  const output = {};
  const fallback = {
    heroSlide1: "assets/images/kids-collective-1.jpg",
    heroSlide2: "assets/images/kids-didactic-toys.jpg",
    heroSlide3: "assets/images/kids-classroom-group.jpg",
    pageHeroInstitution: "assets/images/kids-ludic-activity.jpg",
    pageHeroEducation: "assets/images/kids-team-work.jpg",
    pageHeroContact: "assets/images/kids-workshop-group.jpg",
    pageHeroLogin: "assets/images/kids-circle-play.jpg",
    pageHeroTransicao: "assets/images/kids-collective-1.jpg",
    pageHeroAvaliacao: "assets/images/kids-ludic-activity.jpg",
    pageHeroInclusao: "assets/images/kids-cognitive-activity.jpg",
    pageHeroComunicacao: "assets/images/kids-workshop-group.jpg",
    pageHeroPortal: "assets/images/kids-team-work.jpg",
    pageHeroSeguranca: "assets/images/kids-circle-play.jpg",
    teachingInfantil: "assets/images/kids-collective-1.jpg",
    teachingFundamental: "assets/images/kids-team-work.jpg",
    teachingProjects: "assets/images/kids-didactic-toys.jpg",
    teachingSupport: "assets/images/kids-workshop-group.jpg",
    videoPlaceholder: "assets/images/kids-classroom-group.jpg",
    mapPlaceholder: "assets/images/kids-ludic-activity.jpg",
    homeRibbon1: "assets/images/kids-collective-1.jpg",
    homeRibbon2: "assets/images/kids-didactic-toys.jpg",
    homeRibbon3: "assets/images/kids-active-learning.jpg",
    institution1: "assets/images/kids-ludic-activity.jpg",
    institution2: "assets/images/kids-circle-play.jpg",
    institution3: "assets/images/kids-cognitive-activity.jpg",
    education1: "assets/images/kids-classroom-group.jpg",
    education2: "assets/images/kids-workshop-group.jpg",
    education3: "assets/images/kids-team-work.jpg",
    contact1: "assets/images/kids-collective-1.jpg",
    contact2: "assets/images/kids-didactic-toys.jpg",
    login1: "assets/images/kids-circle-play.jpg",
    newsFeatureMain: "assets/images/kids-active-learning.jpg",
    newsItem1: "assets/images/kids-collective-1.jpg",
    newsItem2: "assets/images/kids-classroom-group.jpg",
    newsItem3: "assets/images/kids-workshop-group.jpg",
    structure1: "assets/images/kids-classroom-group.jpg",
    structure2: "assets/images/kids-ludic-activity.jpg",
    structure3: "assets/images/kids-didactic-toys.jpg",
    structure4: "assets/images/kids-team-work.jpg",
  };

  for (const [key, fallbackSrc] of Object.entries(fallback)) {
    const rawValue = String(source[key] || fallbackSrc).trim();
    output[key] = isValidMediaSrc(rawValue) ? rawValue : fallbackSrc;
  }

  return output;
}

function sanitizeSiteMedia(media) {
  const source = media && typeof media === "object" ? media : {};
  const output = {};
  for (const [key, fallbackSrc] of Object.entries(DEFAULT_SITE_MEDIA)) {
    const rawValue = String(source[key] || "").trim();
    output[key] = isValidMediaSrc(rawValue) ? rawValue : fallbackSrc;
  }
  return output;
}

function ensureSiteContentStructure() {
  const db = getDb();
  const before = JSON.stringify(db.siteContent || null);
  let changed = false;
  if (!db.siteContent || typeof db.siteContent !== "object") {
    db.siteContent = buildDefaultSiteContent();
    return true;
  }

  if (!Array.isArray(db.siteContent.homeCards)) {
    db.siteContent.homeCards = [];
    changed = true;
  }

  if (!Array.isArray(db.siteContent.faqs)) {
    db.siteContent.faqs = [];
    changed = true;
  }

  if (!db.siteContent.media || typeof db.siteContent.media !== "object") {
    db.siteContent.media = {};
    changed = true;
  }
  if (!db.siteContent.texts || typeof db.siteContent.texts !== "object") {
    db.siteContent.texts = {};
    changed = true;
  }
  if (!db.siteContent.customBlocks || typeof db.siteContent.customBlocks !== "object") {
    db.siteContent.customBlocks = buildDefaultSiteCustomBlocks();
    changed = true;
  }

  if (!Array.isArray(db.messages)) {
    db.messages = [];
    changed = true;
  }

  if (!Array.isArray(db.mural)) {
    db.mural = [];
    changed = true;
  }

  db.siteContent.homeCards = db.siteContent.homeCards
    .map((item) => ({
      id: String(item.id || nextId("hc")),
      title: String(item.title || "").trim(),
      description: String(item.description || "").trim(),
      linkPage: ALLOWED_PUBLIC_PAGES.has(String(item.linkPage || "")) ? String(item.linkPage) : "login",
    }))
    .filter((item) => item.title && item.description);

  db.siteContent.faqs = db.siteContent.faqs
    .map((item) => ({
      id: String(item.id || nextId("fq")),
      question: String(item.question || "").trim(),
      answer: String(item.answer || "").trim(),
    }))
    .filter((item) => item.question && item.answer);

  db.siteContent.media = sanitizeSiteMedia(db.siteContent.media);
  db.siteContent.texts = sanitizeSiteTexts(db.siteContent.texts);
  db.siteContent.customBlocks = sanitizeSiteCustomBlocks(db.siteContent.customBlocks);
  db.mural = sanitizeMuralEntries(db.mural);

  const after = JSON.stringify(db.siteContent);
  return changed || before !== after;
}

function sanitizeMuralEntries(entries) {
  const source = Array.isArray(entries) ? entries : [];
  return source
    .map((item) => {
      const title = String(item && item.title ? item.title : "").trim();
      const date = String(item && item.date ? item.date : "").trim();
      const description = String(item && item.description ? item.description : "").trim();
      if (!title || !isValidIsoDate(date)) return null;
      const rawImages = Array.isArray(item && item.images) ? item.images : [];
      const images = rawImages
        .map((img) => String(img || "").trim())
        .filter((img) => isValidMediaSrc(img));

      return {
        id: String(item && item.id ? item.id : nextId("m")),
        title: title.slice(0, 180),
        date,
        description: description.slice(0, 3000),
        images,
        createdAt: String(item && item.createdAt ? item.createdAt : todayIso()),
      };
    })
    .filter(Boolean);
}

function isSensitivePublicAssetPath(normalizedPath) {
  if (!String(normalizedPath || "").startsWith("/assets/images/")) return false;
  const baseName = path.basename(normalizedPath).toLowerCase();
  return baseName.startsWith("document-") || baseName.startsWith("boleto-");
}

function buildPrivateFileReference(fileName) {
  return `${PRIVATE_FILE_PREFIX}${fileName}`;
}

function resolveStoredFileAbsolutePath(storedPath) {
  const raw = String(storedPath || "").trim();
  if (!raw) return null;

  if (raw.startsWith(PRIVATE_FILE_PREFIX)) {
    const fileName = raw.slice(PRIVATE_FILE_PREFIX.length).trim();
    if (!/^[a-zA-Z0-9._-]+$/.test(fileName)) return null;
    const absolutePath = path.join(PRIVATE_FILES_DIR, fileName);
    if (!absolutePath.startsWith(PRIVATE_FILES_DIR)) return null;
    return { absolutePath, fileName };
  }

  const normalized = raw.replace(/^\//, "");
  if (!normalized.startsWith("assets/images/")) return null;
  const baseName = path.basename(normalized).toLowerCase();
  if (!(baseName.startsWith("document-") || baseName.startsWith("boleto-"))) return null;
  const absolutePath = path.join(ROOT_DIR, normalized);
  if (!absolutePath.startsWith(UPLOADS_DIR)) return null;
  return { absolutePath, fileName: path.basename(normalized) };
}

async function sendStoredFile(res, storedPath, downloadBaseName) {
  const resolved = resolveStoredFileAbsolutePath(storedPath);
  if (!resolved) {
    return sendJson(res, 404, { error: "Arquivo não encontrado." });
  }

  let stat = null;
  try {
    stat = await fsp.stat(resolved.absolutePath);
  } catch (_error) {
    return sendJson(res, 404, { error: "Arquivo não encontrado." });
  }
  if (!stat.isFile()) {
    return sendJson(res, 404, { error: "Arquivo não encontrado." });
  }

  const ext = path.extname(resolved.absolutePath).toLowerCase();
  const safeName = String(downloadBaseName || "arquivo")
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "") || "arquivo";
  const contentType = MIME_TYPES[ext] || "application/octet-stream";
  const fileName = `${safeName}${ext || ""}`;

  res.statusCode = 200;
  res.setHeader("Content-Type", contentType);
  res.setHeader("Content-Disposition", `attachment; filename=\"${fileName}\"`);
  res.setHeader("Cache-Control", "private, no-store");
  fs.createReadStream(resolved.absolutePath).pipe(res);
}

function handleDownloadDocumentFile(res, user, rawId) {
  const id = decodeURIComponent(String(rawId || ""));
  const document = db.documents.find((item) => item.id === id);
  if (!document || !document.fileUrl) {
    return sendJson(res, 404, { error: "Documento não encontrado." });
  }
  if (user.role !== "admin" && !user.studentIds.includes(document.studentId)) {
    return sendJson(res, 403, { error: "Acesso negado." });
  }
  return sendStoredFile(res, document.fileUrl, `documento-${id}`);
}

function handleDownloadInvoiceFile(res, user, rawId) {
  const id = decodeURIComponent(String(rawId || ""));
  const invoice = db.invoices.find((item) => item.id === id);
  if (!invoice || !invoice.boletoUrl) {
    return sendJson(res, 404, { error: "Boleto não encontrado." });
  }
  if (user.role !== "admin" && !user.studentIds.includes(invoice.studentId)) {
    return sendJson(res, 403, { error: "Acesso negado." });
  }
  return sendStoredFile(res, invoice.boletoUrl, `boleto-${id}`);
}

async function requestHandler(req, res) {
  const reqUrl = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const pathname = reqUrl.pathname;

  try {
    if (pathname === "/api/health" && req.method === "GET") {
      return sendJson(res, 200, { status: "ok", now: new Date().toISOString() });
    }

    if (pathname === "/api/site-content" && req.method === "GET") {
      const db = getDb();
      return sendJson(res, 200, {
        ...sanitizeSiteContent(db.siteContent),
        mural: sanitizeMuralEntries(db.mural).sort((a, b) => new Date(b.date) - new Date(a.date))
      });
    }

    if (pathname === "/api/login" && req.method === "POST") {
      const body = await parseJsonBody(req);
      const ip = getClientIp(req);
      return await handleLogin(res, body, ip, sessions);
    }

    if (pathname === "/api/logout" && req.method === "POST") {
      const auth = requireAuth(req, res, sessions, getDb());
      if (!auth.ok) return;
      sessions.delete(auth.token);
      res.setHeader("Set-Cookie", `${TOKEN_KEY}=; Expires=Thu, 01 Jan 1970 00:00:00 GMT; Path=/; HttpOnly; SameSite=Lax`);
      return sendJson(res, 200, { success: true });
    }

    if (pathname === "/api/bootstrap" && req.method === "GET") {
      const auth = requireAuth(req, res, sessions, getDb());
      if (!auth.ok) return;
      return sendJson(res, 200, buildBootstrapResponse(auth.user));
    }

    if (pathname === "/api/invoices/pay" && req.method === "PATCH") {
      const auth = requireAuth(req, res, sessions, getDb());
      if (!auth.ok) return;
      const body = await parseJsonBody(req);
      return await handleMarkInvoicePaid(res, auth.user, body);
    }

    if (pathname === "/api/messages" && req.method === "GET") {
      const auth = requireAuth(req, res, sessions, getDb());
      if (!auth.ok) return;
      return await handleGetMessages(res, auth.user);
    }

    if (pathname === "/api/messages" && req.method === "POST") {
      const auth = requireAuth(req, res, sessions, getDb());
      if (!auth.ok) return;
      const body = await parseJsonBody(req);
      return await handleSendMessage(res, auth.user, body);
    }

    if (pathname === "/api/admin/parents" && req.method === "POST") {
      const auth = requireAdmin(req, res, sessions, getDb());
      if (!auth.ok) return;
      const body = await parseJsonBody(req);
      return await handleCreateParent(res, body);
    }

    if (pathname === "/api/admin/students" && req.method === "POST") {
      const auth = requireAdmin(req, res, sessions, getDb());
      if (!auth.ok) return;
      const body = await parseJsonBody(req);
      return await handleCreateStudent(res, body);
    }

    const patchStudentMatch = pathname.match(/^\/api\/admin\/students\/([^/]+)$/);
    if (patchStudentMatch && req.method === "PATCH") {
      const auth = requireAdmin(req, res, sessions, getDb());
      if (!auth.ok) return;
      const body = await parseJsonBody(req);
      return await handleUpdateStudent(res, patchStudentMatch[1], body);
    }

    if (pathname === "/api/admin/invoices" && req.method === "POST") {
      const auth = requireAdmin(req, res, sessions, getDb());
      if (!auth.ok) return;
      const body = await parseJsonBody(req);
      return await handleCreateInvoice(res, body);
    }

    if (pathname === "/api/admin/documents" && req.method === "POST") {
      const auth = requireAdmin(req, res, sessions, getDb());
      if (!auth.ok) return;
      const body = await parseJsonBody(req);
      return await handleCreateDocument(res, body);
    }

    if (pathname === "/api/admin/announcements" && req.method === "POST") {
      const auth = requireAdmin(req, res, sessions, getDb());
      if (!auth.ok) return;
      const body = await parseJsonBody(req);
      return await handleCreateAnnouncement(res, body);
    }

    const patchAnnouncementMatch = pathname.match(/^\/api\/admin\/announcements\/([^/]+)$/);
    if (patchAnnouncementMatch && req.method === "PATCH") {
      const auth = requireAdmin(req, res, sessions, getDb());
      if (!auth.ok) return;
      const body = await parseJsonBody(req);
      return await handleUpdateAnnouncement(res, patchAnnouncementMatch[1], body);
    }

    if (pathname === "/api/admin/site-content/home-cards" && req.method === "POST") {
      const auth = requireAdmin(req, res, sessions, getDb());
      if (!auth.ok) return;
      const body = await parseJsonBody(req);
      return await handleCreateHomeCard(res, body);
    }

    if (pathname === "/api/admin/site-content/faqs" && req.method === "POST") {
      const auth = requireAdmin(req, res, sessions, getDb());
      if (!auth.ok) return;
      const body = await parseJsonBody(req);
      return await handleCreateFaq(res, body);
    }

    if (pathname === "/api/admin/site-content/media" && req.method === "POST") {
      const auth = requireAdmin(req, res, sessions, getDb());
      if (!auth.ok) return;
      const body = await parseJsonBody(req);
      return await handleUpsertMedia(res, body);
    }

    if (pathname === "/api/admin/site-content/media/upload" && req.method === "POST") {
      const auth = requireAdmin(req, res, sessions, getDb());
      if (!auth.ok) return;
      const body = await parseJsonBody(req);
      return await handleUploadMedia(res, body);
    }

    if (pathname === "/api/admin/site-content/uploads" && req.method === "POST") {
      const auth = requireAdmin(req, res, sessions, getDb());
      if (!auth.ok) return;
      const body = await parseJsonBody(req);
      return await handleUploadSiteAsset(res, body);
    }

    if (pathname === "/api/admin/site-content/texts" && req.method === "POST") {
      const auth = requireAdmin(req, res, sessions, getDb());
      if (!auth.ok) return;
      const body = await parseJsonBody(req);
      return await handleUpsertSiteTexts(res, body);
    }

    if (pathname === "/api/admin/site-content/snapshot" && req.method === "POST") {
      const auth = requireAdmin(req, res, sessions, getDb());
      if (!auth.ok) return;
      const body = await parseJsonBody(req);
      return await handleReplaceSiteContentSnapshot(res, body);
    }

    const patchDocStatusMatch = pathname.match(/^\/api\/admin\/documents\/([^/]+)\/status$/);
    if (patchDocStatusMatch && req.method === "PATCH") {
      const auth = requireAdmin(req, res, sessions, getDb());
      if (!auth.ok) return;
      const body = await parseJsonBody(req);
      return await handleUpdateDocumentStatus(res, patchDocStatusMatch[1], body);
    }

    const deleteHomeCardMatch = pathname.match(/^\/api\/admin\/site-content\/home-cards\/([^/]+)$/);
    if (deleteHomeCardMatch && req.method === "DELETE") {
      const auth = requireAdmin(req, res, sessions, getDb());
      if (!auth.ok) return;
      return await handleDeleteHomeCard(res, deleteHomeCardMatch[1]);
    }

    const deleteFaqMatch = pathname.match(/^\/api\/admin\/site-content\/faqs\/([^/]+)$/);
    if (deleteFaqMatch && req.method === "DELETE") {
      const auth = requireAdmin(req, res, sessions, getDb());
      if (!auth.ok) return;
      return await handleDeleteFaq(res, deleteFaqMatch[1]);
    }

    const deleteMediaMatch = pathname.match(/^\/api\/admin\/site-content\/media\/([^/]+)$/);
    if (deleteMediaMatch && req.method === "DELETE") {
      const auth = requireAdmin(req, res, sessions, getDb());
      if (!auth.ok) return;
      return await handleResetMedia(res, deleteMediaMatch[1]);
    }

    if (pathname === "/api/mural" && req.method === "GET") {
      const auth = requireAuth(req, res, sessions, getDb());
      if (!auth.ok) return;
      return await handleGetMural(res);
    }

    const downloadDocumentMatch = pathname.match(/^\/api\/files\/documents\/([^/]+)$/);
    if (downloadDocumentMatch && req.method === "GET") {
      const auth = requireAuth(req, res, sessions, getDb());
      if (!auth.ok) return;
      return await handleDownloadDocumentFile(res, auth.user, downloadDocumentMatch[1]);
    }

    const downloadInvoiceMatch = pathname.match(/^\/api\/files\/invoices\/([^/]+)$/);
    if (downloadInvoiceMatch && req.method === "GET") {
      const auth = requireAuth(req, res, sessions, getDb());
      if (!auth.ok) return;
      return await handleDownloadInvoiceFile(res, auth.user, downloadInvoiceMatch[1]);
    }

    if (pathname === "/api/admin/mural" && req.method === "POST") {
      const auth = requireAdmin(req, res, sessions, getDb());
      if (!auth.ok) return;
      const body = await parseJsonBody(req);
      return await handleCreateMural(res, body);
    }

    const patchMuralMatch = pathname.match(/^\/api\/admin\/mural\/([^/]+)$/);
    if (patchMuralMatch && req.method === "PATCH") {
      const auth = requireAdmin(req, res, sessions, getDb());
      if (!auth.ok) return;
      const body = await parseJsonBody(req);
      return await handleUpdateMural(res, patchMuralMatch[1], body);
    }

    const deleteMuralMatch = pathname.match(/^\/api\/admin\/mural\/([^/]+)$/);
    if (deleteMuralMatch && req.method === "DELETE") {
      const auth = requireAdmin(req, res, sessions, getDb());
      if (!auth.ok) return;
      return await handleDeleteMural(res, deleteMuralMatch[1]);
    }

    if (req.method === "GET") {
      return await serveStatic(pathname, res);
    }

    return sendJson(res, 404, { error: "Rota não encontrada." });
  } catch (error) {
    if (error && error.statusCode) {
      return sendJson(res, error.statusCode, { error: error.message });
    }

    console.error("Erro interno:", error);
    return sendJson(res, 500, { error: "Erro interno do servidor." });
  }
}

function handleCreateParent(res, body) {
  const name = sanitizePlainText(body.name, { maxLen: 120 });
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  const studentId = String(body.studentId || "").trim();

  if (!name || !email || !password) {
    return sendJson(res, 400, { error: "Nome, e-mail e senha sao obrigatorios." });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return sendJson(res, 400, { error: "E-mail inválido." });
  }

  if (password.length < 6) {
    return sendJson(res, 400, { error: "A senha deve ter pelo menos 6 caracteres." });
  }

  const emailExists = db.users.some((item) => item.email === email);
  if (emailExists) {
    return sendJson(res, 400, { error: "Ja existe um usuário com este e-mail." });
  }

  let studentIds = [];
  if (studentId) {
    const studentExists = db.students.some((item) => item.id === studentId);
    if (!studentExists) {
      return sendJson(res, 400, { error: "Aluno informado não existe." });
    }
    studentIds.push(studentId);
  }

  const { hash, salt } = hashPassword(password);

  const parent = {
    id: nextId("u"),
    role: "parent",
    name,
    email,
    studentIds,
    passwordHash: hash,
    passwordSalt: salt,
  };

  db.users.push(parent);
  return persistDb().then(() => sendJson(res, 201, { success: true, user: sanitizeUser(parent) }));
}

function handleCreateStudent(res, body) {
  const name = sanitizePlainText(body.name, { maxLen: 120 });
  const age = Number(body.age);
  const segment = String(body.segment || "").trim();
  const series = sanitizePlainText(body.series, { maxLen: 80 });
  const className = sanitizePlainText(body.className, { maxLen: 80 });
  const teacher = sanitizePlainText(body.teacher, { maxLen: 120 });
  const parentId = String(body.parentId || "").trim();

  if (!name || !series || !className || !teacher || !ALLOWED_SEGMENTS.has(segment)) {
    return sendJson(res, 400, { error: "Dados do aluno invalidos." });
  }

  if (!Number.isFinite(age) || age < 2 || age > 11) {
    return sendJson(res, 400, { error: "Idade inválida. Faixa permitida: 2 a 11 anos." });
  }

  let parent = null;
  if (parentId) {
    parent = db.users.find((item) => item.id === parentId && item.role === "parent");
    if (!parent) {
      return sendJson(res, 400, { error: "Responsavel informado não existe." });
    }
  }

  const student = {
    id: nextId("s"),
    name,
    age,
    segment,
    series,
    className,
    teacher,
    attendance: 100,
    evaluations: ["Cadastro inicial"],
    notes: "Aluno cadastrado recentemente.",
  };

  db.students.push(student);

  if (parent) {
    if (!parent.studentIds.includes(student.id)) {
      parent.studentIds.push(student.id);
    }
  }

  return persistDb().then(() => sendJson(res, 201, { success: true, student }));
}

function handleUpdateStudent(res, rawId, body) {
  const id = decodeURIComponent(String(rawId || ""));
  const student = db.students.find((item) => item.id === id);
  if (!student) {
    return sendJson(res, 404, { error: "Aluno não encontrado." });
  }

  const name = sanitizePlainText(body.name, { maxLen: 120 });
  const segment = String(body.segment || "").trim();
  const series = sanitizePlainText(body.series, { maxLen: 80 });
  const className = sanitizePlainText(body.className, { maxLen: 80 });
  const teacher = sanitizePlainText(body.teacher, { maxLen: 120 });
  const attendance = Number(body.attendance);
  const notes = sanitizePlainText(body.notes, { maxLen: 1200, allowNewLines: true });

  const evArray = Array.isArray(body.evaluations) ? body.evaluations : [];
  const evaluations = evArray
    .map((str) => sanitizePlainText(str, { maxLen: 220 }))
    .filter(Boolean);

  if (!name || !ALLOWED_SEGMENTS.has(segment) || !series || !className || !teacher) {
    return sendJson(res, 400, { error: "Dados do aluno invalidos." });
  }
  if (!Number.isFinite(attendance) || attendance < 0 || attendance > 100) {
    return sendJson(res, 400, { error: "Frequência inválida." });
  }

  student.name = name;
  student.segment = segment;
  student.series = series;
  student.className = className;
  student.teacher = teacher;
  student.attendance = attendance;
  student.evaluations = evaluations;
  student.notes = notes;

  return persistDb().then(() => sendJson(res, 200, { success: true, student }));
}

function handleMarkInvoicePaid(res, user, body) {
  const invoiceId = String(body.invoiceId || "").trim();
  if (!invoiceId) {
    return sendJson(res, 400, { error: "ID da cobranca e obrigatorio." });
  }

  const invoice = db.invoices.find((item) => item.id === invoiceId);
  if (!invoice) {
    return sendJson(res, 404, { error: "Cobranca nao encontrada." });
  }

  if (user.role !== "admin" && !user.studentIds.includes(invoice.studentId)) {
    return sendJson(res, 403, { error: "Acesso negado para esta cobranca." });
  }

  invoice.status = "Pago";
  invoice.paidAt = todayIso();

  return persistDb().then(() => sendJson(res, 200, { success: true, invoice }));
}

async function handleCreateInvoice(res, body) {
  const studentId = String(body.studentId || "").trim();
  const description = String(body.description || "").trim();
  const dueDate = String(body.dueDate || "").trim();
  const amount = Number(body.amount);
  const boletoDataUrl = String(body.boletoDataUrl || "").trim();

  if (!studentId || !description || !isValidIsoDate(dueDate) || !Number.isFinite(amount) || amount <= 0) {
    return sendJson(res, 400, { error: "Dados de cobranca invalidos." });
  }

  const studentExists = db.students.some((item) => item.id === studentId);
  if (!studentExists) {
    return sendJson(res, 404, { error: "Aluno não encontrado." });
  }

  let boletoUrl = null;
  if (boletoDataUrl) {
    const parsed = parseDocumentDataUrl(boletoDataUrl);
    if (!parsed.ok) {
      return sendJson(res, 400, { error: parsed.error });
    }

    let extension = "pdf";
    if (parsed.mimeType.startsWith("image/")) {
      const parts = parsed.mimeType.split("/");
      extension = parts[1];
    }

    const fileName = `boleto-${Date.now()}-${Math.floor(Math.random() * 10000)}.${extension}`;
    const absolutePath = path.join(PRIVATE_FILES_DIR, fileName);

    await fsp.mkdir(PRIVATE_FILES_DIR, { recursive: true });
    await fsp.writeFile(absolutePath, parsed.buffer);
    boletoUrl = buildPrivateFileReference(fileName);
  }

  const invoice = {
    id: nextId("f"),
    studentId,
    description,
    dueDate,
    amount,
    status: "Pendente",
    boletoUrl,
  };

  db.invoices.push(invoice);
  return persistDb().then(() => sendJson(res, 201, { success: true, invoice }));
}

async function handleCreateDocument(res, body) {
  const studentId = String(body.studentId || "").trim();
  const title = String(body.title || "").trim();
  const status = String(body.status || "").trim();
  const fileDataUrl = String(body.fileDataUrl || "").trim();

  if (!studentId || !title || !ALLOWED_DOC_STATUSES.has(status)) {
    return sendJson(res, 400, { error: "Dados do documento invalidos." });
  }

  const studentExists = db.students.some((item) => item.id === studentId);
  if (!studentExists) {
    return sendJson(res, 404, { error: "Aluno não encontrado." });
  }

  let fileUrl = null;
  if (fileDataUrl) {
    const parsed = parseDocumentDataUrl(fileDataUrl);
    if (!parsed.ok) {
      return sendJson(res, 400, { error: parsed.error });
    }

    let extension = "pdf";
    if (parsed.mimeType.startsWith("image/")) {
      const parts = parsed.mimeType.split("/");
      extension = parts[1];
    }

    const fileName = `document-${Date.now()}-${Math.floor(Math.random() * 10000)}.${extension}`;
    const absolutePath = path.join(PRIVATE_FILES_DIR, fileName);

    await fsp.mkdir(PRIVATE_FILES_DIR, { recursive: true });
    await fsp.writeFile(absolutePath, parsed.buffer);
    fileUrl = buildPrivateFileReference(fileName);
  }

  const document = {
    id: nextId("d"),
    studentId,
    title,
    status,
    fileUrl,
    updatedAt: todayIso(),
  };

  db.documents.push(document);
  return persistDb().then(() => sendJson(res, 201, { success: true, document }));
}

function handleUpdateDocumentStatus(res, rawId, body) {
  const id = decodeURIComponent(String(rawId || ""));
  const status = String(body.status || "").trim();

  if (!ALLOWED_DOC_STATUSES.has(status)) {
    return sendJson(res, 400, { error: "Status inválido." });
  }

  const document = db.documents.find((item) => item.id === id);
  if (!document) {
    return sendJson(res, 404, { error: "Documento não encontrado." });
  }

  document.status = status;
  document.updatedAt = todayIso();
  return persistDb().then(() => sendJson(res, 200, { success: true, document }));
}

function handleCreateAnnouncement(res, body) {
  const title = String(body.title || "").trim();
  const message = String(body.message || "").trim();
  const target = String(body.target || "all").trim();

  if (!title || !message || !ALLOWED_TARGETS.has(target)) {
    return sendJson(res, 400, { error: "Dados do recado invalidos." });
  }

  const announcement = {
    id: nextId("a"),
    title,
    message,
    target,
    createdAt: todayIso(),
  };

  db.announcements.push(announcement);
  return persistDb().then(() => sendJson(res, 201, { success: true, announcement }));
}

function handleUpdateAnnouncement(res, rawId, body) {
  const id = decodeURIComponent(String(rawId || ""));
  const announcement = db.announcements.find((item) => item.id === id);
  if (!announcement) {
    return sendJson(res, 404, { error: "Recado não encontrado." });
  }

  const title = String(body.title || "").trim();
  const message = String(body.message || "").trim();
  const target = String(body.target || "").trim();

  if (!title || !message || !ALLOWED_TARGETS.has(target)) {
    return sendJson(res, 400, { error: "Dados do recado invalidos." });
  }

  announcement.title = title;
  announcement.message = message;
  announcement.target = target;

  return persistDb().then(() => sendJson(res, 200, { success: true, announcement }));
}

function handleCreateHomeCard(res, body) {
  if (db.siteContent.homeCards.length >= MAX_HOME_CARDS) {
    return sendJson(res, 400, { error: `Limite de ${MAX_HOME_CARDS} cards atingido.` });
  }

  const title = String(body.title || "").trim();
  const description = String(body.description || "").trim();
  const linkPage = String(body.linkPage || "").trim();

  if (!title || !description || !ALLOWED_PUBLIC_PAGES.has(linkPage)) {
    return sendJson(res, 400, { error: "Dados do card invalidos." });
  }

  if (title.length > 90 || description.length > 280) {
    return sendJson(res, 400, { error: "Card excede limite de caracteres." });
  }

  const card = {
    id: nextId("hc"),
    title,
    description,
    linkPage,
  };

  db.siteContent.homeCards.push(card);
  return persistDb().then(() =>
    sendJson(res, 201, { success: true, card, siteContent: sanitizeSiteContent(db.siteContent) }),
  );
}

function handleDeleteHomeCard(res, rawId) {
  const id = decodeURIComponent(String(rawId || ""));
  const index = db.siteContent.homeCards.findIndex((item) => item.id === id);
  if (index < 0) {
    return sendJson(res, 404, { error: "Card não encontrado." });
  }

  db.siteContent.homeCards.splice(index, 1);
  return persistDb().then(() => sendJson(res, 200, { success: true, siteContent: sanitizeSiteContent(db.siteContent) }));
}

function handleCreateFaq(res, body) {
  if (db.siteContent.faqs.length >= MAX_FAQS) {
    return sendJson(res, 400, { error: `Limite de ${MAX_FAQS} perguntas atingido.` });
  }

  const question = String(body.question || "").trim();
  const answer = String(body.answer || "").trim();

  if (!question || !answer) {
    return sendJson(res, 400, { error: "Pergunta e resposta sao obrigatorias." });
  }

  if (question.length > 200 || answer.length > 650) {
    return sendJson(res, 400, { error: "Pergunta/resposta excede limite de caracteres." });
  }

  const faq = {
    id: nextId("fq"),
    question,
    answer,
  };

  db.siteContent.faqs.push(faq);
  return persistDb().then(() =>
    sendJson(res, 201, { success: true, faq, siteContent: sanitizeSiteContent(db.siteContent) }),
  );
}

function handleDeleteFaq(res, rawId) {
  const id = decodeURIComponent(String(rawId || ""));
  const index = db.siteContent.faqs.findIndex((item) => item.id === id);
  if (index < 0) {
    return sendJson(res, 404, { error: "Pergunta não encontrada." });
  }

  db.siteContent.faqs.splice(index, 1);
  return persistDb().then(() => sendJson(res, 200, { success: true, siteContent: sanitizeSiteContent(db.siteContent) }));
}

function handleUpsertMedia(res, body) {
  const key = String(body.key || "").trim();
  const src = String(body.src || "").trim();

  if (!ALLOWED_MEDIA_KEYS.has(key)) {
    return sendJson(res, 400, { error: "Chave de imagem inválida." });
  }

  if (!src || src.length > MAX_MEDIA_SRC_LENGTH || !isValidMediaSrc(src)) {
    return sendJson(res, 400, { error: "Fonte da imagem inválida." });
  }

  const previousSrc = String(db.siteContent.media[key] || "");
  db.siteContent.media[key] = src;
  return persistDb()
    .then(() => removeManagedUploadFile(previousSrc, src))
    .then(() => sendJson(res, 200, { success: true, siteContent: sanitizeSiteContent(db.siteContent) }));
}

async function handleUploadMedia(res, body) {
  const key = String(body.key || "").trim();
  const dataUrl = String(body.dataUrl || "").trim();

  if (!ALLOWED_MEDIA_KEYS.has(key)) {
    return sendJson(res, 400, { error: "Chave de imagem inválida." });
  }

  const parsed = parseImageDataUrl(dataUrl);
  if (!parsed.ok) {
    return sendJson(res, 400, { error: parsed.error });
  }

  const extension = ALLOWED_MEDIA_UPLOAD_TYPES.get(parsed.mimeType);
  if (!extension) {
    return sendJson(res, 400, { error: "Tipo de imagem não permitido." });
  }

  const fileName = `site-media-${key}-${Date.now()}-${Math.floor(Math.random() * 10000)}.${extension}`;
  const relativePath = `assets/images/${fileName}`;
  const absolutePath = path.join(ROOT_DIR, relativePath);

  if (!absolutePath.startsWith(UPLOADS_DIR)) {
    return sendJson(res, 400, { error: "Caminho de upload inválido." });
  }

  await fsp.mkdir(UPLOADS_DIR, { recursive: true });
  await fsp.writeFile(absolutePath, parsed.buffer);

  const previousSrc = String(db.siteContent.media[key] || "");
  db.siteContent.media[key] = relativePath;
  await persistDb();
  await removeManagedUploadFile(previousSrc, relativePath);
  return sendJson(res, 200, { success: true, siteContent: sanitizeSiteContent(db.siteContent) });
}

async function handleUploadSiteAsset(res, body) {
  const dataUrl = String(body.dataUrl || "").trim();
  const parsed = parseImageDataUrl(dataUrl);
  if (!parsed.ok) {
    return sendJson(res, 400, { error: parsed.error });
  }

  const extension = ALLOWED_MEDIA_UPLOAD_TYPES.get(parsed.mimeType);
  if (!extension) {
    return sendJson(res, 400, { error: "Tipo de imagem não permitido." });
  }

  const fileName = `site-asset-${Date.now()}-${Math.floor(Math.random() * 10000)}.${extension}`;
  const relativePath = `assets/images/${fileName}`;
  const absolutePath = path.join(ROOT_DIR, relativePath);

  if (!absolutePath.startsWith(UPLOADS_DIR)) {
    return sendJson(res, 400, { error: "Caminho de upload inválido." });
  }

  await fsp.mkdir(UPLOADS_DIR, { recursive: true });
  await fsp.writeFile(absolutePath, parsed.buffer);
  return sendJson(res, 200, { success: true, src: relativePath });
}

function handleResetMedia(res, rawKey) {
  const key = decodeURIComponent(String(rawKey || ""));
  if (!ALLOWED_MEDIA_KEYS.has(key)) {
    return sendJson(res, 400, { error: "Chave de imagem inválida." });
  }

  const previousSrc = String(db.siteContent.media[key] || "");
  db.siteContent.media[key] = DEFAULT_SITE_MEDIA[key];
  return persistDb()
    .then(() => removeManagedUploadFile(previousSrc, db.siteContent.media[key]))
    .then(() => sendJson(res, 200, { success: true, siteContent: sanitizeSiteContent(db.siteContent) }));
}

function handleUpsertSiteTexts(res, body) {
  const source = body && typeof body === "object" ? body : {};
  const incoming = source.texts && typeof source.texts === "object" ? source.texts : null;

  if (!incoming) {
    return sendJson(res, 400, { error: "Campo texts e obrigatório." });
  }

  const nextTexts = sanitizeSiteTexts({ ...(db.siteContent.texts || {}), ...incoming });
  db.siteContent.texts = nextTexts;
  return persistDb().then(() => sendJson(res, 200, { success: true, siteContent: sanitizeSiteContent(db.siteContent) }));
}

function handleReplaceSiteContentSnapshot(res, body) {
  const source = body && typeof body === "object" ? body : {};
  const incomingCards = Array.isArray(source.homeCards) ? source.homeCards : null;
  const incomingFaqs = Array.isArray(source.faqs) ? source.faqs : null;
  const incomingCustomBlocks = source.customBlocks && typeof source.customBlocks === "object"
    ? source.customBlocks
    : null;
  if (!incomingCards || !incomingFaqs) {
    return sendJson(res, 400, { error: "homeCards e faqs sao obrigatorios." });
  }

  const cardsResult = sanitizeSiteHomeCardsInput(incomingCards);
  if (!cardsResult.ok) {
    return sendJson(res, 400, { error: cardsResult.error });
  }

  const faqsResult = sanitizeSiteFaqsInput(incomingFaqs);
  if (!faqsResult.ok) {
    return sendJson(res, 400, { error: faqsResult.error });
  }

  db.siteContent.homeCards = cardsResult.items;
  db.siteContent.faqs = faqsResult.items;
  db.siteContent.texts = sanitizeSiteTexts(source.texts && typeof source.texts === "object" ? source.texts : db.siteContent.texts);
  db.siteContent.customBlocks = sanitizeSiteCustomBlocks(incomingCustomBlocks || db.siteContent.customBlocks);
  return persistDb().then(() => sendJson(res, 200, { success: true, siteContent: sanitizeSiteContent(db.siteContent) }));
}

function handleGetMural(res) {
  const sorted = sanitizeMuralEntries(db.mural).sort((a, b) => new Date(b.date) - new Date(a.date));
  return sendJson(res, 200, { success: true, mural: sorted });
}

function handleCreateMural(res, body) {
  const title = sanitizePlainText(body.title, { maxLen: 180 });
  const dateStr = String(body.date || "").trim();
  const description = sanitizePlainText(body.description, { maxLen: 3000, allowNewLines: true });
  const rawImages = Array.isArray(body.images) ? body.images : [];
  
  if (!title || !dateStr) {
    return sendJson(res, 400, { error: "Titulo e Data sao obrigatorios." });
  }
  if (!isValidIsoDate(dateStr)) {
    return sendJson(res, 400, { error: "Data do mural inválida." });
  }

  const processedImages = rawImages.map(img => {
    const raw = String(img).trim();
    return isValidMediaSrc(raw) ? raw : null;
  }).filter(Boolean);

  const event = {
    id: nextId("m"),
    title,
    date: dateStr,
    description,
    images: processedImages,
    createdAt: todayIso()
  };

  db.mural.push(event);
  return persistDb().then(() => sendJson(res, 201, { success: true, event }));
}

function handleUpdateMural(res, rawId, body) {
  const id = decodeURIComponent(String(rawId || ""));
  const event = db.mural.find((item) => item.id === id);
  if (!event) {
    return sendJson(res, 404, { error: "Evento não encontrado." });
  }

  const title = sanitizePlainText(body.title, { maxLen: 180 });
  const dateStr = String(body.date || "").trim();
  const hasDescription = Object.prototype.hasOwnProperty.call(body || {}, "description");
  const description = sanitizePlainText(body.description, { maxLen: 3000, allowNewLines: true });
  const rawImages = Array.isArray(body.images) ? body.images : null;

  if (title) event.title = title;
  if (dateStr && !isValidIsoDate(dateStr)) {
    return sendJson(res, 400, { error: "Data do mural inválida." });
  }
  if (dateStr) event.date = dateStr;
  if (hasDescription) event.description = description;

  if (rawImages !== null) {
    event.images = rawImages.map(img => {
      const raw = String(img).trim();
      return isValidMediaSrc(raw) ? raw : null;
    }).filter(Boolean);
  }

  return persistDb().then(() => sendJson(res, 200, { success: true, event }));
}

function handleDeleteMural(res, rawId) {
  const id = decodeURIComponent(String(rawId || ""));
  const index = db.mural.findIndex((item) => item.id === id);
  if (index < 0) {
    return sendJson(res, 404, { error: "Evento não encontrado." });
  }

  db.mural.splice(index, 1);
  return persistDb().then(() => sendJson(res, 200, { success: true }));
}

async function serveStatic(pathname, res) {
  let normalizedPath = pathname === "/" ? "/index.html" : pathname;
  normalizedPath = path.posix.normalize(normalizedPath);
  
  // Find out the absolute path preventing directory traversal
  let absolutePath;
  if (normalizedPath.startsWith("/assets/")) {
    absolutePath = path.join(ROOT_DIR, normalizedPath);
    if (!absolutePath.startsWith(path.join(ROOT_DIR, "assets"))) {
      return sendJson(res, 403, { error: "Proibido" });
    }
  } else {
    absolutePath = path.join(PUBLIC_DIR, normalizedPath);
    if (!absolutePath.startsWith(PUBLIC_DIR)) {
      return sendJson(res, 403, { error: "Proibido" });
    }
  }

  if (isSensitivePublicAssetPath(normalizedPath)) {
    return sendJson(res, 403, { error: "Acesso direto ao arquivo bloqueado." });
  }

  const extMap = Object.keys(MIME_TYPES);
  const ext = path.extname(absolutePath).toLowerCase();
  
  if (!extMap.includes(ext) && ext !== "") {
    return sendJson(res, 404, { error: "Arquivo nao encontrado." });
  }

  // Handle SPA fallback for client-side routing
  try {
    const stats = await fsp.stat(absolutePath);
    if (!stats.isFile()) throw new Error("Not a file");
    
    // Check ETag for caching
    const mtime = stats.mtimeMs.toString(16);
    const size = stats.size.toString(16);
    const etag = `W/"${size}-${mtime}"`;

    const reqEtag = res.req?.headers["if-none-match"];
    if (reqEtag === etag) {
      res.writeHead(304);
      return res.end();
    }

    // Set cache control for images and assets
    if (normalizedPath.startsWith("/assets/") || normalizedPath.startsWith("/css/") || normalizedPath.startsWith("/js/")) {
       res.setHeader("Cache-Control", "public, max-age=604800, immutable"); 
    } else {
       res.setHeader("Cache-Control", "no-cache"); 
    }

    res.setHeader("ETag", etag);
    res.setHeader("Content-Type", MIME_TYPES[ext] || "application/octet-stream");
    
    // Instead of res.writeHead we implicitly write it when stream pipes
    res.statusCode = 200;
    const stream = fs.createReadStream(absolutePath);
    stream.pipe(res);
  } catch (err) {
    // If it's a SPA route (no extension), serve index.html
    if (ext === "") {
        const indexPath = path.join(PUBLIC_DIR, "index.html");
        try {
            await fsp.access(indexPath);
            res.setHeader("Content-Type", MIME_TYPES[".html"]);
            res.setHeader("Cache-Control", "no-cache");
            res.statusCode = 200;
            return fs.createReadStream(indexPath).pipe(res);
        } catch(e) {
            return sendJson(res, 404, { error: "Arquivo nao encontrado." });
        }
    }

    return sendJson(res, 404, { error: "Arquivo nao encontrado." });
  }
}
