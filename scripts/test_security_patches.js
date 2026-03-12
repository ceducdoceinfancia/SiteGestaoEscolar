const http = require('http');
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@doceinfancia.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

if (!ADMIN_PASSWORD) {
    throw new Error("Defina ADMIN_PASSWORD para executar o teste.");
}

async function testApi() {
    console.log("\nTesting Login and Cookies...");
    const loginRes = await fetch("http://localhost:3000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD })
    });

    const cookies = loginRes.headers.get("set-cookie");
    console.log(`Login status: ${loginRes.status}, Raw set-cookie header:`, cookies);
    if (cookies && cookies.includes("HttpOnly") && cookies.includes("doceInfanciaAuthToken=")) {
        console.log("✅ HttpOnly Cookie is successfully set on login!");
    } else {
        console.log("❌ Cookie is missing or not HttpOnly!");
    }

    console.log("\nTesting Rate Limit...");
    let rateLimitHit = false;
    for (let i = 0; i < 7; i++) {
        const res = await fetch("http://localhost:3000/api/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: "invalid", password: "wrong" })
        });
        console.log(`Attempt ${i + 1}: ${res.status}`);
        if (res.status === 429) rateLimitHit = true;
    }

    if (rateLimitHit) {
        console.log("✅ Rate limit is working!");
    } else {
        console.log("❌ Rate limit failed!");
    }

    console.log("\nTesting Security Headers...");
    const staticRes = await fetch("http://localhost:3000/index.html");
    const headers = ['x-content-type-options', 'x-frame-options', 'content-security-policy'];
    let allHeadersPresent = true;
    for (const h of headers) {
        if (!staticRes.headers.has(h)) {
            console.log(`❌ Missing header: ${h}`);
            allHeadersPresent = false;
        }
    }
    if (allHeadersPresent) {
        console.log("✅ All required security headers are present!");
    }
}

testApi().catch(console.error);
