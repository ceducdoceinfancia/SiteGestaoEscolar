const puppeteer = require('puppeteer');
(async () => {
    try {
        const browser = await puppeteer.launch({ headless: true });
        const page = await browser.newPage();
        await page.setViewport({ width: 1280, height: 800 });
        console.log("Navigating...");
        await page.goto("http://localhost:3000", { waitUntil: "networkidle0" });
        await page.screenshot({ path: 'screenshot.png', fullPage: true });
        console.log("Screenshot saved to screenshot.png");
        await browser.close();
    } catch (err) {
        console.error("ERROR:", err);
    }
})();
