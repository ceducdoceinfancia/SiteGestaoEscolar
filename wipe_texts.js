const fs = require('fs');
const dbPath = './data/db.json';
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
db.siteContent.texts = {};
fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));

const seedPath = './data/seed.js';
let seed = fs.readFileSync(seedPath, 'utf8');
seed = seed.replace(/texts:\s*\{[\s\S]*?\}/, `texts: {}`);
fs.writeFileSync(seedPath, seed);
console.log("Wiped all texts completely!");
