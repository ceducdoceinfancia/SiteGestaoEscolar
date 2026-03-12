const fs = require('fs');
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@doceinfancia.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

if (!ADMIN_PASSWORD) {
  throw new Error("Defina ADMIN_PASSWORD para executar o teste.");
}

(async () => {
  const loginRes = await fetch("http://localhost:3000/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD })
  });
  
  if (!loginRes.ok) {
    console.error("Login failed", loginRes.status);
    return;
  }
  
  const setCookie = loginRes.headers.get("set-cookie");
  const token = setCookie.split(";")[0];
  
  const payload = {
    texts: {
      txt_0001: "<p><strong>Atendimento:</strong> (92) 99413 - 7068</p>" // rich html
    },
    homeCards: [
      { id: "hc1", title: "Test", description: "Test", linkPage: "login" },
      { id: "hc2", title: "Test", description: "Test", linkPage: "login" }
    ],
    faqs: [
      { id: "fq1", question: "Q", answer: "A" }
    ]
  };

  const saveRes = await fetch("http://localhost:3000/api/admin/site-content/snapshot", {
    method: "POST",
    headers: { 
      "Content-Type": "application/json",
      "Cookie": token
    },
    body: JSON.stringify(payload)
  });
  
  if (!saveRes.ok) {
    console.error("Save failed", saveRes.status);
    return;
  }
  
  const savedData = await saveRes.json();
  console.log("Save Response:", savedData.success);
  console.log("Saved HTML:", savedData.siteContent.texts.txt_0001);
})();
