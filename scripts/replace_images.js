const fs = require('fs');

const htmlPath = 'index.html';
const dbPath = 'data/db.json';
const imagesDir = 'assets/images';

let html = fs.readFileSync(htmlPath, 'utf8');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

// 1. Get siteMedia maps from db.json
const siteMediaMap = {};
if (db.site && db.site.media) {
    for (const key in db.site.media) {
        siteMediaMap[key] = db.site.media[key].split('/').pop(); // get basename
    }
}

// 2. Map placeholder basenames to admin basenames by finding data-media-key in HTML
const placeholderToAdminMap = {};
// We'll use a regex to find `<img ... src="assets/images/<placeholder>" ... data-media-key="<key>" ...` and vice versa.
const imgRegex = /<img[^>]+(?:src="assets\/images\/([^"]+)"[^>]*data-media-key="([^"]+)"|data-media-key="([^"]+)"[^>]*src="assets\/images\/([^"]+)")/gi;

let match;
while ((match = imgRegex.exec(html)) !== null) {
    const placeholder = match[1] || match[4];
    const key = match[2] || match[3];
    if (siteMediaMap[key] && !placeholder.startsWith('site-media-')) {
        placeholderToAdminMap[placeholder] = siteMediaMap[key];
    }
}

// Ensure all placeholders have a map by reusing some admin images if needed
const adminImages = Object.values(siteMediaMap).filter(v => v.startsWith('site-media-'));
let fallbackAdminImageIndex = 0;

function getReplacement(placeholder) {
    if (placeholderToAdminMap[placeholder]) {
        return placeholderToAdminMap[placeholder];
    }
    // Fallback: use an arbitrary admin image
    const adminImage = adminImages[fallbackAdminImageIndex % adminImages.length];
    fallbackAdminImageIndex++;
    placeholderToAdminMap[placeholder] = adminImage; // remember it
    return adminImage;
}

// 3. Replace all instances of 'assets/images/<placeholder>' with 'assets/images/<admin>' in the HTML
const placeholdersToReplace = [
    'classroom_1.jpeg', 'classroom_2.jpeg', 'classroom_3.jpeg', 'classroom_4.jpeg',
    'kids-active-learning.jpg', 'kids-circle-play.jpg', 'kids-classroom-group.jpg',
    'kids-cognitive-activity.jpg', 'kids-collective-1.jpg', 'kids-didactic-toys.jpg',
    'kids-ludic-activity.jpg', 'kids-team-work.jpg', 'kids-workshop-group.jpg',
    'student-asd.png', 'student-ballet.png', 'student-down.png', 'student-judo.png', 'student-swim.png'
];

for (const placeholder of placeholdersToReplace) {
    const replacement = getReplacement(placeholder);
    const regex = new RegExp(`assets/images/${placeholder.replace(/\./g, '\\.')}`, 'g');
    html = html.replace(regex, `assets/images/${replacement}`);
}

fs.writeFileSync(htmlPath, html);
console.log('Updated index.html replacements.');

// 4. Update db.json "assets/uploads/site-media-..." to "assets/images/site-media-..."
let dbRaw = fs.readFileSync(dbPath, 'utf8');
dbRaw = dbRaw.replace(/"assets\/uploads\/site-media-/g, '"assets/images/site-media-');
fs.writeFileSync(dbPath, dbRaw);
console.log('Updated db.json paths to assets/images/');

// 5. Delete generated matching images
let deleted = 0;
for (const placeholder of placeholdersToReplace) {
    const p = `${imagesDir}/${placeholder}`;
    if (fs.existsSync(p)) {
        fs.unlinkSync(p);
        deleted++;
    }
}
console.log(`Deleted ${deleted} generated images.`);
