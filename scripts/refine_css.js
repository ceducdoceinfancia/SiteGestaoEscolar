const fs = require('fs');
const path = 'styles.css';
let css = fs.readFileSync(path, 'utf8');

// I will re-write the fix to be safer
const safeCSS = `\n\n/* High Contrast Fix for White Cards and Dynamic Blocks */
.card,
.admin-block,
.inline-block-card,
.shortcut-card,
.media-card,
.agenda-card,
.contact-card {
    text-shadow: none !important;
}

/* Force dark color for text in specific places when background might be white */
.card p, .card li, .card h3, .card h4, .card h5, .card ul.list,
.admin-block p, .admin-block li, .admin-block h4,
.inline-block-card p, .inline-block-card li, .inline-block-card h4,
.media-card p, .media-card li,
.agenda-card p, .agenda-card li,
.contact-card p, .contact-card li {
    color: #3b5275 !important;
}

/* Teaching cards without an image need a dark layout or forced dark text */
.teaching-card {
    background-color: #f4f8ff !important; /* light blue */
}
.teaching-card p, .teaching-card li, .teaching-card h4, .teaching-card .list {
    color: #123e7d !important;
    text-shadow: none !important;
}

.card h4, .admin-block h4 {
    color: #123e7d !important;
}
`;

// Replace the previous aggressive block
css = css.replace(/\/\* High Contrast Fix for ALL Cards and Blocks \*\/[\s\S]*/m, safeCSS.trim());
fs.writeFileSync(path, css);
console.log("Refined CSS fix applied.");
