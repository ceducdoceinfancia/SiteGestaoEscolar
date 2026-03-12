const puppeteer = require('puppeteer');
(async () => {
    const browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();
    page.on('console', msg => console.log('PAGE LOG:', msg.text()));
    page.on('pageerror', err => console.log('PAGE ERROR:', err.message));
    page.on('response', response => {
      if (!response.ok()) {
        console.log('FAILED URL:', response.status(), response.url());
      }
    });
    
    await page.goto("http://localhost:3000", { waitUntil: "networkidle0" });
    console.log("Page loaded");

    const result = await page.evaluate(() => {
        return {
            hasSiteView: !!document.getElementById("site-view"),
            hasPanel: !!document.querySelector(".panel"),
            hasPublicPages: !!window.publicPages,
            appJsVariables: {
               siteView: !!window.siteView,
               publicPagesDefined: typeof publicPages !== 'undefined'
            }
        };
    });
    console.log("DOM State:", result);

    await page.evaluate(() => {
        const btn = document.querySelector('[data-public-page="login"]');
        if (btn) {
            console.log("Clicking button!");
            // overwrite setPublicPage to see if it's called
            const oldSet = window.setPublicPage;
            window.setPublicPage = (...args) => {
                console.log("setPublicPage CALLED WITH:", args);
                if (oldSet) oldSet(...args);
            };
            btn.click();
        } else {
            console.log("Button not found!");
        }
    });

    await new Promise(r => setTimeout(r, 2000));
    const bodyClass = await page.evaluate(() => document.body.className);
    const loginHidden = await page.evaluate(() => document.getElementById('public-login').classList.contains('hidden'));
    
    console.log("Login hidden after click:", loginHidden);

    await browser.close();
})();
