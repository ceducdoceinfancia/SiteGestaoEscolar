const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', err => console.log('PAGE ERROR:', err.toString()));

  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });

  // 1. Check if accents are present in Nossos Valores
  const valoresHTML = await page.evaluate(() => {
    const el = Array.from(document.querySelectorAll('h3')).find(el => el.textContent.includes('Valores'));
    return el ? el.nextElementSibling.innerHTML : '';
  });
  console.log('Valores HTML (checking for accents):', valoresHTML.includes('Educação') || valoresHTML.includes('inclusão') || valoresHTML.includes('família'));

  // 2. Check if the select element has correct color
  const selectStyle = await page.evaluate(() => {
    const select = document.querySelector('.enrollment-form select');
    if (!select) return null;
    const style = window.getComputedStyle(select);
    return { color: style.color, backgroundColor: style.backgroundColor };
  });
  console.log('Select Computed Style:', selectStyle);

  // 3. Test "Área da família" button click
  const loginInitiallyHidden = await page.evaluate(() => document.getElementById('public-login').classList.contains('hidden'));
  console.log('Login initially hidden:', loginInitiallyHidden);
  
  await page.click('.utility-link[data-public-page="login"]');
  await new Promise(r => setTimeout(r, 500)); // wait for transition
  
  const loginHiddenAfterClick = await page.evaluate(() => document.getElementById('public-login').classList.contains('hidden'));
  const homeHiddenAfterClick = await page.evaluate(() => document.getElementById('public-home').classList.contains('hidden'));
  
  console.log('Login hidden after click:', loginHiddenAfterClick);
  console.log('Home hidden after click:', homeHiddenAfterClick);

  await browser.close();
})();
