const fs = require("fs");
const fsp = require("fs/promises");
const path = require("path");

const ROOT_DIR = path.join(__dirname, "..");
const DATA_FILE = path.join(ROOT_DIR, "data", "db.json");

let db = null;
let writeQueue = Promise.resolve();

async function loadDbFromDisk() {
  const content = await fsp.readFile(DATA_FILE, "utf-8");
  const parsed = JSON.parse(content);
  if (!parsed || typeof parsed !== "object") {
    throw new Error("Arquivo de dados inválido.");
  }
  return parsed;
}

function persistDb() {
  if (!db) return Promise.resolve();
  db.updatedAt = new Date().toISOString();
  writeQueue = writeQueue.then(() => writeJsonAtomic(DATA_FILE, db));
  return writeQueue;
}

async function writeJsonAtomic(filePath, value) {
  const tempPath = `${filePath}.tmp`;
  await fsp.writeFile(tempPath, JSON.stringify(value, null, 2), "utf-8");
  await fsp.rename(tempPath, filePath);
}

module.exports = {
  DATA_FILE,
  getDb: () => db,
  setDb: (newDb) => { db = newDb; },
  loadDbFromDisk,
  persistDb,
  writeJsonAtomic
};
