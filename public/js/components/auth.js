async function apiRequest(url, options = {}, withAuth = true) {
  const config = {
    method: options.method || "GET",
    headers: {
      "Content-Type": "application/json",
    },
    // Ensure cookies are sent with cross-origin or same-origin requests
    credentials: "include"
  };

  if (options.body) {
    config.body = JSON.stringify(options.body);
  }

  const response = await fetch(url, config);
  const contentType = response.headers.get("content-type") || "";

  let payload = null;
  if (contentType.includes("application/json")) {
    payload = await response.json();
  }

  if (!response.ok) {
    if (response.status === 401 && withAuth) {
      clearSession();
      showPublicSite("login");
    }
    throw new Error(payload?.error || "Falha ao processar requisição.");
  }

  return payload;
}

async function initializeSession() {
  await loadPublicSiteContent();

  // We no longer rely on sessionStorage. We attempt to bootstrap directly,
  // relying on the HttpOnly cookie. If it fails, we know we're not logged in.
  try {
    await refreshBootstrap();
    enterApp();
  } catch (_error) {
    clearSession();
    showPublicSite("home");
    updateInlineEditorToolbar();
  }
}

async function onLogin(event) {
  event.preventDefault();

  const email = document.getElementById("email").value.trim().toLowerCase();
  const password = document.getElementById("password").value;

  loginError.textContent = "";

  try {
    const result = await apiRequest(
      "/api/login",
      {
        method: "POST",
        body: { email, password },
      },
      false,
    );

    // Token is now set via HttpOnly cookie by the server
    window.authToken = "cookie-auth";

    await refreshBootstrap();
    loginForm.reset();
    enterApp();
  } catch (error) {
    loginError.textContent = error.message;
  }
}

async function onLogout() {
  try {
    await apiRequest("/api/logout", { method: "POST" });
  } catch (_error) {
    // Ignore network/session errors during logout.
  }

  clearSession();
  showPublicSite("login");
}

function clearSession() {
  window.authToken = "";
  window.currentUser = null;
  window.state = { students: [], documents: [], invoices: [], announcements: [], parents: [] };
  if (window.inlineEditMode) {
    setInlineEditMode(false);
  }
}

async function refreshBootstrap() {
  const data = await apiRequest("/api/bootstrap");
  window.currentUser = data.user;

  const parents = Array.isArray(data.users)
    ? data.users.filter((item) => item.role === "parent")
    : Array.isArray(window.state.parents)
      ? window.state.parents
      : [];

  window.state = Object.assign({}, window.state, {
    students: Array.isArray(data.students) ? data.students : [],
    documents: Array.isArray(data.documents) ? data.documents : [],
    invoices: Array.isArray(data.invoices) ? data.invoices : [],
    announcements: Array.isArray(data.announcements) ? data.announcements : [],
    parents,
    mural: Array.isArray(data.mural) ? data.mural : [],
  });

  if (data.siteContent && window.sanitizePublicContent) {
    window.siteContent = window.sanitizePublicContent(data.siteContent);
  }

  return data;
}

async function submitParentForm(form) {
  const formData = new FormData(form);
  const passwordInput = String(formData.get("password") || "").trim();
  const tempPassword = `Familia@${new Date().getFullYear()}!`;

  const payload = {
    name: String(formData.get("name") || "").trim(),
    email: String(formData.get("email") || "").trim().toLowerCase(),
    password: passwordInput || tempPassword,
  };

  const studentId = String(formData.get("studentId") || "").trim();
  if (studentId) payload.studentId = studentId;

  try {
    await apiRequest("/api/admin/parents", { method: "POST", body: payload });
    form.reset();
    await refreshBootstrap();
    renderAdmin();
    const msg = passwordInput
      ? "Responsável criado com sucesso."
      : `Responsável criado com sucesso. Senha inicial: ${payload.password}`;
    setAppFeedback(msg, "success");
  } catch (error) {
    setAppFeedback(error.message, "error");
  }
}

window.apiRequest = apiRequest;
window.initializeSession = initializeSession;
window.onLogin = onLogin;
window.onLogout = onLogout;
window.clearSession = clearSession;
window.refreshBootstrap = refreshBootstrap;
window.submitParentForm = submitParentForm;
