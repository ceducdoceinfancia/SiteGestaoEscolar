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
  page.on('pageerror', error => console.log('PAGE ERROR:', error.message));
  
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
  console.log('Done.');
  await browser.close();
})();
