const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const artifactDir = '/Users/jarsson/.gemini/antigravity/brain/6210b61a-abcb-4e82-acea-f38e528fc2d3';
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });

  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
  
  // Wait a bit for JS hydration to complete
  await new Promise(r => setTimeout(r, 1000));
  
  await page.screenshot({ path: path.join(artifactDir, 'ppp_home_verification.webp'), type: 'webp', fullPage: true });

  await page.evaluate(() => document.querySelector('.public-nav-btn[data-public-page="institution"]').click());
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: path.join(artifactDir, 'ppp_institution_verification.webp'), type: 'webp', fullPage: true });
  
  console.log('Screenshots saved to artifacts.');
  await browser.close();
})();
