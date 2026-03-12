const puppeteer = require('puppeteer');
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@doceinfancia.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

if (!ADMIN_PASSWORD) {
  throw new Error("Defina ADMIN_PASSWORD para executar o teste.");
}

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('requestfailed', request => {
    console.log(`PAGE ERR: ${request.failure().errorText} ${request.url()}`);
  });
  page.on('response', async response => {
    if (response.url().includes('/api/admin/site-content')) {
      console.log(`API RESPONSE [${response.status()}] ${response.url()}`);
      try {
        console.log(`API BODY:`, await response.text());
      } catch(e) {}
    }
  });
  
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
  
  console.log('Logging in...');
  await page.evaluate((adminEmail, adminPassword) => {
    document.getElementById("email").value = adminEmail;
    document.getElementById("password").value = adminPassword;
    document.getElementById("login-form").querySelector("button").click();
  }, ADMIN_EMAIL, ADMIN_PASSWORD);
  
  await wait(2000);
  
  console.log('Clicking Open Site Editor...');
  await page.evaluate(() => {
    const btn = document.getElementById("open-site-editor-btn");
    if(btn) btn.click();
    else console.log("Button not found!");
  });
  
  await wait(2000);

  console.log('Turning on Inline Editor...');
  await page.evaluate(() => {
    const editBtn = document.querySelector('[data-inline-editor-action="toggle"]');
    if(editBtn) editBtn.click();
  });

  await wait(2000);

  console.log('Modifying text...');
  await page.evaluate(() => {
    const p = document.querySelector('.brand-copy p[data-edit-key="txt_0004"]');
    if(p) p.innerHTML = 'Formacao integral com acolhimento, excelencia e parceria com as familias <strong>e muito mais!</strong>';
    else console.log('Text element txt_0004 not found');
  });

  await wait(1000);

  console.log('Clicking Save...');
  await page.evaluate(() => {
    const saveBtn = document.querySelector('[data-inline-editor-action="save"]');
    if(saveBtn) saveBtn.click();
  });

  await wait(3000);
  
  console.log('Done.');
  await browser.close();
})();
