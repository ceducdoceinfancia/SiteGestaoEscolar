const fs = require('fs');
const db = JSON.parse(fs.readFileSync('./data/db.json', 'utf8'));
const html = fs.readFileSync('./index.html', 'utf8');

const keys = Object.keys(db.siteContent.texts).filter(k => k.startsWith('txt_') || k.startsWith('pagehero'));

let missing = [];
keys.forEach(k => {
  if (!html.includes(`data-edit-key="${k}"`)) {
    missing.push(k);
  }
});

console.log("Missing keys:");
console.log(missing.join(', '));
