const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const artifactDir = '/Users/jarsson/.gemini/antigravity/brain/6210b61a-abcb-4e82-acea-f38e528fc2d3';
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });

  // Load the site
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
  
  // Wait for JS execution
  await new Promise(r => setTimeout(r, 1000));
  
  // Navigate to Ensino Page
  await page.evaluate(() => {
    document.querySelector('.public-nav-btn[data-public-page="education"]').click();
  });
  await new Promise(r => setTimeout(r, 800));

  // Take a screenshot of the initial Infantil tab
  await page.screenshot({ path: path.join(artifactDir, 'ppp_ensino_infantil.webp'), type: 'webp', fullPage: true });

  // Click the Fundamental target
  await page.evaluate(() => {
    document.querySelector('.stage-btn[data-stage="fundamental"]').click();
  });
  await new Promise(r => setTimeout(r, 800));

  // Take a second screenshot to verify Fundamental tab is visible
  await page.screenshot({ path: path.join(artifactDir, 'ppp_ensino_fundamental.webp'), type: 'webp', fullPage: true });
  
  console.log('Screenshots saved to artifacts.');
  await browser.close();
})();
