const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  const browser = await puppeteer.launch({
    headless: "new",
    defaultViewport: { width: 1440, height: 1080 }
  });
  const page = await browser.newPage();
  
  // Go to Home Page
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
  await page.screenshot({ path: '/Users/jarsson/.gemini/antigravity/brain/6210b61a-abcb-4e82-acea-f38e528fc2d3/home_diagnose.webp', type: 'webp', fullPage: true });

  // Click on "Ensino"
  await page.evaluate(() => {
    const btn = Array.from(document.querySelectorAll('.public-nav-btn')).find(el => el.textContent.includes('Ensino'));
    if (btn) btn.click();
  });
  
  // Wait a bit
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: '/Users/jarsson/.gemini/antigravity/brain/6210b61a-abcb-4e82-acea-f38e528fc2d3/ensino_diagnose.webp', type: 'webp', fullPage: true });
  
  // Click on "A Instituição"
  await page.evaluate(() => {
    const btn = Array.from(document.querySelectorAll('.public-nav-btn')).find(el => el.textContent.includes('A Instituição'));
    if (btn) btn.click();
  });
  
  // Wait a bit
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: '/Users/jarsson/.gemini/antigravity/brain/6210b61a-abcb-4e82-acea-f38e528fc2d3/instituicao_diagnose.webp', type: 'webp', fullPage: true });

  await browser.close();
  console.log('Screenshots saved.');
})();
