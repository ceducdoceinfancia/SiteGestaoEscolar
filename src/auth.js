const crypto = require("crypto");

const TOKEN_KEY = "doceInfanciaAuthToken";
const SESSION_TTL_MS = 1000 * 60 * 60 * 12;

function hashPassword(password, salt = crypto.randomBytes(16).toString("hex")) {
  const hash = crypto.pbkdf2Sync(password, salt, 150000, 64, "sha512").toString("hex");
  return { salt, hash };
}

function verifyPassword(password, salt, expectedHash) {
  const computed = crypto.pbkdf2Sync(password, salt, 150000, 64, "sha512").toString("hex");
  const expected = Buffer.from(expectedHash, "hex");
  const actual = Buffer.from(computed, "hex");
  if (expected.length !== actual.length) return false;
  return crypto.timingSafeEqual(expected, actual);
}

function readBearerToken(authorizationHeader) {
  if (!authorizationHeader) return "";
  const [prefix, token] = authorizationHeader.split(" ");
  if (prefix !== "Bearer" || !token) return "";
  return token.trim();
}

function readCookieToken(cookieHeader) {
  if (!cookieHeader) return "";
  const cookies = cookieHeader.split(";").map(c => c.trim());
  for (const cookie of cookies) {
    if (cookie.startsWith(`${TOKEN_KEY}=`)) {
      return cookie.substring(TOKEN_KEY.length + 1);
    }
  }
  return "";
}

function createSession(sessionsMap, userId) {
  const token = crypto.randomBytes(32).toString("hex");
  sessionsMap.set(token, {
    userId,
    createdAt: Date.now(),
    expiresAt: Date.now() + SESSION_TTL_MS,
  });
  return token;
}

function cleanExpiredSessions(sessionsMap) {
  const now = Date.now();
  for (const [token, session] of sessionsMap.entries()) {
    if (now > session.expiresAt) {
      sessionsMap.delete(token);
    }
  }
}

function requireAuth(req, res, sessionsMap, db) {
  const token = readBearerToken(req.headers.authorization) || readCookieToken(req.headers.cookie);
  if (!token) {
    sendJson(res, 401, { error: "Não autorizado. Token ausente." });
    return { ok: false };
  }

  const session = sessionsMap.get(token);
  if (!session || Date.now() > session.expiresAt) {
    sessionsMap.delete(token);
    sendJson(res, 401, { error: "Sessão inválida ou expirada." });
    return { ok: false };
  }

  const user = db.users.find((u) => u.id === session.userId);
  if (!user) {
    sendJson(res, 401, { error: "Usuário não encontrado." });
    return { ok: false };
  }

  return { ok: true, user, token };
}

function requireAdmin(req, res, sessionsMap, db) {
  const auth = requireAuth(req, res, sessionsMap, db);
  if (!auth.ok) return auth;

  if (auth.user.role !== "admin") {
    sendJson(res, 403, { error: "Acesso negado." });
    return { ok: false };
  }

  return auth;
}

function sanitizeUser(user) {
  return {
    id: user.id,
    role: user.role,
    name: user.name,
    email: user.email,
    studentIds: Array.isArray(user.studentIds) ? [...user.studentIds] : [],
  };
}

// Minimal stub for sendJson inside auth, should ideally be passed in or imported, 
// using a basic version here to avoid circular dependencies
function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}


module.exports = {
  TOKEN_KEY,
  SESSION_TTL_MS,
  hashPassword,
  verifyPassword,
  readBearerToken,
  readCookieToken,
  createSession,
  cleanExpiredSessions,
  requireAuth,
  requireAdmin,
  sanitizeUser
};
