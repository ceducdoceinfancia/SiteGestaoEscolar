const fs = require('fs');
const path = 'styles.css';
let css = fs.readFileSync(path, 'utf8');

const newCSS = `\n\n/* High Contrast Fix for ALL Cards and Blocks */
.card, .card *,
.teaching-card, .teaching-card *,
.admin-block, .admin-block *,
.inline-block-card, .inline-block-card *,
.enrollment-copy, .enrollment-copy *,
.pricing-plan, .pricing-plan *,
.shortcut-card, .shortcut-card * {
    text-shadow: none !important;
}

/* Force dark color for text in specific places when background might be white */
.card p, .card li, .card h3, .card h4, .card h5, .card ul.list,
.teaching-card p, .teaching-card li, .teaching-card h4, .teaching-card .list,
.admin-block p, .admin-block li, .admin-block h4,
.inline-block-card p, .inline-block-card li, .inline-block-card h4,
.media-card p, .media-card li,
.agenda-card p, .agenda-card li,
.contact-card p, .contact-card li,
.enrollment-copy p, .enrollment-copy li, .enrollment-copy ul.list {
    color: #3b5275 !important;
}
.teaching-card h4, .card h4, .admin-block h4, .enrollment-copy h3 {
    color: #123e7d !important;
}

/* If teaching-card is meant to have a dark background image, we should ensure the text is readable without it too */
.teaching-card {
    background-color: #f4f8ff !important; /* light blue so it's never pure white if img fails */
    border: 1px solid #bfd9ff !important;
}
`;

if (!css.includes('/* High Contrast Fix for ALL Cards and Blocks */')) {
    fs.writeFileSync(path, css + newCSS);
    console.log("Aggressive contrast fix added.");
} else {
    // replace it
    css = css.replace(/\/\* High Contrast Fix for ALL Cards and Blocks \*\/[\s\S]*/m, newCSS.trim());
    fs.writeFileSync(path, css);
    console.log("Aggressive contrast fix updated.");
}

