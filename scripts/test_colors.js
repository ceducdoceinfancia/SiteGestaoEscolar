const fs = require('fs');

const css = fs.readFileSync('styles.css', 'utf8');

const regex = /color:\s*(#fff|#ffffff|white)[^;]*;/gi;
let match;
const matches = [];

while ((match = regex.exec(css)) !== null) {
  // Find the block this belongs to
  const upToMatch = css.substring(0, match.index);
  const lastBrace = upToMatch.lastIndexOf('}');
  const blockStart = css.indexOf('{', lastBrace === -1 ? 0 : lastBrace);
  const selectorStr = css.substring(lastBrace === -1 ? 0 : lastBrace + 1, blockStart).trim();
  
  if (selectorStr && !matches.includes(selectorStr)) {
    matches.push(selectorStr);
  }
}

console.log("Selectors with white text:");
console.log(matches.join('\n'));
