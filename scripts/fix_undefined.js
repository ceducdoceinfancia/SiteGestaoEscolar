const fs = require('fs');

const htmlPath = 'index.html';
const dbPath = 'data/db.json';

let html = fs.readFileSync(htmlPath, 'utf8');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

// 1. Get siteMedia maps from db.json
const siteMediaMap = {};
if (db.siteContent && db.siteContent.media) {
    for (const key in db.siteContent.media) {
        siteMediaMap[key] = db.siteContent.media[key].split('/').pop(); 
    }
}

// Ensure all placeholders have a map by reusing some admin images if needed
const adminImages = Object.values(siteMediaMap).filter(v => v.startsWith('site-media-'));
let fallbackAdminImageIndex = 0;

// 2. We'll use a regex to match ALL forms of assets/images/undefined WITH data-media-key
// Example 1: src="assets/images/undefined" ... data-media-key="homeRibbon1"
// Example 2: data-media-key="homeRibbon1" ... src="assets/images/undefined"
const imgRegex = /<img([^>]+)>/gi;

html = html.replace(imgRegex, (match, p1) => {
    if (p1.includes('assets/images/undefined')) {
        // extract data-media-key
        const keyMatch = p1.match(/data-media-key="([^"]+)"/);
        let replacement;
        if (keyMatch && siteMediaMap[keyMatch[1]]) {
            replacement = siteMediaMap[keyMatch[1]];
        } else {
            replacement = adminImages[fallbackAdminImageIndex % adminImages.length];
            fallbackAdminImageIndex++;
        }
        return `<img${p1.replace('assets/images/undefined', `assets/images/${replacement}`)}>`;
    }
    return match;
});

// Just in case there's any other assets/images/undefined that weren't in img tags (unlikely)
html = html.replace(/assets\/images\/undefined/g, () => {
    const replacement = adminImages[fallbackAdminImageIndex % adminImages.length];
    fallbackAdminImageIndex++;
    return `assets/images/${replacement}`;
});

fs.writeFileSync(htmlPath, html);
console.log('Successfully fixed undefined in index.html.');
