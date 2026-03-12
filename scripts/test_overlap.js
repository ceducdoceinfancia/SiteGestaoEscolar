const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  await page.setViewport({ width: 1050, height: 800 });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
  await page.screenshot({ path: '/Users/jarsson/.gemini/antigravity/brain/9fef9068-fc27-47e8-90f2-cb35e6cc3abe/overlap_1050px.png', clip: {x: 0, y: 0, width: 1050, height: 150} });
  
  await page.setViewport({ width: 950, height: 800 });
  await page.screenshot({ path: '/Users/jarsson/.gemini/antigravity/brain/9fef9068-fc27-47e8-90f2-cb35e6cc3abe/overlap_950px.png', clip: {x: 0, y: 0, width: 950, height: 150} });
  
  await browser.close();
  console.log('Screenshots saved.');
})();
