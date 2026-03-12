const {
  sendJson,
  parseJsonBody,
  nextId,
  isManagedUploadPath,
  isValidMediaSrc,
  removeManagedUploadFile,
  ALLOWED_MEDIA_UPLOAD_TYPES,
  parseDocumentDataUrl,
  parseImageDataUrl,
  MANAGED_MEDIA_PREFIX
} = require("./utils");
const { getDb, persistDb } = require("./db");
const {
  requireAuth,
  requireAdmin,
  createSession,
  TOKEN_KEY,
  SESSION_TTL_MS,
  verifyPassword,
  sanitizeUser
} = require("./auth");

const loginAttempts = new Map();
const LOGIN_RATE_LIMIT_WINDOW_MS = 60 * 1000;
const LOGIN_MAX_ATTEMPTS = 5;
const COOKIE_OPTIONS = `HttpOnly; Path=/; SameSite=Lax${process.env.NODE_ENV === "production" ? "; Secure" : ""}`;

const ALLOWED_PUBLIC_PAGES = new Set(["home", "institution", "education", "convênios", "mural", "login", "transição", "avaliação", "inclusao", "comunicação", "portal", "segurança"]);

function sanitizeSiteContent(siteContent) {
  if (!siteContent) return {};
  const { homeCards, faqs, media, texts, customBlocks } = siteContent;
  return {
    homeCards: Array.isArray(homeCards) ? homeCards : [],
    faqs: Array.isArray(faqs) ? faqs : [],
    media: typeof media === "object" && media !== null ? media : {},
    texts: typeof texts === "object" && texts !== null ? texts : {},
    customBlocks: typeof customBlocks === "object" && customBlocks !== null ? customBlocks : { layouts: [] },
  };
}

async function handleLogin(res, body, ip, sessionsMap) {
  const db = getDb();
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");

  if (!email || !password) {
    return sendJson(res, 400, { error: "E-mail e senha são obrigatórios." });
  }

  // Rate limiting check
  const now = Date.now();
  for (const [key, record] of loginAttempts.entries()) {
    if (now - record.firstAttemptAt > LOGIN_RATE_LIMIT_WINDOW_MS) {
      loginAttempts.delete(key);
    }
  }

  const attemptRecord = loginAttempts.get(ip) || { count: 0, firstAttemptAt: now };

  if (now - attemptRecord.firstAttemptAt > LOGIN_RATE_LIMIT_WINDOW_MS) {
    attemptRecord.count = 1;
    attemptRecord.firstAttemptAt = now;
  } else {
    attemptRecord.count++;
  }
  loginAttempts.set(ip, attemptRecord);

  if (attemptRecord.count > LOGIN_MAX_ATTEMPTS) {
    return sendJson(res, 429, { error: "Muitas tentativas de login. Tente novamente mais tarde." });
  }

  const user = db.users.find((item) => item.email === email);

  let isValid = false;
  if (user) {
    isValid = verifyPassword(password, user.passwordSalt, user.passwordHash);
  }

  if (!user || !isValid) {
    return sendJson(res, 401, { error: "Credenciais inválidas." });
  }

  loginAttempts.delete(ip);

  const token = createSession(sessionsMap, user.id);
  res.setHeader("Set-Cookie", `${TOKEN_KEY}=${token}; ${COOKIE_OPTIONS}`);

  return sendJson(res, 200, {
    user: sanitizeUser(user),
    expiresAt: new Date(Date.now() + SESSION_TTL_MS).toISOString(),
  });
}

function handleGetMessages(res, user) {
  const db = getDb();
  let relevantMessages = [];

  if (user.role === "admin") {
    relevantMessages = db.messages;
  } else {
    relevantMessages = db.messages.filter(msg => msg.parentId === user.id);
  }

  return sendJson(res, 200, { messages: relevantMessages });
}

function handleSendMessage(res, user, body) {
  const db = getDb();
  const content = String(body.content || "").trim();
  const receiverId = String(body.receiverId || "").trim();

  if (!content) {
    return sendJson(res, 400, { error: "Conteúdo da mensagem é obrigatório." });
  }

  const parentId = user.role === "admin" ? receiverId : user.id;

  if (user.role === "admin" && !receiverId) {
    return sendJson(res, 400, { error: "ID do responsável é obrigatório para admin enviar mensagem." });
  }

  const message = {
    id: nextId("m"),
    senderId: user.id,
    senderRole: user.role,
    senderName: user.name,
    parentId: parentId,
    content: content,
    createdAt: new Date().toISOString(),
    read: false
  };

  db.messages.push(message);
  return persistDb().then(() => sendJson(res, 201, { success: true, message }));
}

function buildBootstrapResponse(user) {
  const db = getDb();
  const safeUser = sanitizeUser(user);
  let students = [];
  let userDocuments = [];
  let userInvoices = [];

  if (user.role === "admin") {
    students = db.students;
    userDocuments = db.documents;
    userInvoices = db.invoices;
  } else {
    students = db.students.filter((s) => user.studentIds.includes(s.id));
    userDocuments = db.documents.filter((d) => user.studentIds.includes(d.studentId));
    userInvoices = db.invoices.filter((i) => user.studentIds.includes(i.studentId));
  }

  const sortedMural = [...db.mural]
    .filter((item) => item && item.date && item.title)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
  const documentsWithDownload = userDocuments.map((item) => ({
    ...item,
    downloadUrl: item && item.fileUrl ? `/api/files/documents/${encodeURIComponent(String(item.id || ""))}` : null,
  }));
  const invoicesWithDownload = userInvoices.map((item) => ({
    ...item,
    boletoDownloadUrl: item && item.boletoUrl ? `/api/files/invoices/${encodeURIComponent(String(item.id || ""))}` : null,
  }));
  const users = user.role === "admin" ? db.users.map(sanitizeUser) : undefined;
  const parents = Array.isArray(users) ? users.filter((item) => item.role === "parent") : [];

  return {
    user: safeUser,
    siteContent: sanitizeSiteContent(db.siteContent),
    mural: sortedMural,
    students,
    documents: documentsWithDownload,
    invoices: invoicesWithDownload,
    announcements: db.announcements,
    users,
    state: {
      students,
      documents: documentsWithDownload,
      invoices: invoicesWithDownload,
      announcements: db.announcements,
      parents,
      mural: sortedMural,
    },
  };
}

// Minimal router export
module.exports = {
  handleLogin,
  handleGetMessages,
  handleSendMessage,
  buildBootstrapResponse,
  sanitizeSiteContent
};
