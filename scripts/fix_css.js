const fs = require('fs');

const cssPath = 'styles.css';
let css = fs.readFileSync(cssPath, 'utf8');

// The issue might be that p and li elements inside .card have white text inherited from some upper element 
// like .institution-section if it has a dark background but .card has a white background.

// Let's explicitly define a dark color for .card p, .card li etc.
if (!css.includes('.card p, .card ul.list {')) {
    css += `\n\n/* High Contrast Fix for Cards */
.card p,
.card ul.list,
.card li,
.contact-card p,
.media-card p,
.agenda-card p,
.admin-block p {
    color: #3b5275;
}
`;
    fs.writeFileSync(cssPath, css);
    console.log('Added high contrast text color for .card elements.');
} else {
    console.log('.card p color already exists.');
}
