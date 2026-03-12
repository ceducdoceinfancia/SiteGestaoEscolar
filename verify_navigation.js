const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', err => console.log('PAGE ERROR:', err.toString()));

  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });

  console.log("Testing Convênios button click...");
  await page.evaluate(() => document.querySelector('.public-nav-btn[data-public-page="convenios"]').click());
  await new Promise(r => setTimeout(r, 500)); // wait for transition
  
  const conveniosVisible = await page.evaluate(() => !document.getElementById('public-convenios').classList.contains('hidden'));
  const homeHidden = await page.evaluate(() => document.getElementById('public-home').classList.contains('hidden'));
  
  console.log('Convenios visible after click:', conveniosVisible);
  console.log('Home hidden after click:', homeHidden);

  console.log("Testing Avaliação button click under public pages...");
  // Note: we can test by calling setPublicPage directly to make sure keys map correctly
  await page.evaluate(() => setPublicPage('avaliacao'));
  await new Promise(r => setTimeout(r, 300));
  
  const formVisible = await page.evaluate(() => !document.getElementById('public-avaliacao').classList.contains('hidden'));
  console.log('Avaliacao visible via js call:', formVisible);

  await browser.close();
})();
