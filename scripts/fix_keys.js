const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

let counter = 1;
html = html.replace(/<([^>]+)>/g, (match, p1) => {
  // Check if it's an element we want to add data-edit-key to
  if (/^(h[1-6]|p|li|span|button)(\s|>)/i.test(p1)) {
    // If it DOES NOT have data-edit-key, and it is NOT a closing tag
    if (!p1.includes('data-edit-key') && !p1.startsWith('/')) {
        // Exclude specific structural classes and attributes
        if (!p1.includes('class="carousel-dot') && 
            !p1.includes('class="carousel-control') &&
            !p1.includes('class="mobile-menu-toggle') &&
            !p1.includes('data-carousel-action') &&
            !p1.includes('data-inline-editor-action') &&
            !p1.includes('data-insert-block') &&
            !p1.includes('data-inline-page') &&
            !p1.includes('data-theme-preset') &&
            !p1.includes('data-media-key') &&
            !p1.includes('id="app-feedback"') &&
            !p1.includes('id="welcome-subtitle"') &&
            !p1.includes('id="welcome-title"') &&
            !p1.includes('id="interest-feedback"') &&
            !p1.includes('id="inline-block-feedback"') &&
            !p1.includes('id="inline-media-feedback"') &&
            !p1.includes('id="image-click-feedback"') &&
            !p1.includes('class="inline-builder-item-icon"') &&
            !p1.includes('class="inline-builder-item"') &&
            !p1.includes('class="utility-pill"') &&
            !p1.includes('class="edit-tool-') &&
            !p1.includes('class="tab-btn') &&
            !p1.includes('class="action-btn') &&
            !p1.includes('class="ghost-btn') &&
            !p1.includes('class="floating-') &&
            !p1.includes('class="small-btn') &&
            !p1.includes('type="submit"') &&
            !p1.includes('class="utility-link"')) {
            
            const newKey = `txt_auto_${String(counter++).padStart(3, '0')}`;
            // insert right after the tag name
            const tagNameMatch = p1.match(/^(\w+)/);
            if (tagNameMatch) {
              const tag = tagNameMatch[1];
              const rest = p1.substring(tag.length);
              return `<${tag} data-edit-key="${newKey}"${rest}>`;
            }
        }
    }
  }
  return match;
});

fs.writeFileSync('index.html', html, 'utf8');
console.log('Fixed ', counter - 1, ' missing keys!');
