const path = require("path");
const fsp = require("fs/promises");

const ROOT_DIR = path.join(__dirname, "..");
const UPLOADS_DIR = path.join(ROOT_DIR, "assets", "images");

const ALLOWED_MEDIA_UPLOAD_TYPES = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
  ["image/gif", "gif"],
]);
const MANAGED_MEDIA_PREFIX = "assets/images/site-media-";
const MAX_MEDIA_SRC_LENGTH = 260;
const MAX_MEDIA_UPLOAD_BYTES = 4 * 1024 * 1024;

function nextId(prefix) {
  return `${prefix}${Date.now()}${Math.floor(Math.random() * 1000)}`;
}

function isValidIsoDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [yearStr, monthStr, dayStr] = String(value).split("-");
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);
  if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) return false;
  if (month < 1 || month > 12 || day < 1 || day > 31) return false;

  const parsed = new Date(Date.UTC(year, month - 1, day));
  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
}

function todayIso() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function deepCopy(value) {
  return JSON.parse(JSON.stringify(value));
}

function parseImageDataUrl(dataUrl) {
  if (!dataUrl) {
    return { ok: false, error: "Imagem obrigatória para upload." };
  }

  const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,([A-Za-z0-9+/=]+)$/);
  if (!match) {
    return { ok: false, error: "Formato de imagem inválido para upload." };
  }

  const mimeType = match[1].toLowerCase();
  if (!ALLOWED_MEDIA_UPLOAD_TYPES.has(mimeType)) {
    return { ok: false, error: "Tipo de imagem não permitido." };
  }

  let buffer;
  try {
    buffer = Buffer.from(match[2], "base64");
  } catch (_error) {
    return { ok: false, error: "Conteúdo da imagem inválido." };
  }

  if (!buffer.length || buffer.length > MAX_MEDIA_UPLOAD_BYTES) {
    return { ok: false, error: "Imagem excede o limite de 4MB." };
  }

  return { ok: true, mimeType, buffer };
}

function parseDocumentDataUrl(dataUrl) {
  if (!dataUrl) {
    return { ok: false, error: "Arquivo obrigatório para upload." };
  }

  const match = dataUrl.match(/^data:([a-zA-Z0-9.+-]+\/[a-zA-Z0-9.+-]+);base64,([A-Za-z0-9+/=]+)$/);
  if (!match) {
    return { ok: false, error: "Formato de arquivo inválido para upload." };
  }

  const mimeType = match[1].toLowerCase();
  if (mimeType !== "application/pdf" && !ALLOWED_MEDIA_UPLOAD_TYPES.has(mimeType)) {
    return { ok: false, error: "Tipo de arquivo não permitido (apenas PDF ou imagens)." };
  }

  let buffer;
  try {
    buffer = Buffer.from(match[2], "base64");
  } catch (_error) {
    return { ok: false, error: "Conteúdo do arquivo inválido." };
  }

  if (!buffer.length || buffer.length > 8 * 1024 * 1024) {
    return { ok: false, error: "Arquivo excede o limite de 8MB." };
  }

  return { ok: true, mimeType, buffer };
}

async function removeManagedUploadFile(previousSrc, currentSrc = "") {
  const oldPath = String(previousSrc || "").replace(/^\//, "");
  const newPath = String(currentSrc || "").replace(/^\//, "");
  if (!isManagedUploadPath(oldPath) || oldPath === newPath) return;

  const absolutePath = path.join(ROOT_DIR, oldPath);
  if (!absolutePath.startsWith(UPLOADS_DIR)) return;

  try {
    await fsp.unlink(absolutePath);
  } catch (error) {
    if (error.code !== "ENOENT") {
      console.warn("Falha ao remover upload antigo:", error.message);
    }
  }
}

function isManagedUploadPath(value) {
  const src = String(value || "").replace(/^\//, "");
  return src.startsWith(MANAGED_MEDIA_PREFIX);
}

function isValidMediaSrc(value) {
  const src = String(value || "").trim();
  if (!src || src.length > MAX_MEDIA_SRC_LENGTH) return false;
  if (src.startsWith("assets/")) return /^[a-zA-Z0-9/_\-.]+$/.test(src);
  if (src.startsWith("/assets/")) return /^\/[a-zA-Z0-9/_\-.]+$/.test(src);
  if (src.startsWith("http://") || src.startsWith("https://")) return /^https?:\/\/[^\s]+$/i.test(src);
  return false;
}

function sendJson(res, statusCode, payload) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Content-Security-Policy", "default-src 'self'; img-src 'self' data: blob: https://cdn.jsdelivr.net; style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; frame-src 'self' https://maps.google.com https://www.google.com https://www.google.com.br https://www.youtube.com;");

  res.writeHead(statusCode);
  res.end(JSON.stringify(payload));
}

function httpError(statusCode, message) {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
}

const MAX_BODY_SIZE = 8 * 1024 * 1024;
async function parseJsonBody(req) {
  const chunks = [];
  let total = 0;

  for await (const chunk of req) {
    total += chunk.length;
    if (total > MAX_BODY_SIZE) {
      throw httpError(413, "Payload excede o limite permitido.");
    }
    chunks.push(chunk);
  }

  const raw = Buffer.concat(chunks).toString("utf-8").trim();
  if (!raw) return {};

  try {
    return JSON.parse(raw);
  } catch (_error) {
    throw httpError(400, "JSON inválido.");
  }
}

const MAX_HOME_CARDS = 12;
const MAX_FAQS = 20;

const ALLOWED_RICH_TEXT_TAGS = new Set([
  "p",
  "br",
  "strong",
  "em",
  "u",
  "s",
  "ul",
  "ol",
  "li",
  "a",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "blockquote",
  "code",
  "pre",
  "span",
]);

const DROP_RICH_TEXT_TAGS = new Set([
  "script",
  "style",
  "iframe",
  "object",
  "embed",
  "svg",
  "math",
  "form",
  "input",
  "button",
  "textarea",
  "select",
  "link",
  "meta",
]);

function escapeRichTextHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\"", "&quot;")
    .replaceAll("'", "&#39;");
}

function sanitizeLinkUrl(value, options = {}) {
  const {
    allowRelative = false,
    allowAsset = false,
    allowHash = false,
    allowMailtoTel = true,
  } = options;

  const raw = String(value || "").trim();
  if (!raw) return "";

  if (allowHash && raw === "#") return "#";

  if (allowAsset && raw.startsWith("assets/") && /^[a-zA-Z0-9/_\-.]+$/.test(raw)) {
    return raw;
  }
  if (allowAsset && raw.startsWith("/assets/") && /^\/[a-zA-Z0-9/_\-.]+$/.test(raw)) {
    return raw;
  }
  if (allowRelative && raw.startsWith("/") && /^\/[^\s"'<>]+$/.test(raw)) {
    return raw;
  }

  if (/^https?:\/\/[^\s]+$/i.test(raw)) return raw;
  if (allowMailtoTel && /^mailto:[^\s]+$/i.test(raw)) return raw;
  if (allowMailtoTel && /^tel:[0-9()+\-\s]+$/i.test(raw)) return raw;
  return "";
}

function extractAttributeValue(attributes, attributeName) {
  const pattern = new RegExp(
    `\\b${attributeName}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'>]+))`,
    "i",
  );
  const match = String(attributes || "").match(pattern);
  if (!match) return "";
  return String(match[1] || match[2] || match[3] || "").trim();
}

function sanitizeRichTextHtml(value) {
  const source = String(value || "");
  if (!source.trim()) return "";

  const noComments = source.replace(/<!--[\s\S]*?-->/g, "");
  const tagRegex = /<\/?([a-z0-9]+)([^>]*)>/gi;
  let output = "";
  let lastIndex = 0;
  let match = null;

  while ((match = tagRegex.exec(noComments))) {
    const fullTag = match[0];
    const tagName = String(match[1] || "").toLowerCase();
    const attributes = match[2] || "";
    const isClosing = fullTag.startsWith("</");

    output += escapeRichTextHtml(noComments.slice(lastIndex, match.index));
    lastIndex = tagRegex.lastIndex;

    if (DROP_RICH_TEXT_TAGS.has(tagName)) continue;
    if (!ALLOWED_RICH_TEXT_TAGS.has(tagName)) continue;

    if (isClosing) {
      if (tagName !== "br") {
        output += `</${tagName}>`;
      }
      continue;
    }

    if (tagName === "br") {
      output += "<br>";
      continue;
    }

    if (tagName === "a") {
      const hrefRaw = extractAttributeValue(attributes, "href");
      const href = sanitizeLinkUrl(hrefRaw, { allowRelative: true, allowMailtoTel: true });
      if (href) {
        output += `<a href="${escapeRichTextHtml(href)}" target="_blank" rel="noreferrer noopener">`;
      } else {
        output += "<a>";
      }
      continue;
    }

    output += `<${tagName}>`;
  }

  output += escapeRichTextHtml(noComments.slice(lastIndex));
  return output.trim();
}

function sanitizeSiteTexts(texts) {
  const MAX_SITE_TEXT_ENTRIES = 500;
  const MAX_SITE_TEXT_KEY_LENGTH = 80;

  const source = texts && typeof texts === "object" ? texts : {};
  const entries = Object.entries(source).slice(0, MAX_SITE_TEXT_ENTRIES);
  const output = {};

  for (const [rawKey, rawValue] of entries) {
    const key = String(rawKey || "").trim().toLowerCase();
    if (!key || key.length > MAX_SITE_TEXT_KEY_LENGTH) continue;
    if (!/^[a-z0-9_-]+$/.test(key)) continue;

    const value = sanitizeRichTextHtml(String(rawValue || ""));
    if (!value) continue;
    if (value.length > 2000000) continue;
    output[key] = value;
  }

  return output;
}

const SITE_PAGE_KEYS = ["home", "institution", "education", "convênios", "mural", "login", "transição", "avaliação", "inclusao", "comunicação", "portal", "segurança"];
const ALLOWED_CUSTOM_BLOCK_TYPES = new Set([
  "text", "image", "button", "divider", "spacer", "placeholder", "youtube", "map", "embed", "drive", "carousel", "calendar", "docs", "slides", "sheets", "forms", "charts", "collapsible", "social", "columns2", "columns3", "toc", "testimonials", "pricing", "cta-banner",
]);
const MAX_CUSTOM_BLOCKS_PER_PAGE = 40;
const ALLOWED_PUBLIC_PAGES = new Set(SITE_PAGE_KEYS);

function buildDefaultSiteCustomBlocks() {
  return {
    home: [],
    institution: [],
    education: [],
    convênios: [],
    mural: [],
    contact: [],
    login: [],
    transição: [],
    avaliação: [],
    inclusao: [],
    comunicação: [],
    portal: [],
    segurança: [],
  };
}

function sanitizeSiteCustomBlocks(customBlocks) {
  const source = customBlocks && typeof customBlocks === "object" ? customBlocks : {};
  const output = buildDefaultSiteCustomBlocks();

  SITE_PAGE_KEYS.forEach((page) => {
    const blocks = Array.isArray(source[page]) ? source[page] : [];
    output[page] = blocks
      .map((item) => sanitizeSingleCustomBlock(item))
      .filter(Boolean)
      .slice(0, MAX_CUSTOM_BLOCKS_PER_PAGE);
  });

  return output;
}

function sanitizeSingleCustomBlock(item) {
  const source = item && typeof item === "object" ? item : null;
  if (!source) return null;

  const id = String(source.id || "").trim().toLowerCase();
  const type = String(source.type || "").trim();
  if (!id || !/^[a-z0-9_-]+$/.test(id)) return null;
  if (!ALLOWED_CUSTOM_BLOCK_TYPES.has(type)) return null;

  const output = { id, type };
  const fields = ["title", "text", "label", "url", "url2", "text2", "text3", "targetPage", "zone"];
  fields.forEach((field) => {
    const value = String(source[field] || "").trim();
    if (!value) return;
    if (field === "zone") {
      if (/^[a-z0-9_-]{1,40}$/i.test(value)) {
        output.zone = value.toLowerCase();
      }
      return;
    }
    if (value.length > 1500) return;
    output[field] = value;
  });

  if (!output.zone) {
    output.zone = "slot-end";
  }

  if (output.targetPage && !SITE_PAGE_KEYS.includes(output.targetPage)) {
    delete output.targetPage;
  }

  if (output.url) {
    const allowAssetUrl = type === "image" || type === "carousel";
    const safeUrl = sanitizeLinkUrl(output.url, {
      allowRelative: true,
      allowAsset: allowAssetUrl,
      allowMailtoTel: true,
    });
    if (safeUrl) output.url = safeUrl;
    else delete output.url;
  }

  if (output.url2) {
    const safeUrl2 = sanitizeLinkUrl(output.url2, {
      allowRelative: true,
      allowMailtoTel: true,
    });
    if (safeUrl2) output.url2 = safeUrl2;
    else delete output.url2;
  }

  const height = Number(source.height);
  if (Number.isFinite(height) && height > 0 && height <= 800) {
    output.height = Math.round(height);
  }

  return output;
}

function sanitizeSiteHomeCardsInput(items) {
  if (!Array.isArray(items)) {
    return { ok: false, error: "Lista de cards inválida." };
  }
  if (items.length > MAX_HOME_CARDS) {
    return { ok: false, error: `Limite de ${MAX_HOME_CARDS} cards excedido.` };
  }

  const output = [];
  const seen = new Set();
  for (const item of items) {
    const id = String(item && item.id ? item.id : "").trim();
    const title = String(item && item.title ? item.title : "").trim();
    const description = String(item && item.description ? item.description : "").trim();
    const linkPage = String(item && item.linkPage ? item.linkPage : "login").trim();

    if (!id || seen.has(id)) {
      return { ok: false, error: "Card com id inválido ou duplicado." };
    }
    if (!title || !description || title.length > 90 || description.length > 280) {
      return { ok: false, error: "Card com titulo/descrição inválido." };
    }
    if (!ALLOWED_PUBLIC_PAGES.has(linkPage)) {
      return { ok: false, error: "Card com página de destino inválida." };
    }
    seen.add(id);
    output.push({ id, title, description, linkPage });
  }

  return { ok: true, items: output };
}

function sanitizeSiteFaqsInput(items) {
  if (!Array.isArray(items)) {
    return { ok: false, error: "Lista de perguntas inválida." };
  }
  if (items.length > MAX_FAQS) {
    return { ok: false, error: `Limite de ${MAX_FAQS} perguntas excedido.` };
  }

  const output = [];
  const seen = new Set();
  for (const item of items) {
    const id = String(item && item.id ? item.id : "").trim();
    const question = String(item && item.question ? item.question : "").trim();
    const answer = String(item && item.answer ? item.answer : "").trim();

    if (!id || seen.has(id)) {
      return { ok: false, error: "Pergunta com id inválido ou duplicado." };
    }
    if (!question || !answer || question.length > 200 || answer.length > 650) {
      return { ok: false, error: "Pergunta/resposta inválida." };
    }
    seen.add(id);
    output.push({ id, question, answer });
  }

  return { ok: true, items: output };
}

module.exports = {
  nextId,
  isValidIsoDate,
  todayIso,
  deepCopy,
  parseImageDataUrl,
  parseDocumentDataUrl,
  removeManagedUploadFile,
  isManagedUploadPath,
  isValidMediaSrc,
  sendJson,
  httpError,
  parseJsonBody,
  ALLOWED_MEDIA_UPLOAD_TYPES,
  MANAGED_MEDIA_PREFIX,
  sanitizeSiteTexts,
  sanitizeRichTextHtml,
  sanitizeLinkUrl,
  sanitizeSiteCustomBlocks,
  buildDefaultSiteCustomBlocks,
  sanitizeSingleCustomBlock,
  sanitizeSiteHomeCardsInput,
  sanitizeSiteFaqsInput
};
