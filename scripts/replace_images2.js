const fs = require('fs');

const htmlPath = 'index.html';
const dbPath = 'data/db.json';

let html = fs.readFileSync(htmlPath, 'utf8');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

// 1. Get siteMedia maps from db.json
const siteMediaMap = {};
if (db.siteContent && db.siteContent.media) {
    for (const key in db.siteContent.media) {
        // Path in db.json might be assets/uploads/... but actual file is assets/images/.....
        siteMediaMap[key] = db.siteContent.media[key].split('/').pop(); 
    }
}

// 2. Map placeholder basenames to admin basenames
const placeholderToAdminMap = {};
// regex to find `<img ... src="assets/images/<placeholder>" ... data-media-key="<key>" ...` and vice versa.
const imgRegex = /<img[^>]+(?:src="assets\/images\/([^"]+)"[^>]*data-media-key="([^"]+)"|data-media-key="([^"]+)"[^>]*src="assets\/images\/([^"]+)")/gi;

let match;
while ((match = imgRegex.exec(html)) !== null) {
    const placeholder = match[1] || match[4];
    const key = match[2] || match[3];
    if (siteMediaMap[key] && !placeholder.startsWith('site-media-')) {
        placeholderToAdminMap[placeholder] = siteMediaMap[key];
    }
}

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

// 3. Replace all instances
const placeholdersToReplace = [
    'classroom_1.jpeg', 'classroom_2.jpeg', 'classroom_3.jpeg', 'classroom_4.jpeg',
    'kids-active-learning.jpg', 'kids-circle-play.jpg', 'kids-classroom-group.jpg',
    'kids-cognitive-activity.jpg', 'kids-collective-1.jpg', 'kids-didactic-toys.jpg',
    'kids-ludic-activity.jpg', 'kids-team-work.jpg', 'kids-workshop-group.jpg',
    'student-asd.png', 'student-ballet.png', 'student-down.png', 'student-judo.png', 'student-swim.png'
];

for (const placeholder of placeholdersToReplace) {
    const replacement = getReplacement(placeholder);
    // Replace carefully ensuring they don't get replaced with undefined anymore
    if (replacement) {
        const regex = new RegExp(`assets/images/${placeholder.replace(/\./g, '\\.')}`, 'g');
        html = html.replace(regex, `assets/images/${replacement}`);
    }
}

fs.writeFileSync(htmlPath, html);
console.log('Successfully completed replacements.');
