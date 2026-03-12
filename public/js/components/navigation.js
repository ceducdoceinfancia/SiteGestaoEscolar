function showPublicSite(page = "home") {
  const appView = document.getElementById("app-view");
  const siteView = document.getElementById("site-view");
  if (appView) appView.classList.add("hidden");
  if (siteView) siteView.classList.remove("hidden");
  setPublicPage(page);
  if (window.clearAppFeedback) window.clearAppFeedback();
  if (window.updateInlineEditorToolbar) window.updateInlineEditorToolbar();
}

function enterApp() {
  const appView = document.getElementById("app-view");
  const siteView = document.getElementById("site-view");
  if (window.inlineEditMode && window.setInlineEditMode) {
    window.setInlineEditMode(false);
  }
  if (window.stopHeroAutoRotate) window.stopHeroAutoRotate();
  window.currentTab = "overview";
  if (window.updateUserHeader) window.updateUserHeader();
  if (window.updateRoleUI) window.updateRoleUI();
  if (siteView) siteView.classList.add("hidden");
  if (appView) appView.classList.remove("hidden");
  setActiveTab("overview");
  if (window.updateInlineEditorToolbar) window.updateInlineEditorToolbar();
}

function setPublicPage(pageName) {
  if (!window.publicPages || !window.publicPages[pageName]) return;

  window.currentPublicPage = pageName;
  window.scrollTo({ top: 0, behavior: 'instant' });
  
  if (window.setActiveInlineInsertZone && window.getFirstZoneForPage) {
    window.setActiveInlineInsertZone(pageName, window.getFirstZoneForPage(pageName));
  }

  Object.entries(window.publicPages).forEach(([key, section]) => {
    if (section) section.classList.toggle("hidden", key !== pageName);
  });

  const publicPageButtons = document.querySelectorAll("[data-public-page]");
  publicPageButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.publicPage === pageName && btn.classList.contains("public-nav-btn"));
  });

  const inlinePageButtons = document.querySelectorAll("[data-inline-page]");
  inlinePageButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.inlinePage === pageName);
  });

  const loginError = document.getElementById("login-error");
  if (pageName !== "login" && loginError) {
    loginError.textContent = "";
  }

  if (pageName === "home") {
    if (window.startHeroAutoRotate) window.startHeroAutoRotate();
  } else {
    if (window.stopHeroAutoRotate) window.stopHeroAutoRotate();
  }

  if (pageName === "education") {
    if (window.setEducationStage) window.setEducationStage("infantil");
  }

  if (window.updateCustomSlotSelectionState) window.updateCustomSlotSelectionState();
  if (window.refreshScrollReveal) window.refreshScrollReveal();
  
  // Refresh editable images and text elements when navigating to a new page
  if (window.inlineEditMode) {
    if (window.registerInlineEditableElements) window.registerInlineEditableElements();
    if (window.refreshImageEditOverlays) window.refreshImageEditOverlays();
  }
}

function setActiveTab(tabName) {
  if (!window.panes || !window.panes[tabName]) return;
  if (tabName === "admin" && window.currentUser?.role !== "admin") return;

  window.currentTab = tabName;

  const tabButtons = document.querySelectorAll("[data-tab]");
  tabButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });

  Object.entries(window.panes).forEach(([key, pane]) => {
    pane.classList.toggle("hidden", key !== tabName);
  });

  if (window.clearAppFeedback) window.clearAppFeedback();
  if (window.renderCurrentTab) window.renderCurrentTab();

  if (tabName === "chat") {
    if (window.startChatPolling) window.startChatPolling();
  } else {
    if (window.stopChatPolling) window.stopChatPolling();
  }
}

// Exports
window.showPublicSite = showPublicSite;
window.enterApp = enterApp;
window.setPublicPage = setPublicPage;
window.setActiveTab = setActiveTab;
