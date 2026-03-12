var TOKEN_KEY = "doceInfanciaAuthToken";
var DEFAULT_SITE_MEDIA = {
  heroSlide1: "assets/images/kids-collective-1.jpg",
  heroSlide2: "assets/images/kids-didactic-toys.jpg",
  heroSlide3: "assets/images/kids-classroom-group.jpg",
  pageHeroInstitution: "assets/images/kids-ludic-activity.jpg",
  pageHeroEducation: "assets/images/kids-team-work.jpg",
  pageHeroContact: "assets/images/kids-workshop-group.jpg",
  pageHeroLogin: "assets/images/kids-circle-play.jpg",
  pageHeroTransicao: "assets/images/kids-collective-1.jpg",
  pageHeroAvaliacao: "assets/images/kids-ludic-activity.jpg",
  pageHeroInclusao: "assets/images/kids-cognitive-activity.jpg",
  pageHeroComunicacao: "assets/images/kids-workshop-group.jpg",
  pageHeroPortal: "assets/images/kids-team-work.jpg",
  pageHeroSeguranca: "assets/images/kids-circle-play.jpg",
  teachingInfantil: "assets/images/kids-collective-1.jpg",
  teachingFundamental: "assets/images/kids-team-work.jpg",
  teachingProjects: "assets/images/kids-didactic-toys.jpg",
  teachingSupport: "assets/images/kids-workshop-group.jpg",
  videoPlaceholder: "assets/images/kids-classroom-group.jpg",
  mapPlaceholder: "assets/images/kids-ludic-activity.jpg",
  homeRibbon1: "assets/images/kids-collective-1.jpg",
  homeRibbon2: "assets/images/kids-didactic-toys.jpg",
  homeRibbon3: "assets/images/kids-active-learning.jpg",
  institution1: "assets/images/kids-ludic-activity.jpg",
  institution2: "assets/images/kids-circle-play.jpg",
  institution3: "assets/images/kids-cognitive-activity.jpg",
  education1: "assets/images/kids-classroom-group.jpg",
  education2: "assets/images/kids-workshop-group.jpg",
  education3: "assets/images/kids-team-work.jpg",
  contact1: "assets/images/kids-collective-1.jpg",
  contact2: "assets/images/kids-didactic-toys.jpg",
  login1: "assets/images/kids-circle-play.jpg",
  newsFeatureMain: "assets/images/kids-active-learning.jpg",
  newsItem1: "assets/images/kids-collective-1.jpg",
  newsItem2: "assets/images/kids-classroom-group.jpg",
  newsItem3: "assets/images/kids-workshop-group.jpg",
  structure1: "assets/images/kids-classroom-group.jpg",
  structure2: "assets/images/kids-ludic-activity.jpg",
  structure3: "assets/images/kids-didactic-toys.jpg",
  structure4: "assets/images/kids-team-work.jpg",
};
var MEDIA_FIELD_OPTIONS = [
  { key: "heroSlide1", label: "Hero Slide 1" },
  { key: "heroSlide2", label: "Hero Slide 2" },
  { key: "heroSlide3", label: "Hero Slide 3" },
  { key: "pageHeroInstitution", label: "Hero da Instituição" },
  { key: "pageHeroEducation", label: "Hero do Ensino" },
  { key: "pageHeroContact", label: "Hero do Contato" },
  { key: "pageHeroLogin", label: "Hero do Login" },
  { key: "pageHeroTransicao", label: "Hero Transição por Etapas" },
  { key: "pageHeroAvaliacao", label: "Hero Avaliação e Devolutivas" },
  { key: "pageHeroInclusao", label: "Hero Inclusao e Apoios" },
  { key: "pageHeroComunicacao", label: "Hero Comunicação Escola-Familia" },
  { key: "pageHeroPortal", label: "Hero Portal da Família" },
  { key: "pageHeroSeguranca", label: "Hero Segurança e Bem-estar" },
  { key: "teachingInfantil", label: "Card Ensino Infantil" },
  { key: "teachingFundamental", label: "Card Ensino Fundamental" },
  { key: "teachingProjects", label: "Card Projetos" },
  { key: "teachingSupport", label: "Card Apoio Pedagógico" },
  { key: "videoPlaceholder", label: "Bloco de Vídeo" },
  { key: "mapPlaceholder", label: "Bloco de Mapa" },
  { key: "homeRibbon1", label: "Faixa Home 1" },
  { key: "homeRibbon2", label: "Faixa Home 2" },
  { key: "homeRibbon3", label: "Faixa Home 3" },
  { key: "institution1", label: "Foto Instituição 1" },
  { key: "institution2", label: "Foto Instituição 2" },
  { key: "institution3", label: "Foto Instituição 3" },
  { key: "education1", label: "Foto Ensino 1" },
  { key: "education2", label: "Foto Ensino 2" },
  { key: "education3", label: "Foto Ensino 3" },
  { key: "contact1", label: "Foto Contato 1" },
  { key: "contact2", label: "Foto Contato 2" },
  { key: "login1", label: "Foto Login" },
  { key: "newsFeatureMain", label: "Notícia Destaque" },
  { key: "newsItem1", label: "Notícia Lateral 1" },
  { key: "newsItem2", label: "Notícia Lateral 2" },
  { key: "newsItem3", label: "Notícia Lateral 3" },
  { key: "structure1", label: "Estrutura Slide 1" },
  { key: "structure2", label: "Estrutura Slide 2" },
  { key: "structure3", label: "Estrutura Slide 3" },
  { key: "structure4", label: "Estrutura Slide 4" },
];
var MAX_MEDIA_UPLOAD_BYTES = 4 * 1024 * 1024;
var ALLOWED_MEDIA_UPLOAD_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
var MAX_MEDIA_UPLOAD_DIMENSION = 1800;
var MEDIA_UPLOAD_QUALITY = 0.84;
var OPTIMIZABLE_MEDIA_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
var MEDIA_CROP_PRESETS = {
  heroSlide1: { aspectRatio: 16 / 7, maxDimension: 1800 },
  heroSlide2: { aspectRatio: 16 / 7, maxDimension: 1800 },
  heroSlide3: { aspectRatio: 16 / 7, maxDimension: 1800 },
  pageHeroInstitution: { aspectRatio: 16 / 6, maxDimension: 1800 },
  pageHeroEducation: { aspectRatio: 16 / 6, maxDimension: 1800 },
  pageHeroContact: { aspectRatio: 16 / 6, maxDimension: 1800 },
  pageHeroLogin: { aspectRatio: 16 / 6, maxDimension: 1800 },
  pageHeroTransicao: { aspectRatio: 16 / 6, maxDimension: 1800 },
  pageHeroAvaliacao: { aspectRatio: 16 / 6, maxDimension: 1800 },
  pageHeroInclusao: { aspectRatio: 16 / 6, maxDimension: 1800 },
  pageHeroComunicacao: { aspectRatio: 16 / 6, maxDimension: 1800 },
  pageHeroPortal: { aspectRatio: 16 / 6, maxDimension: 1800 },
  pageHeroSeguranca: { aspectRatio: 16 / 6, maxDimension: 1800 },
  teachingInfantil: { aspectRatio: 4 / 3, maxDimension: 1400 },
  teachingFundamental: { aspectRatio: 4 / 3, maxDimension: 1400 },
  teachingProjects: { aspectRatio: 4 / 3, maxDimension: 1400 },
  teachingSupport: { aspectRatio: 4 / 3, maxDimension: 1400 },
  videoPlaceholder: { aspectRatio: 16 / 9, maxDimension: 1400 },
  mapPlaceholder: { aspectRatio: 16 / 9, maxDimension: 1400 },
  homeRibbon1: { aspectRatio: 4 / 3, maxDimension: 1300 },
  homeRibbon2: { aspectRatio: 4 / 3, maxDimension: 1300 },
  homeRibbon3: { aspectRatio: 4 / 3, maxDimension: 1300 },
  institution1: { aspectRatio: 4 / 3, maxDimension: 1300 },
  institution2: { aspectRatio: 4 / 3, maxDimension: 1300 },
  institution3: { aspectRatio: 4 / 3, maxDimension: 1300 },
  education1: { aspectRatio: 4 / 3, maxDimension: 1300 },
  education2: { aspectRatio: 4 / 3, maxDimension: 1300 },
  education3: { aspectRatio: 4 / 3, maxDimension: 1300 },
  contact1: { aspectRatio: 4 / 3, maxDimension: 1300 },
  contact2: { aspectRatio: 4 / 3, maxDimension: 1300 },
  login1: { aspectRatio: 16 / 10, maxDimension: 1300 },
  newsFeatureMain: { aspectRatio: 16 / 9, maxDimension: 1400 },
  newsItem1: { aspectRatio: 4 / 3, maxDimension: 1200 },
  newsItem2: { aspectRatio: 4 / 3, maxDimension: 1200 },
  newsItem3: { aspectRatio: 4 / 3, maxDimension: 1200 },
  structure1: { aspectRatio: 16 / 9, maxDimension: 1800 },
  structure2: { aspectRatio: 16 / 9, maxDimension: 1800 },
  structure3: { aspectRatio: 16 / 9, maxDimension: 1800 },
  structure4: { aspectRatio: 16 / 9, maxDimension: 1800 },
};
var SITE_PAGE_KEYS = ["home", "institution", "education", "convenios", "mural", "login", "transicao", "avaliacao", "inclusao", "comunicacao", "portal", "seguranca"];
var CUSTOM_BLOCK_TYPES = new Set([
  "text",
  "image",
  "button",
  "divider",
  "spacer",
  "placeholder",
  "youtube",
  "map",
  "embed",
  "drive",
  "carousel",
  "calendar",
  "docs",
  "slides",
  "sheets",
  "forms",
  "charts",
  "collapsible",
  "social",
  "columns2",
  "columns3",
  "toc",
  "testimonials",
  "pricing",
  "cta-banner",
]);
var DEFAULT_PUBLIC_CONTENT = {
  media: structuredClone(DEFAULT_SITE_MEDIA),
  texts: {},
  customBlocks: buildDefaultCustomBlocks(),
  homeCards: [
    {
      id: "fallback-hc1",
      title: "Calendario escolar",
      description: "Datas pedagógicas, reuniões de família e principais eventos da escola.",
      linkPage: "mural",
    },
    {
      id: "fallback-hc2",
      title: "Comunicados institucionais",
      description: "Recados oficiais, orientações e informativos por segmento.",
      linkPage: "login",
    },
    {
      id: "fallback-hc3",
      title: "Documentação escolar",
      description: "Fluxo de envio, validação e acompanhamento de documentos dos estudantes.",
      linkPage: "login",
    },
    {
      id: "fallback-hc4",
      title: "Proposta de ensino",
      description: "Organização da Educação Infantil e do Fundamental I por etapas e habilidades.",
      linkPage: "education",
    },
    {
      id: "fallback-hc5",
      title: "Acesso ao portal da família",
      description: "Painel para acompanhar dados escolares, comunicados e financeiro dos filhos.",
      linkPage: "login",
    },
  ],
  faqs: [
    {
      id: "fallback-fq1",
      question: "Como acompanho o desenvolvimento do meu filho?",
      answer:
        "A escola realiza devolutivas periódicas, reuniões e registros no portal da família com informações de frequência, observações pedagógicas e orientações.",
    },
  ],
};

var authToken = "";
var currentUser = null;
var currentTab = "overview";
var currentPublicPage = "home";
var siteContent = structuredClone(DEFAULT_PUBLIC_CONTENT);
var state = {
  students: [],
  documents: [],
  invoices: [],
  announcements: [],
  parents: [],
};

var siteView = document.getElementById("site-view");
var appView = document.getElementById("app-view");
var loginForm = document.getElementById("login-form");
var loginError = document.getElementById("login-error");
var logoutBtn = document.getElementById("logout-btn");
var openSiteEditorBtn = document.getElementById("open-site-editor-btn");
var welcomeTitle = document.getElementById("welcome-title");
var welcomeSubtitle = document.getElementById("welcome-subtitle");
var appFeedback = document.getElementById("app-feedback");
var homeDynamicCards = document.getElementById("home-dynamic-cards");
var faqDynamicList = document.getElementById("faq-dynamic-list");
var interestForm = document.getElementById("interest-form");
var interestFeedback = document.getElementById("interest-feedback");
var inlineEditorToolbar = document.getElementById("inline-editor-toolbar");
var inlineEditorStatus = document.getElementById("inline-editor-status");
var inlineMediaEditor = document.getElementById("inline-media-editor");
var inlineMediaKeySelect = document.getElementById("inline-media-key");
var inlineMediaUrlInput = document.getElementById("inline-media-url");
var inlineMediaFileInput = document.getElementById("inline-media-file");
var inlineMediaPreview = document.getElementById("inline-media-preview");
var inlineMediaFeedback = document.getElementById("inline-media-feedback");
var inlineBlockEditor = document.getElementById("inline-block-editor");
var inlineBlockTitle = document.getElementById("inline-block-title");
var inlineBlockMeta = document.getElementById("inline-block-meta");
var inlineBlockForm = document.getElementById("inline-block-form");
var inlineBlockFields = document.getElementById("inline-block-fields");
var inlineBlockFeedback = document.getElementById("inline-block-feedback");
var inlineBlockPreview = document.getElementById("inline-block-preview");
var inlineBuilderPanel = document.getElementById("inline-builder-panel");
var inlineBuilderTabs = Array.from(document.querySelectorAll("[data-inline-builder-tab]"));
var inlineBuilderPanes = Array.from(document.querySelectorAll("[data-inline-builder-pane]"));
var insertBlockButtons = Array.from(document.querySelectorAll("[data-insert-block]"));
var inlinePageButtons = Array.from(document.querySelectorAll("[data-inline-page]"));
var themePresetButtons = Array.from(document.querySelectorAll("[data-theme-preset]"));

// Quill Rich Text variables
var richTextModal = document.getElementById("rich-text-editor-modal");
var closeRichTextBtn = document.getElementById("close-rich-text-btn");
var applyRichTextBtn = document.getElementById("apply-rich-text-btn");
var quillEditorInstance = null;
var currentRichTextTarget = null;

// Image click editor variables
var imageClickEditor = document.getElementById("image-click-editor");
var imageClickPreview = document.getElementById("image-click-preview");
var imageClickUrlInput = document.getElementById("image-click-url");
var imageClickFileInput = document.getElementById("image-click-file");
var imageClickFeedback = document.getElementById("image-click-feedback");
var currentImageClickTarget = null; // The <img> element being edited
var customBlockContainers = [];
var heroSlides = Array.from(document.querySelectorAll("[data-hero-slide]"));
var heroDots = Array.from(
  document.querySelectorAll(
    '[data-carousel-target="hero"][data-carousel-action="go"]',
  ),
);
var structureSlides = Array.from(document.querySelectorAll("[data-structure-slide]"));
var structureDots = Array.from(
  document.querySelectorAll(
    '[data-carousel-target="structure"][data-carousel-action="go"]',
  ),
);
var tabButtons = Array.from(document.querySelectorAll(".tab-btn"));
var publicPageButtons = Array.from(document.querySelectorAll("[data-public-page]"));
var stageButtons = Array.from(document.querySelectorAll(".stage-btn"));
var mediaElements = Array.from(document.querySelectorAll("[data-media-key]"));
var MEDIA_CSS_VARIABLES = {
  heroSlide1: "--img-hero-1",
  heroSlide2: "--img-hero-2",
  heroSlide3: "--img-hero-3",
  pageHeroInstitution: "--img-page-institution",
  pageHeroEducation: "--img-page-education",
  pageHeroContact: "--img-page-contact",
  pageHeroLogin: "--img-page-login",
  pageHeroTransicao: "--img-page-transicao",
  pageHeroAvaliacao: "--img-page-avaliacao",
  pageHeroInclusao: "--img-page-inclusao",
  pageHeroComunicacao: "--img-page-comunicacao",
  pageHeroPortal: "--img-page-portal",
  pageHeroSeguranca: "--img-page-seguranca",
  teachingInfantil: "--img-teaching-infantil",
  teachingFundamental: "--img-teaching-fundamental",
  teachingProjects: "--img-teaching-projects",
  teachingSupport: "--img-teaching-support",
  videoPlaceholder: "--img-video-placeholder",
  mapPlaceholder: "--img-map-placeholder",
};
var carouselState = {
  hero: 0,
  structure: 0,
};
var heroAutoRotateTimer = null;
var revealObserver = null;
var inlineEditMode = false;
var inlineEditableElements = [];
var inlineEditableDefaults = {};
var inlineDragContext = null;
var activeInlineMediaKey = "";
var activeInlineBuilderTab = "insert";
var activeInlineBlockContext = null;
var activeInlineBlockDraft = null;
var activeInlineInsertZone = "slot-end";

// Relied on setup.js globals: 
// muralCalendarDate, selectedMuralDate, publicPages, educationStages, panes, chatState

function buildDefaultCustomBlocks() {
  return {
    home: [],
    institution: [],
    education: [],
    convenios: [],
    mural: [],
    login: [],
  };
}

function refreshCustomBlockContainers() {
  customBlockContainers = Array.from(document.querySelectorAll("[data-page-custom-blocks]"));
}

function buildCustomSlotContainer(page, zone) {
  const container = document.createElement("div");
  container.className = "custom-blocks custom-slot-container";
  container.dataset.pageCustomBlocks = page;
  container.dataset.customZone = normalizeCustomBlockZone(zone);
  return container;
}

function initializeCustomBlockSlots() {
  SITE_PAGE_KEYS.forEach((page) => {
    const pageRoot = publicPages[page];
    if (!pageRoot || pageRoot.dataset.customSlotsReady === "true") return;

    const legacyContainers = Array.from(pageRoot.querySelectorAll("[data-page-custom-blocks]"));
    legacyContainers.forEach((container) => {
      const wrapper = container.closest("section, div");
      container.remove();
      if (wrapper && wrapper !== pageRoot && wrapper.childElementCount === 0) {
        wrapper.remove();
      }
    });

    const targets = Array.from(pageRoot.children).filter(
      (child) =>
        child.matches("section, article, div, p, ul, ol, footer") &&
        !child.matches(".custom-slot-container, .inline-editor-toolbar, .inline-builder-panel"),
    );

    let slotCounter = 1;
    targets.forEach((target) => {
      const zone = `slot-${slotCounter}`;
      slotCounter += 1;
      const slot = buildCustomSlotContainer(page, zone);
      pageRoot.insertBefore(slot, target);
    });

    pageRoot.appendChild(buildCustomSlotContainer(page, "slot-end"));
    pageRoot.dataset.customSlotsReady = "true";
  });

  refreshCustomBlockContainers();
  setActiveInlineInsertZone(currentPublicPage, getFirstZoneForPage(currentPublicPage));
}

bindEvents();
initializeCustomBlockSlots();
initializeHomeInteractions();
initializeInlineEditableContent();
initializeInlineMediaEditor();
initializeInlineBuilderPanel();
initDraggableToolbar();
setupScrollReveal();
setEducationStage("infantil");
initializeSession();

function bindEvents() {
  loginForm.addEventListener("submit", onLogin);
  logoutBtn.addEventListener("click", onLogout);
  if (openSiteEditorBtn) {
    openSiteEditorBtn.addEventListener("click", () => {
      showPublicSite("home");
      setInlineEditMode(true);
    });
  }

  inlineBuilderTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const nextTab = String(tab.dataset.inlineBuilderTab || "").trim();
      if (nextTab) setInlineBuilderTab(nextTab);
    });
  });

  insertBlockButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const type = String(button.dataset.insertBlock || "").trim();
      if (type) insertCustomBlock(type);
    });
  });

  inlinePageButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const page = String(button.dataset.inlinePage || "").trim();
      if (!publicPages[page]) return;
      setPublicPage(page);
    });
  });

  themePresetButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const preset = String(button.dataset.themePreset || "").trim();
      applyThemePreset(preset);
    });
  });

  siteView.addEventListener("click", (event) => {
    if (inlineEditMode && event.target.closest(".custom-block a")) {
      event.preventDefault();
      return;
    }

    if (inlineEditMode && event.target.closest("[data-block-action]")) {
      event.preventDefault();
      event.stopPropagation();
      const actionTarget = event.target.closest("[data-block-action]");
      const action = String(actionTarget.dataset.blockAction || "");
      const blockElement = actionTarget.closest("[data-custom-block-id]");
      if (action && blockElement) {
        handleCustomBlockAction(action, blockElement);
      }
      return;
    }

    if (inlineEditMode && event.target.closest("[data-set-insert-zone]")) {
      event.preventDefault();
      event.stopPropagation();
      const trigger = event.target.closest("[data-set-insert-zone]");
      const page = String(trigger.dataset.setInsertPage || currentPublicPage).trim();
      const zone = String(trigger.dataset.setInsertZone || "").trim();
      if (!SITE_PAGE_KEYS.includes(page)) return;
      setActiveInlineInsertZone(page, zone);
      setInlineStatus("Ponto de inserção selecionado.");
      return;
    }

    if (inlineEditMode && event.target.closest("[data-media-key]")) {
      event.preventDefault();
      event.stopPropagation();
      const mediaElement = event.target.closest("[data-media-key]");
      if (mediaElement) {
        const mediaKey = String(mediaElement.dataset.mediaKey || "").trim();
        if (mediaKey) {
          openInlineMediaEditor(mediaKey);
        }
      }
      return;
    }

    if (inlineEditMode && event.target.closest("[data-edit-key]")) {
      event.stopPropagation();
      return;
    }

    const mobileMenuToggle = event.target.closest(".mobile-menu-toggle");
    if (mobileMenuToggle) {
      const publicNav = document.querySelector(".public-nav");
      if (publicNav) {
        publicNav.classList.toggle("is-open");
      }
      return;
    }

    const pageTrigger = event.target.closest("[data-public-page]");
    if (pageTrigger) {
      event.preventDefault();
      const page = pageTrigger.dataset.publicPage;
      if (page) {
        setPublicPage(page);
        const publicNav = document.querySelector(".public-nav");
        if (publicNav) publicNav.classList.remove("is-open");
      }
      return;
    }

    const carouselTrigger = event.target.closest("[data-carousel-target]");
    if (carouselTrigger) {
      handleCarouselTrigger(carouselTrigger);
      return;
    }

    const faqTrigger = event.target.closest("[data-accordion-trigger]");
    if (!faqTrigger) return;

    const item = faqTrigger.closest(".faq-item");
    if (!item) return;

    const willOpen = !item.classList.contains("open");
    document.querySelectorAll(".faq-item.open").forEach((other) => {
      other.classList.remove("open");
      const otherTrigger = other.querySelector("[data-accordion-trigger]");
      if (otherTrigger) otherTrigger.setAttribute("aria-expanded", "false");
    });
    item.classList.toggle("open", willOpen);
    faqTrigger.setAttribute("aria-expanded", willOpen ? "true" : "false");
  });

  if (inlineMediaEditor) {
    inlineMediaEditor.addEventListener("click", async (event) => {
      if (event.target === inlineMediaEditor) {
        closeInlineMediaEditor();
        return;
      }

      const actionTarget = event.target.closest("[data-inline-media-action]");
      if (!actionTarget) return;
      const action = String(actionTarget.dataset.inlineMediaAction || "");
      if (action === "close") {
        closeInlineMediaEditor();
        return;
      }
      if (action === "apply-url") {
        await submitInlineMediaUrl();
        return;
      }
      if (action === "apply-file") {
        await submitInlineMediaFile();
        return;
      }
      if (action === "reset") {
        await resetInlineMedia();
      }
    });
  }

  if (inlineMediaKeySelect) {
    inlineMediaKeySelect.addEventListener("change", () => {
      activeInlineMediaKey = String(inlineMediaKeySelect.value || "").trim();
      updateInlineMediaPreview();
    });
  }

  if (inlineBlockEditor) {
    inlineBlockEditor.addEventListener("click", async (event) => {
      if (event.target === inlineBlockEditor) {
        closeInlineBlockEditor();
        return;
      }

      const actionTarget = event.target.closest("[data-inline-block-action]");
      if (!actionTarget) return;
      const action = String(actionTarget.dataset.inlineBlockAction || "").trim();
      if (action === "close" || action === "cancel") {
        closeInlineBlockEditor();
        return;
      }
      if (action === "upload-image") {
        await submitInlineBlockImageFile();
      }
    });
  }

  if (inlineBlockForm) {
    inlineBlockForm.addEventListener("submit", (event) => {
      event.preventDefault();
      submitInlineBlockForm();
    });
  }

  if (inlineBlockFields) {
    inlineBlockFields.addEventListener("input", () => {
      syncInlineBlockDraftFromForm();
      renderInlineBlockPreview();
      setInlineBlockFeedback("");
    });
    inlineBlockFields.addEventListener("change", () => {
      syncInlineBlockDraftFromForm();
      renderInlineBlockPreview();
      setInlineBlockFeedback("");
    });
  }

  // Bind enter key on chat input to send message
  document.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      if (document.activeElement && document.activeElement.id === "chat-message-input") {
        event.preventDefault();
        sendChatMessage();
      }
    }
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && inlineBlockEditor && !inlineBlockEditor.classList.contains("hidden")) {
      closeInlineBlockEditor();
      return;
    }
    if (event.key === "Escape" && inlineMediaEditor && !inlineMediaEditor.classList.contains("hidden")) {
      closeInlineMediaEditor();
      return;
    }
    if (event.key === "Escape" && imageClickEditor && !imageClickEditor.classList.contains("hidden")) {
      closeImageClickEditor();
      return;
    }
    if (event.key === "Escape" && inlineBuilderPanel && !inlineBuilderPanel.classList.contains("hidden")) {
      if (inlineEditMode) setInlineEditMode(false);
    }
  });

  // Image click editor buttons
  if (imageClickEditor) {
    imageClickEditor.addEventListener("click", (e) => {
      if (e.target === imageClickEditor) { closeImageClickEditor(); return; }
    });
  }
  document.getElementById("image-click-apply-url")?.addEventListener("click", applyImageClickUrl);
  document.getElementById("image-click-apply-file")?.addEventListener("click", applyImageClickFile);
  document.getElementById("image-click-delete")?.addEventListener("click", deleteImageClick);
  document.getElementById("image-click-close")?.addEventListener("click", closeImageClickEditor);

  initQuillEditor();

  stageButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const stage = btn.dataset.stage;
      if (stage) setEducationStage(stage);
    });
  });

  if (interestForm) {
    interestForm.addEventListener("submit", onInterestSubmit);
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setActiveTab(btn.dataset.tab);
    });
  });

  // Global click handlers
  document.addEventListener("click", (event) => {
    const chatContact = event.target.closest(".chat-contact-item");
    if (chatContact) {
      chatState.activeContactId = chatContact.dataset.parentId;
      renderChatMessages();
      renderChatContacts(); // to update active state
      return;
    }

    if (event.target.closest("[data-inline-editor-action]")) {
      const action = event.target.closest("[data-inline-editor-action]").dataset.inlineEditorAction;
      if (action === "toggle") toggleInlineEditMode();
      if (action === "media") openInlineMediaEditor();
      if (action === "save") saveInlineEdits();
      if (action === "cancel") cancelInlineEdits();
      if (action === "back") enterApp();
      return;
    }

    if (event.target.closest("#chat-send-btn")) {
      sendChatMessage();
      return;
    }
  });

  document.querySelector(".panel").addEventListener("click", async (event) => {
    const action = event.target.dataset.action;
    if (!action) return;

    if (action === "download-doc") {
      alert("Download simulado. Em produção, apontar para storage de arquivos real.");
      return;
    }

    if (action === "mark-paid") {
      const id = event.target.dataset.id;
      if (!id) return;

      try {
        await apiRequest("/api/invoices/pay", {
          method: "PATCH",
          body: { invoiceId: id },
        });
        await refreshBootstrap();
        renderCurrentTab();
        setAppFeedback("Pagamento registrado com sucesso.", "success");
      } catch (error) {
        setAppFeedback(error.message, "error");
      }
    }

    if (action === "delete-home-card") {
      const id = event.target.dataset.id;
      if (!id) return;
      if (!confirm("Excluir este card da página inicial?")) return;

      try {
        await apiRequest(`/api/admin/site-content/home-cards/${encodeURIComponent(id)}`, { method: "DELETE" });
        await loadPublicSiteContent();
        renderAdmin();
        setAppFeedback("Card removido com sucesso.", "success");
      } catch (error) {
        setAppFeedback(error.message, "error");
      }
    }

    if (action === "delete-faq") {
      const id = event.target.dataset.id;
      if (!id) return;
      if (!confirm("Excluir esta pergunta frequente?")) return;

      try {
        await apiRequest(`/api/admin/site-content/faqs/${encodeURIComponent(id)}`, { method: "DELETE" });
        await loadPublicSiteContent();
        renderAdmin();
        setAppFeedback("Pergunta removida com sucesso.", "success");
      } catch (error) {
        setAppFeedback(error.message, "error");
      }
    }

    if (action === "reset-media") {
      const key = event.target.dataset.key || event.target.dataset.id;
      if (!key) return;
      if (!confirm("Restaurar esta imagem para o padrão?")) return;

      try {
        await apiRequest(`/api/admin/site-content/media/${encodeURIComponent(key)}`, { method: "DELETE" });
        await loadPublicSiteContent();
        renderAdmin();
        setAppFeedback("Imagem restaurada para o padrão.", "success");
      } catch (error) {
        setAppFeedback(error.message, "error");
      }
    }

    if (action === "open-inline-editor") {
      showPublicSite("home");
      if (!inlineEditMode) {
        setInlineEditMode(true);
      }
      setAppFeedback("Editor inline aberto no site público.", "success");
    }

    if (action === "delete-mural") {
      const id = event.target.dataset.id;
      if (!id) return;
      if (!confirm("Excluir este evento do Mural?")) return;

      try {
        await apiRequest(`/api/admin/mural/${encodeURIComponent(id)}`, { method: "DELETE" });
        await refreshBootstrap();
        renderMural();
        setAppFeedback("Evento removido com sucesso.", "success");
      } catch (error) {
        setAppFeedback(error.message, "error");
      }
    }
  });

  document.querySelector(".panel").addEventListener("submit", async (event) => {
    const form = event.target;

    if (form.id === "parent-form") {
      event.preventDefault();
      await submitParentForm(form);
      return;
    }

    if (form.id === "student-form") {
      event.preventDefault();
      await submitStudentForm(form);
      return;
    }

    if (form.id === "invoice-form") {
      event.preventDefault();
      await submitInvoiceForm(form);
      return;
    }

    if (form.id === "doc-form") {
      event.preventDefault();
      await submitDocumentForm(form);
      return;
    }

    if (form.id === "announcement-form") {
      event.preventDefault();
      await submitAnnouncementForm(form);
      return;
    }

    if (form.id === "mural-form") {
      event.preventDefault();
      await submitMuralForm(form);
      return;
    }

    if (form.id === "home-card-form") {
      event.preventDefault();
      await submitHomeCardForm(form);
      return;
    }

    if (form.id === "faq-form") {
      event.preventDefault();
      await submitFaqForm(form);
      return;
    }

    if (form.id === "media-form") {
      event.preventDefault();
      await submitMediaForm(form);
    }
  });

  document.querySelector(".panel").addEventListener("change", async (event) => {
    const action = event.target.dataset.action;
    if (action === "change-doc-status") {
      const id = event.target.dataset.id;
      const status = event.target.value;
      if (!id || !status) return;

      try {
        await apiRequest(`/api/admin/documents/${encodeURIComponent(id)}/status`, {
          method: "PATCH",
          body: { status },
        });
        await refreshBootstrap();
        renderCurrentTab();
        setAppFeedback("Status do documento atualizado com sucesso.", "success");
      } catch (error) {
        setAppFeedback(error.message, "error");
        renderCurrentTab();
      }
    }
  });

  // Escuta para submissões de formulários inline (Edição)
  document.querySelector(".panel").addEventListener("submit", async (event) => {
    const form = event.target;

    if (form.matches(".edit-student-form")) {
      event.preventDefault();
      const id = form.dataset.id;
      const formData = new FormData(form);
      const payload = {
        name: String(formData.get("name") || "").trim(),
        segment: String(formData.get("segment") || "").trim(),
        series: String(formData.get("series") || "").trim(),
        className: String(formData.get("className") || "").trim(),
        teacher: String(formData.get("teacher") || "").trim(),
        attendance: Number(formData.get("attendance")),
        notes: String(formData.get("notes") || "").trim(),
        evaluations: String(formData.get("evaluations") || "").split("\n").map(e => e.trim()).filter(Boolean),
      };

      try {
        await apiRequest(`/api/admin/students/${encodeURIComponent(id)}`, { method: "PATCH", body: payload });
        await refreshBootstrap();
        renderStudents();
        setAppFeedback("Aluno atualizado com sucesso.", "success");
      } catch (error) {
        setAppFeedback(error.message, "error");
      }
    }

    if (form.matches(".edit-announcement-form")) {
      event.preventDefault();
      const id = form.dataset.id;
      const formData = new FormData(form);
      const payload = {
        title: String(formData.get("title") || "").trim(),
        message: String(formData.get("message") || "").trim(),
        target: String(formData.get("target") || "all").trim(),
      };

      try {
        await apiRequest(`/api/admin/announcements/${encodeURIComponent(id)}`, { method: "PATCH", body: payload });
        await refreshBootstrap();
        renderAnnouncements();
        setAppFeedback("Recado atualizado com sucesso.", "success");
      } catch (error) {
        setAppFeedback(error.message, "error");
      }
    }
  });

  // Delegação de eventos para os botões "Editar"
  document.querySelector(".panel").addEventListener("click", (event) => {
    const action = event.target.dataset.action;
    const esc = window.escapeHtml || ((value) => String(value || ""));

    if (action === "edit-student") {
      const id = event.target.dataset.id;
      const student = state.students.find(s => s.id === id);
      if (!student) return;

      const card = event.target.closest("article");
      const evaluationsText = Array.isArray(student.evaluations) ? student.evaluations.join("\n") : "";

      card.innerHTML = `
        <h4>Editar Aluno</h4>
        <form class="admin-form edit-student-form" data-id="${esc(student.id)}">
          <input name="name" value="${esc(student.name)}" required />
          <select name="segment" required>
            <option value="infantil" ${student.segment === 'infantil' ? 'selected' : ''}>Infantil</option>
            <option value="fundamental" ${student.segment === 'fundamental' ? 'selected' : ''}>Fundamental I</option>
          </select>
          <input name="series" value="${esc(student.series)}" required />
          <input name="className" value="${esc(student.className)}" required />
          <input name="teacher" value="${esc(student.teacher)}" required />
          <label>Frequência (%):</label>
          <input name="attendance" type="number" min="0" max="100" value="${Number.isFinite(Number(student.attendance)) ? Number(student.attendance) : 0}" required />
          <label>Avaliações (uma por linha):</label>
          <textarea name="evaluations" rows="3">${esc(evaluationsText)}</textarea>
          <label>Observação:</label>
          <textarea name="notes" rows="2">${esc(student.notes)}</textarea>
          <div style="display:flex; gap: 8px;">
            <button type="submit">Salvar</button>
            <button type="button" class="ghost-btn" onclick="renderStudents()">Cancelar</button>
          </div>
        </form>
      `;
    }

    if (action === "edit-announcement") {
      const id = event.target.dataset.id;
      const announcement = state.announcements.find(a => a.id === id);
      if (!announcement) return;

      const card = event.target.closest("article");
      card.innerHTML = `
        <h4>Editar Recado</h4>
        <form class="admin-form edit-announcement-form" data-id="${esc(announcement.id)}">
          <input name="title" value="${esc(announcement.title)}" required />
          <textarea name="message" rows="4" required>${esc(announcement.message)}</textarea>
          <select name="target" required>
            <option value="all" ${announcement.target === 'all' ? 'selected' : ''}>Todos</option>
            <option value="infantil" ${announcement.target === 'infantil' ? 'selected' : ''}>Somente Infantil</option>
            <option value="fundamental" ${announcement.target === 'fundamental' ? 'selected' : ''}>Somente Fundamental I</option>
          </select>
          <div style="display:flex; gap: 8px;">
            <button type="submit">Salvar</button>
            <button type="button" class="ghost-btn" onclick="renderAnnouncements()">Cancelar</button>
          </div>
        </form>
      `;
    }
  });
}

function renderOverview() {
  const pane = panes.overview;
  if (!pane) return;
  const esc = window.escapeHtml || ((value) => String(value || ""));
  const studentsCount = Array.isArray(state.students) ? state.students.length : 0;
  const pendingDocs = Array.isArray(state.documents)
    ? state.documents.filter((item) => String(item.status || "").toLowerCase() === "pendente").length
    : 0;
  const pendingInvoices = Array.isArray(state.invoices)
    ? state.invoices.filter((item) => String(item.status || "").toLowerCase() !== "pago").length
    : 0;
  const unreadAnnouncements = Array.isArray(state.announcements) ? state.announcements.length : 0;

  pane.innerHTML = `
    <h3>Visão geral</h3>
    <div class="cards-grid">
      <article class="card"><h4>Alunos vinculados</h4><p>${studentsCount}</p></article>
      <article class="card"><h4>Documentos pendentes</h4><p>${pendingDocs}</p></article>
      <article class="card"><h4>Cobranças em aberto</h4><p>${pendingInvoices}</p></article>
      <article class="card"><h4>Recados ativos</h4><p>${unreadAnnouncements}</p></article>
    </div>
    <p class="notice" style="margin-top:16px;">Bem-vindo(a), ${esc((currentUser && currentUser.name) || "usuário")}.</p>
  `;
}

function renderDocuments() {
  const pane = panes.documents;
  if (!pane) return;
  const esc = window.escapeHtml || ((value) => String(value || ""));
  const docs = Array.isArray(state.documents) ? state.documents : [];
  const isAdmin = currentUser && currentUser.role === "admin";
  const statusOptions = ["Pendente", "Em análise", "Disponivel", "Aprovado"];

  if (!docs.length) {
    pane.innerHTML = "<h3>Documentação</h3><p>Nenhum documento cadastrado.</p>";
    return;
  }

  pane.innerHTML = `
    <h3>Documentação</h3>
    <div class="cards-grid">
      ${docs.map((doc) => {
        const status = String(doc.status || "");
        const safeDownloadUrl = String(doc.downloadUrl || "").startsWith("/api/files/documents/")
          ? String(doc.downloadUrl)
          : "";
        return `
          <article class="card">
            <h4>${esc(doc.title)}</h4>
            <p><strong>Status:</strong> ${esc(status || "Não informado")}</p>
            <p><strong>Atualizado em:</strong> ${esc(doc.updatedAt || "-")}</p>
            ${safeDownloadUrl ? `<a class="small-btn" href="${esc(safeDownloadUrl)}" target="_blank" rel="noreferrer noopener">Baixar arquivo</a>` : ""}
            ${isAdmin ? `
              <label style="display:block; margin-top:10px;">
                Alterar status
                <select data-action="change-doc-status" data-id="${esc(doc.id)}">
                  ${statusOptions.map((option) => `<option value="${esc(option)}"${option === status ? " selected" : ""}>${esc(option)}</option>`).join("")}
                </select>
              </label>
            ` : ""}
          </article>
        `;
      }).join("")}
    </div>
  `;
}

function renderFinance() {
  const pane = panes.finance;
  if (!pane) return;
  const esc = window.escapeHtml || ((value) => String(value || ""));
  const invoices = Array.isArray(state.invoices) ? state.invoices : [];
  const isAdmin = currentUser && currentUser.role === "admin";

  if (!invoices.length) {
    pane.innerHTML = "<h3>Financeiro</h3><p>Nenhuma cobrança cadastrada.</p>";
    return;
  }

  pane.innerHTML = `
    <h3>Financeiro</h3>
    <div class="cards-grid">
      ${invoices.map((invoice) => {
        const status = String(invoice.status || "Pendente");
        const amount = Number(invoice.amount);
        const formattedAmount = Number.isFinite(amount)
          ? (window.formatCurrency ? window.formatCurrency(amount) : String(amount))
          : "-";
        const safeDownloadUrl = String(invoice.boletoDownloadUrl || "").startsWith("/api/files/invoices/")
          ? String(invoice.boletoDownloadUrl)
          : "";
        return `
          <article class="card">
            <h4>${esc(invoice.description || "Cobrança")}</h4>
            <p><strong>Valor:</strong> ${esc(formattedAmount)}</p>
            <p><strong>Vencimento:</strong> ${esc(invoice.dueDate || "-")}</p>
            <p><strong>Status:</strong> ${esc(status)}</p>
            <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:8px;">
              ${safeDownloadUrl ? `<a class="small-btn ghost-btn" href="${esc(safeDownloadUrl)}" target="_blank" rel="noreferrer noopener">Baixar boleto</a>` : ""}
              ${status !== "Pago" ? `<button class="small-btn" data-action="mark-paid" data-id="${esc(invoice.id)}">${isAdmin ? "Marcar como pago" : "Confirmar pagamento"}</button>` : ""}
            </div>
          </article>
        `;
      }).join("")}
    </div>
  `;
}

function renderAnnouncements() {
  const pane = panes.announcements;
  if (!pane) return;
  const esc = window.escapeHtml || ((value) => String(value || ""));
  const isAdmin = currentUser && currentUser.role === "admin";
  const allAnnouncements = Array.isArray(state.announcements) ? state.announcements : [];
  const visibleAnnouncements = isAdmin
    ? allAnnouncements
    : allAnnouncements.filter((item) => {
      const target = String(item.target || "all");
      return target === "all" || target === "infantil" || target === "fundamental";
    });

  pane.innerHTML = `
    <h3>Recados</h3>
    ${isAdmin ? `
      <form id="announcement-form" class="admin-form" style="margin-bottom:16px;">
        <input name="title" placeholder="Título do recado" required />
        <textarea name="message" rows="3" placeholder="Mensagem" required></textarea>
        <select name="target" required>
          <option value="all">Todos</option>
          <option value="infantil">Infantil</option>
          <option value="fundamental">Fundamental I</option>
        </select>
        <button type="submit">Publicar recado</button>
      </form>
    ` : ""}
    <div class="cards-grid">
      ${visibleAnnouncements.length ? visibleAnnouncements.map((announcement) => `
        <article class="card">
          <h4>${esc(announcement.title)}</h4>
          <p>${esc(announcement.message)}</p>
          <p style="color:var(--text-light); font-size:0.9rem;">
            Público: ${esc(announcement.target || "all")} | Data: ${esc(announcement.createdAt || "-")}
          </p>
          ${isAdmin ? `<button class="small-btn ghost-btn" data-action="edit-announcement" data-id="${esc(announcement.id)}">Editar</button>` : ""}
        </article>
      `).join("") : "<article class=\"card\"><p>Nenhum recado disponível.</p></article>"}
    </div>
  `;
}

function renderAdminPanel() {
  const pane = panes.admin;
  if (!pane) return;
  const esc = window.escapeHtml || ((value) => String(value || ""));

  if (!currentUser || currentUser.role !== "admin") {
    pane.innerHTML = "<h3>Gestão (Admin)</h3><p>Acesso restrito.</p>";
    return;
  }

  const studentsOptions = (Array.isArray(state.students) ? state.students : [])
    .map((student) => `<option value="${esc(student.id)}">${esc(student.name)}</option>`)
    .join("");
  const parentsOptions = (Array.isArray(state.parents) ? state.parents : [])
    .map((parent) => `<option value="${esc(parent.id)}">${esc(parent.name)} (${esc(parent.email)})</option>`)
    .join("");

  pane.innerHTML = `
    <h3>Gestão (Admin)</h3>
    <div class="cards-grid">
      <article class="card">
        <h4>Cadastrar responsável</h4>
        <form id="parent-form" class="admin-form">
          <input name="name" placeholder="Nome" required />
          <input name="email" type="email" placeholder="E-mail" required />
          <input name="password" type="password" placeholder="Senha (opcional)" />
          <select name="studentId">
            <option value="">Vincular aluno (opcional)</option>
            ${studentsOptions}
          </select>
          <button type="submit">Cadastrar responsável</button>
        </form>
      </article>

      <article class="card">
        <h4>Cadastrar aluno</h4>
        <form id="student-form" class="admin-form">
          <input name="name" placeholder="Nome do aluno" required />
          <input name="age" type="number" min="2" max="11" placeholder="Idade (2-11)" required />
          <select name="segment" required>
            <option value="">Selecione o segmento</option>
            <option value="infantil">Infantil</option>
            <option value="fundamental">Fundamental I</option>
          </select>
          <input name="series" placeholder="Série" required />
          <input name="className" placeholder="Turma" required />
          <input name="teacher" placeholder="Docente" required />
          <select name="parentId">
            <option value="">Responsável (opcional)</option>
            ${parentsOptions}
          </select>
          <button type="submit">Cadastrar aluno</button>
        </form>
      </article>

      <article class="card">
        <h4>Nova cobrança</h4>
        <form id="invoice-form" class="admin-form">
          <select name="studentId" required>
            <option value="">Aluno</option>
            ${studentsOptions}
          </select>
          <input name="description" placeholder="Descrição" required />
          <input name="amount" type="number" min="0.01" step="0.01" placeholder="Valor" required />
          <input name="dueDate" type="date" required />
          <input name="boletoFile" type="file" accept="application/pdf,image/*" />
          <button type="submit">Gerar cobrança</button>
        </form>
      </article>

      <article class="card">
        <h4>Novo documento</h4>
        <form id="doc-form" class="admin-form">
          <select name="studentId" required>
            <option value="">Aluno</option>
            ${studentsOptions}
          </select>
          <input name="title" placeholder="Título do documento" required />
          <select name="status" required>
            <option value="Pendente">Pendente</option>
            <option value="Em análise">Em análise</option>
            <option value="Disponivel">Disponível</option>
            <option value="Aprovado">Aprovado</option>
          </select>
          <input name="docFile" type="file" accept="application/pdf,image/*" />
          <button type="submit">Adicionar documento</button>
        </form>
      </article>

      <article class="card">
        <h4>Novo evento do mural</h4>
        <form id="mural-form" class="admin-form">
          <input name="title" placeholder="Título do evento" required />
          <input name="date" type="date" required />
          <textarea name="description" rows="3" placeholder="Descrição"></textarea>
          <input name="image" placeholder="URL da imagem (opcional)" />
          <input name="imageFile" type="file" accept="image/*" />
          <button type="submit">Publicar no mural</button>
        </form>
      </article>
    </div>
  `;
}

function renderCurrentTab() {
  if (!currentUser) return;
  if (currentTab === "overview") return renderOverview();
  if (currentTab === "students") return renderStudents();
  if (currentTab === "documents") return renderDocuments();
  if (currentTab === "finance") return renderFinance();
  if (currentTab === "announcements") return renderAnnouncements();
  if (currentTab === "mural") return renderMural();
  if (currentTab === "chat") return renderChat();
  if (currentTab === "admin") return renderAdminPanel();
}

function initializeHomeInteractions() {
  setCarouselIndex("hero", 0);
  setCarouselIndex("structure", 0);
}

function setupScrollReveal() {
  if (!siteView) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    siteView.querySelectorAll(".reveal").forEach((element) => {
      element.classList.add("reveal-visible");
    });
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("reveal-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
  );

  refreshScrollReveal();
}

// Replaced by unified logic in initializeSession

function escapeMuralValue(value) {
  if (typeof window.escapeHtml === "function") {
    return window.escapeHtml(value);
  }
  return String(value || "")
    .replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "\"": "&quot;",
      "'": "&#39;",
    }[char]));
}

function sanitizeMuralImageSrc(value) {
  const raw = String(value || "").trim();
  if (!raw) return "";
  if (typeof window.isValidMediaSrc === "function" && !window.isValidMediaSrc(raw)) return "";
  return typeof window.normalizeMediaSrc === "function" ? window.normalizeMediaSrc(raw) : raw;
}

function generateCalendarHTML(dateObj, events) {
  const year = dateObj.getFullYear();
  const month = dateObj.getMonth();
  const monthNames = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay(); // 0 is Sunday

  let html = `
    <div class="calendar-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
      <button type="button" class="small-btn ghost-btn" onclick="changeMuralCalendar(-1)">&#8249;</button>
      <h4 style="margin: 0;">${monthNames[month]} ${year}</h4>
      <button type="button" class="small-btn ghost-btn" onclick="changeMuralCalendar(1)">&#8250;</button>
    </div>
    <div class="calendar-grid-header" style="display: grid; grid-template-columns: repeat(7, 1fr); text-align: center; font-weight: bold; margin-bottom: 8px; color: var(--text-light); font-size: 0.85rem;">
      <span>D</span><span>S</span><span>T</span><span>Q</span><span>Q</span><span>S</span><span>S</span>
    </div>
    <div class="calendar-grid" style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px;">
  `;

  for (let i = 0; i < firstDay; i++) {
    html += `<div class="calendar-day empty" style="aspect-ratio: 1; border-radius: 6px;"></div>`;
  }

  const today = new Date();

  for (let d = 1; d <= daysInMonth; d++) {
    const currentStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const dayEvents = events.filter(e => e.date === currentStr);
    const hasEvent = dayEvents.length > 0;
    const isToday = today.getDate() === d && today.getMonth() === month && today.getFullYear() === year;
    const isSelected = selectedMuralDate === currentStr;

    let classNames = "calendar-day";
    if (hasEvent) classNames += " has-event";
    if (isToday) classNames += " is-today";
    if (isSelected) classNames += " is-selected";

    let bgStyle = "background: var(--surface-hover);";
    let colorStyle = "color: var(--text-main);";
    let borderStyle = "border: 1px solid transparent;";

    if (isToday) borderStyle = "border: 1px solid var(--primary);";
    if (isSelected) {
      bgStyle = "background: var(--primary);";
      colorStyle = "color: #fff;";
    } else if (hasEvent) {
      bgStyle = "background: var(--primary-light);";
      colorStyle = "color: var(--primary);";
    }

    html += `<div class="${classNames}" style="aspect-ratio: 1; border-radius: 6px; display: flex; flex-direction: column; align-items: center; justify-content: center; cursor: pointer; position: relative; ${bgStyle} ${colorStyle} ${borderStyle} transition: all 0.2s ease;" onclick="selectMuralDate('${currentStr}')" title="${hasEvent ? escapeMuralValue(dayEvents.map(e => e.title).join(", ")) : ''}">
      <span class="day-number" style="font-weight: 600; font-size: 0.9rem;">${d}</span>
      ${hasEvent ? `<span class="event-dot" style="width: 4px; height: 4px; border-radius: 50%; background: ${isSelected ? '#fff' : 'var(--primary)'}; position: absolute; bottom: 4px;"></span>` : ''}
    </div>`;
  }

  html += `</div>`;
  return html;
}

window.changeMuralCalendar = function (delta) {
  muralCalendarDate.setMonth(muralCalendarDate.getMonth() + delta);
  renderMural();
  renderPublicMural();
};

window.selectMuralDate = function (dateStr) {
  if (selectedMuralDate === dateStr) {
    selectedMuralDate = null; // deselect
  } else {
    selectedMuralDate = dateStr;
  }
  renderMural();
  renderPublicMural();
};

function renderPublicMural() {
  const container = document.getElementById("mural-public-grid");
  const calendarContainer = document.getElementById("mural-public-calendar");
  if (!container) return;
  const entries = state.mural || [];

  if (calendarContainer) {
    calendarContainer.innerHTML = `<div class="card" style="position: sticky; top: 100px;">
      <h3 style="margin-top: 0; margin-bottom: 20px;">Calendario Escolar</h3>
      ${generateCalendarHTML(muralCalendarDate, entries)}
      ${selectedMuralDate ? `<button class="small-btn ghost-btn" style="margin-top: 16px; width: 100%;" onclick="selectMuralDate('${selectedMuralDate}')">Limpar Filtro</button>` : ''}
    </div>`;
  }

  const filteredEntries = selectedMuralDate ? entries.filter(e => e.date === selectedMuralDate) : entries;

  container.innerHTML = filteredEntries.length
    ? filteredEntries.map(item => {
      const title = escapeMuralValue(item.title);
      const description = escapeMuralValue(item.description);
      const imageSrc = item.images && item.images.length ? sanitizeMuralImageSrc(item.images[0]) : "";
      return `
        <article class="card" style="display: flex; flex-direction: column; overflow: hidden; padding: 0;">
          ${imageSrc ? `<img src="${escapeMuralValue(imageSrc)}" alt="${title}" style="width: 100%; height: 200px; object-fit: cover;">` : ''}
          <div style="padding: 24px;">
            <h4 style="margin-top: 0;">${title}</h4>
            <p style="color: var(--text-light); font-size: 0.9rem; margin-bottom: 12px;">Data: ${escapeMuralValue(formatDate(item.date))}</p>
            <p>${description}</p>
          </div>
        </article>
      `;
    }).join("")
    : '<article class="card"><p>Nenhum evento encontrado para este filtro.</p></article>';
}

function shortcutIconLabel(linkPage, index) {
  const labelsByPage = {
    institution: "INS",
    education: "ENS",
    contact: "CTT",
    login: "APP",
  };
  return labelsByPage[linkPage] || `P${(index % 9) + 1} `;
}

function getHomeCardEditKey(cardId, field) {
  return `home_card_${normalizeEditId(cardId)}_${field} `;
}

function getFaqEditKey(faqId, field) {
  return `faq_${normalizeEditId(faqId)}_${field} `;
}

function normalizeEditId(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, "_")
    .replace(/_+/g, "_")
    .replace(/^_+|_+$/g, "") || "item";
}

function renderCustomBlocks() {
  refreshCustomBlockContainers();
  const customBlocks = siteContent.customBlocks || buildDefaultCustomBlocks();

  customBlockContainers.forEach((container) => {
    const page = String(container.dataset.pageCustomBlocks || "").trim();
    const zone = normalizeCustomBlockZone(container.dataset.customZone);
    if (!SITE_PAGE_KEYS.includes(page)) {
      container.innerHTML = "";
      return;
    }
    const blocks = (Array.isArray(customBlocks[page]) ? customBlocks[page] : [])
      .filter((block) => normalizeCustomBlockZone(block.zone) === zone);
    const slotMarker = inlineEditMode ? buildCustomSlotMarker(page, zone) : "";
    if (!blocks.length) {
      container.innerHTML = slotMarker;
      container.classList.toggle("is-empty", true);
      return;
    }
    container.classList.toggle("is-empty", false);
    container.innerHTML = slotMarker + blocks
      .map((block, index) => buildCustomBlockHtml(page, zone, block, index))
      .join("");
  });

  updateCustomSlotSelectionState();
}

function buildCustomSlotMarker(page, zone) {
  const isActive = inlineEditMode && page === currentPublicPage && activeInlineInsertZone === zone;
  const activeText = isActive ? "Ponto selecionado" : "Inserir aqui";
  return `
      <div class="custom-slot-marker ${isActive ? "active" : ""}" >
        <button
          type="button"
          class="small-btn ghost-btn"
          data-set-insert-zone="${escapeHtml(zone)}"
          data-set-insert-page="${escapeHtml(page)}"
        >
          + ${escapeHtml(activeText)}
        </button>
    </div>
      `;
}

function buildCustomBlockHtml(page, zone, block, index) {
  const id = normalizeEditId(block.id || `b${index + 1} `);
  const type = CUSTOM_BLOCK_TYPES.has(block.type) ? block.type : "text";
  const normalizedZone = normalizeCustomBlockZone(zone || block.zone);

  // Build flexible layout style based on Flexbox (applies to `.page-custom-blocks`)
  const rawWidth = Number(block.width) || 100;
  // If it's not 100%, we subtract the CSS gap (16px) proportionally to allow wrapping perfectly on the same line
  const blockWidthCss = rawWidth === 100 ? "100%" : `calc(${rawWidth}% - 16px * ${1 - rawWidth / 100})`;
  const blockAlign = block.align || "center";
  const alignStyle = blockAlign === "left" ? "margin-right: auto;" : blockAlign === "right" ? "margin-left: auto;" : "margin: 0 auto;";

  const layoutStyle = `width: ${blockWidthCss}; max-width: 100%; box-sizing: border-box; ${alignStyle}`;

  const baseAttrs =
    ` class="custom-block"` +
    ` data-custom-block-id="${escapeHtml(id)}"` +
    ` data-custom-block-type="${escapeHtml(type)}"` +
    ` data-custom-block-page="${escapeHtml(page)}"` +
    ` data-custom-block-zone="${escapeHtml(normalizedZone)}"` +
    ` data-sort-group="custom-${escapeHtml(page)}-${escapeHtml(normalizedZone)}"` +
    ` data-sort-id="${escapeHtml(id)}"` +
    ` style="${escapeHtml(layoutStyle)}"`;

  const controls = `
      <div class="custom-block-controls" >
      <button type="button" data-block-action="config">Configurar</button>
      <button type="button" data-block-action="remove">Excluir</button>
    </div>
      `;

  if (type === "divider") {
    return `<article${baseAttrs}> ${controls} <hr class="custom-divider" /></article> `;
  }
  if (type === "spacer") {
    const height = Number.isFinite(Number(block.height)) ? Math.max(20, Math.min(160, Number(block.height))) : 36;
    return `<article${baseAttrs}> ${controls} <div class="custom-spacer" style="height:${height}px"></div></article> `;
  }
  if (type === "image") {
    const src = normalizeMediaSrc(block.url || "assets/images/kids-collective-1.jpg");
    const title = block.title || "Imagem";
    return `
      <article${baseAttrs}>
        ${controls}
        <h4 data-edit-key="cb_${escapeHtml(id)}_title">${escapeHtml(title)}</h4>
        <img class="custom-block-image" src="${escapeHtml(src)}" alt="${escapeHtml(title)}" />
      </article>
      `;
  }
  if (type === "button") {
    const label = block.label || "Saiba mais";
    const text = block.text || "Botao de ação";
    const url = String(block.url || "").trim();
    const targetPage = String(block.targetPage || "").trim();
    const actionControl = publicPages[targetPage]
      ? `<button class="small-btn" data-public-page="${escapeHtml(targetPage)}" data-edit-key="cb_${escapeHtml(id)}_label" > ${escapeHtml(label)}</button> `
      : `<a class="small-btn" href = "${escapeHtml(url || "#")}" target = "_blank" rel = "noreferrer noopener" data-edit-key="cb_${escapeHtml(id)}_label" > ${escapeHtml(label)}</a> `;
    return `
      <article${baseAttrs}>
        ${controls}
        <h4 data-edit-key="cb_${escapeHtml(id)}_title">${escapeHtml(block.title || "Botao")}</h4>
        <p data-edit-key="cb_${escapeHtml(id)}_text">${escapeHtml(text)}</p>
        <div style="margin-top:10px;">${actionControl}</div>
      </article>
      `;
  }
  if (type === "carousel") {
    const title = block.title || "Carrossel de imagens";
    const images = parseCarouselUrls(block.url);
    const gallery = images.length
      ? `
      <div class="custom-carousel" data-transition="${escapeHtml(block.transition || 'slide')}" data-carousel-instance="${escapeHtml(id)}">
        <div class="custom-carousel-slides">
          ${images.map((src, imageIndex) => `
            <div class="custom-carousel-slide ${imageIndex === 0 ? 'is-active' : ''}" aria-hidden="${imageIndex === 0 ? 'false' : 'true'}">
              <img src="${escapeHtml(src)}" alt="${escapeHtml(`${title} ${imageIndex + 1}`)}" loading="lazy" />
            </div>
          `).join("")}
        </div>
        ${images.length > 1 ? `
        <button class="carousel-control prev" type="button" aria-label="Anterior" data-carousel-target="${escapeHtml(id)}" data-carousel-action="prev">❮</button>
        <button class="carousel-control next" type="button" aria-label="Próximo" data-carousel-target="${escapeHtml(id)}" data-carousel-action="next">❯</button>
        ` : ''}
        <div class="carousel-dots">
          ${images.map((_, dotIndex) => `
            <button class="carousel-dot ${dotIndex === 0 ? 'is-active' : ''}" type="button" aria-label="Slide ${dotIndex + 1}" data-carousel-target="${escapeHtml(id)}" data-carousel-action="${dotIndex}" aria-current="${dotIndex === 0 ? 'true' : 'false'}"></button>
          `).join("")}
        </div>
      </div>
      `
      : `<div class="custom-block-col" ><p data-edit-key="cb_${escapeHtml(id)}_text">Configure as URLs das imagens no botao Configurar.</p></div> `;
    return `
      <article${baseAttrs}>
        ${controls}
    <h4 data-edit-key="cb_${escapeHtml(id)}_title">${escapeHtml(title)}</h4>
        ${gallery}
      </article>
      `;
  }
  if (["youtube", "map", "embed", "drive", "calendar", "docs", "slides", "sheets", "forms", "charts"].includes(type)) {
    const defaultTitles = {
      youtube: "Vídeo",
      map: "Mapa",
      embed: "Embed",
      drive: "Drive",
      calendar: "Calendario",
      docs: "Docs",
      slides: "Slides",
      sheets: "Sheets",
      forms: "Forms",
      charts: "Charts",
    };
    const title = block.title || defaultTitles[type] || "Conteúdo";
    const rawUrl = String(block.url || "").trim();
    const embedUrl = resolveEmbedUrl(type, rawUrl);
    const frame = embedUrl
      ? `<iframe class="custom-block-frame" src="${escapeHtml(embedUrl)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`
      : `<div class="custom-block-col"> <p data-edit-key="cb_${escapeHtml(id)}_text">Configure a URL no botao Configurar.</p></div> `;
    const externalLink = rawUrl
      ? `<a class="custom-block-link" href = "${escapeHtml(rawUrl)}" target = "_blank" rel = "noreferrer noopener" > Abrir em nova guia</a> `
      : "";
    return `
      <article${baseAttrs}>
        ${controls}
    <h4 data-edit-key="cb_${escapeHtml(id)}_title">${escapeHtml(title)}</h4>
        ${frame}
        ${externalLink}
      </article>
      `;
  }
  if (type === "collapsible") {
    return `
      <article${baseAttrs}>
        ${controls}
    <details>
      <summary data-edit-key="cb_${escapeHtml(id)}_title">${escapeHtml(block.title || "Grupo retratil")}</summary>
      <p data-edit-key="cb_${escapeHtml(id)}_text">${escapeHtml(block.text || "Edite o conteúdo deste bloco retratil.")}</p>
    </details>
      </article>
      `;
  }
  if (type === "social") {
    return `
      <article${baseAttrs}>
        ${controls}
        <h4 data-edit-key="cb_${escapeHtml(id)}_title">${escapeHtml(block.title || "Links sociais")}</h4>
        <div class="inline-builder-list">
          <a class="small-btn" href="${escapeHtml(block.url || "https://instagram.com")}" target="_blank" rel="noreferrer noopener">Instagram</a>
          <a class="small-btn" href="${escapeHtml(block.url2 || "https://facebook.com")}" target="_blank" rel="noreferrer noopener">Facebook</a>
        </div>
      </article>
    `;
  }
  if (type === "columns2" || type === "columns3") {
    const three = type === "columns3";
    const colClass = three ? "three" : "two";
    const col3 = three
      ? `<article class="custom-block-col" data-edit-key="cb_${escapeHtml(id)}_text3" > ${escapeHtml(block.text3 || "Coluna 3")}</article> `
      : "";
    return `
      <article${baseAttrs}>
        ${controls}
        <h4 data-edit-key="cb_${escapeHtml(id)}_title">${escapeHtml(block.title || "Bloco em colunas")}</h4>
        <div class="custom-block-columns ${colClass}">
          <article class="custom-block-col" data-edit-key="cb_${escapeHtml(id)}_text">${escapeHtml(block.text || "Coluna 1")}</article>
          <article class="custom-block-col" data-edit-key="cb_${escapeHtml(id)}_text2">${escapeHtml(block.text2 || "Coluna 2")}</article>
          ${col3}
        </div>
      </article>
      `;
  }
  if (type === "toc") {
    const headings = Array.from(publicPages[page]?.querySelectorAll("h2, h3") || [])
      .map((heading) => normalizeInlineText(heading.textContent))
      .filter(Boolean)
      .slice(0, 8);
    const listItems = headings.length
      ? headings.map((item) => `<li>${escapeHtml(item)}</li>`).join("")
      : "<li>Sem secoes para listar no momento.</li>";
    return `
      <article${baseAttrs}>
        ${controls}
        <h4 data-edit-key="cb_${escapeHtml(id)}_title">${escapeHtml(block.title || "Sumario da página")}</h4>
        <ul class="list">${listItems}</ul>
      </article>
      `;
  }
  if (type === "placeholder") {
    return `
      <article${baseAttrs}>
        ${controls}
        <h4 data-edit-key="cb_${escapeHtml(id)}_title">${escapeHtml(block.title || "Bloco de conteúdo")}</h4>
        <p data-edit-key="cb_${escapeHtml(id)}_text">${escapeHtml(block.text || "Área reservada para novo conteúdo.")}</p>
      </article>
      `;
  }
  if (type === "testimonials") {
    return `
      <article${baseAttrs} class="custom-block custom-testimonial" >
        ${controls}
    <div class="testimonial-content">
      <p class="testimonial-quote" data-edit-key="cb_${escapeHtml(id)}_text">"${escapeHtml(block.text || "A escola transformou a vida do meu filho, estamos muito felizes com o acolhimento!")}"</p>
      <h4 class="testimonial-author" data-edit-key="cb_${escapeHtml(id)}_title">${escapeHtml(block.title || "Maria Silva, Mae do Joao")}</h4>
    </div>
      </article>
      `;
  }
  if (type === "pricing") {
    return `
      <article${baseAttrs} class="custom-block custom-pricing-table" >
        ${controls}
        <h4 class="pricing-header" data-edit-key="cb_${escapeHtml(id)}_title">${escapeHtml(block.title || "Tabela de Mensalidades")}</h4>
        <div class="pricing-grid">
          <div class="pricing-plan">
            <h5 data-edit-key="cb_${escapeHtml(id)}_text">Bercario</h5>
            <p class="price" data-edit-key="cb_${escapeHtml(id)}_text2">${escapeHtml(block.text2 || "R$ 1.200/mês")}</p>
          </div>
          <div class="pricing-plan highlight">
            <h5 data-edit-key="cb_${escapeHtml(id)}_text3">${escapeHtml(block.text3 || "Educação Infantil")}</h5>
            <p class="price" data-edit-key="cb_${escapeHtml(id)}_label">${escapeHtml(block.label || "R$ 950/mês")}</p>
          </div>
        </div>
      </article>
      `;
  }
  if (type === "cta-banner") {
    const label = block.label || "Agende uma Visita";
    const url = String(block.url || "").trim();
    const targetPage = String(block.targetPage || "").trim();
    const actionControl = publicPages[targetPage]
      ? `<button class="cta-btn" data-public-page="${escapeHtml(targetPage)}" data-edit-key="cb_${escapeHtml(id)}_label" > ${escapeHtml(label)}</button> `
      : `<a class="cta-btn" href = "${escapeHtml(url || "#")}" target = "_blank" rel = "noreferrer noopener" data-edit-key="cb_${escapeHtml(id)}_label" > ${escapeHtml(label)}</a> `;
    return `
      <article${baseAttrs} class="custom-block custom-cta-banner" >
        ${controls}
    <div class="cta-banner-content">
      <h3 data-edit-key="cb_${escapeHtml(id)}_title">${escapeHtml(block.title || "Venha fazer parte da nossa família!")}</h3>
      <p data-edit-key="cb_${escapeHtml(id)}_text">${escapeHtml(block.text || "Matrículas abertas para o proximo ano letivo. Garanta a vaga do seu filho.")}</p>
      <div class="cta-banner-action">${actionControl}</div>
    </div>
      </article>
      `;
  }

  return `
      <article${baseAttrs}>
        ${controls}
      <h4 data-edit-key="cb_${escapeHtml(id)}_title">${escapeHtml(block.title || "Caixa de texto")}</h4>
      <p data-edit-key="cb_${escapeHtml(id)}_text">${escapeHtml(block.text || "Novo bloco de texto.")}</p>
    </article>
      `;
}

function applySiteMedia() {
  const media = siteContent.media || DEFAULT_SITE_MEDIA;

  for (const element of mediaElements) {
    const key = element.dataset.mediaKey;
    if (!key) continue;
    const src = normalizeMediaSrc(media[key] || DEFAULT_SITE_MEDIA[key]);
    if (!src) continue;
    if (!element.dataset.mediaFallbackBound) {
      element.addEventListener("error", () => {
        const fallback = normalizeMediaSrc(DEFAULT_SITE_MEDIA[key]);
        if (element.getAttribute("src") !== fallback) {
          element.setAttribute("src", fallback);
        }
      });
      element.dataset.mediaFallbackBound = "true";
    }
    if (element.getAttribute("src") !== src) {
      element.setAttribute("src", src);
    }
  }

  for (const [key, cssVar] of Object.entries(MEDIA_CSS_VARIABLES)) {
    const src = normalizeMediaSrc(media[key] || DEFAULT_SITE_MEDIA[key]);
    if (!src) continue;
    const cssSrc = src.startsWith("http") ? src : (src.startsWith("/") ? src : "/" + src);
    document.documentElement.style.setProperty(cssVar, `url("${escapeCssUrl(cssSrc)}")`);
  }
}

function applySiteTexts() {
  const texts = siteContent.texts || {};
  for (const element of inlineEditableElements) {
    const key = String(element.dataset.editKey || "").toLowerCase();
    if (!key) continue;

    // We expect some keys might be simple text, but could be Rich HTML now
    // Thus we don't normalize text if there's html tags
    const fallback = inlineEditableDefaults[key] || "";
    const value = texts[key] || fallback;

    if (element.innerHTML !== value) {
      // Use innerHTML to parse Rich Text tags correctly
      element.innerHTML = value;
    }
  }
}

function initializeInlineEditableContent() {
  const selectors = [
    ".brand-copy h1",
    ".brand-copy p",
    ".public-page h1",
    ".public-page h2",
    ".public-page h3",
    ".public-page h4",
    ".public-page h5",
    ".public-page p",
    ".public-page li",
    ".public-page span:not(.inline-action-icon)",
    ".public-page .hero-kicker",
    ".public-page .hero-badges li",
    ".section-title",
    ".photo-caption",
    ".map-placeholder",
    ".footer-link",
    ".site-footer p",
    ".site-footer span",
    ".site-footer h4",
    ".public-page .small-btn",
    ".stage-btn",
    ".utility-text",
    ".utility-pill",
  ];
  const candidates = Array.from(siteView.querySelectorAll(selectors.join(",")));
  let index = 1;

  for (const element of candidates) {
    if (!isInlineEditableCandidate(element)) continue;
    if (element.dataset.editKey) continue;
    const key = `txt_${String(index).padStart(4, "0")}`;
    index += 1;
    element.dataset.editKey = key;
  }

  registerInlineEditableElements();
}

function isInlineEditableCandidate(element) {
  if (!element) return false;
  if (element.closest("form")) return false;
  if (element.closest(".inline-editor-toolbar")) return false;
  if (element.closest(".inline-media-editor")) return false;
  if (element.closest("#image-click-editor")) return false;
  if (element.closest(".inline-builder-panel")) return false;
  if (element.closest(".custom-slot-marker")) return false;
  if (element.matches(".carousel-control, .carousel-dot")) return false;
  if (element.matches("[data-carousel-target], [data-carousel-action]")) return false;
  if (element.children.length > 0) return false;
  return normalizeInlineText(element.textContent).length > 0;
}

function initializeInlineMediaEditor() {
  if (!inlineMediaKeySelect) return;
  inlineMediaKeySelect.innerHTML = MEDIA_FIELD_OPTIONS
    .map((item) => `<option value="${escapeHtml(item.key)}">${escapeHtml(item.label)}</option>`)
    .join("");

  activeInlineMediaKey = MEDIA_FIELD_OPTIONS.length ? MEDIA_FIELD_OPTIONS[0].key : "";
  inlineMediaKeySelect.value = activeInlineMediaKey;
  updateInlineMediaPreview();
}

function openInlineMediaEditor(preselectedKey = "") {
  if (!canInlineEdit() || !inlineMediaEditor || !inlineMediaKeySelect) return;
  const requestedKey = String(preselectedKey || "").trim();
  const validKey = MEDIA_FIELD_OPTIONS.some((item) => item.key === requestedKey)
    ? requestedKey
    : activeInlineMediaKey || MEDIA_FIELD_OPTIONS[0]?.key || "";
  activeInlineMediaKey = validKey;
  inlineMediaKeySelect.value = validKey;
  if (inlineMediaUrlInput) inlineMediaUrlInput.value = "";
  if (inlineMediaFileInput) inlineMediaFileInput.value = "";
  setInlineMediaFeedback("");
  updateInlineMediaPreview();
  inlineMediaEditor.classList.remove("hidden");
}

function closeInlineMediaEditor() {
  if (!inlineMediaEditor) return;
  inlineMediaEditor.classList.add("hidden");
}

// ── Image-click editor (click any image on the page to swap it) ──────────────

function setImageClickFeedback(msg, type) {
  if (!imageClickFeedback) return;
  imageClickFeedback.textContent = String(msg || "");
  imageClickFeedback.style.color = type === "error" ? "var(--error)" : type === "success" ? "var(--accent)" : "";
}

async function applyImageClickUrl() {
  if (!currentImageClickTarget || !imageClickUrlInput) return;
  const url = String(imageClickUrlInput.value || "").trim();
  if (!url) { setImageClickFeedback("Cole uma URL válida.", "error"); return; }
  await _applyImageClickSrc(url);
}

async function applyImageClickFile() {
  if (!currentImageClickTarget || !imageClickFileInput) return;
  const file = imageClickFileInput.files && imageClickFileInput.files[0];
  if (!file) { setImageClickFeedback("Selecione um arquivo.", "error"); return; }
  if (!ALLOWED_MEDIA_UPLOAD_TYPES.has(String(file.type).toLowerCase())) {
    setImageClickFeedback("Formato não permitido. Use JPG, PNG, WEBP ou GIF.", "error");
    return;
  }
  if (file.size > MAX_MEDIA_UPLOAD_BYTES) {
    setImageClickFeedback("Arquivo excede 4MB.", "error");
    return;
  }
  setImageClickFeedback("Enviando…");
  try {
    const mediaKey = currentImageClickTarget.dataset.mediaKey;
    if (mediaKey) {
      const { dataUrl, optimized } = await prepareMediaUploadData(file, mediaKey);
      await apiRequest("/api/admin/site-content/media/upload", {
        method: "POST",
        body: { key: mediaKey, dataUrl },
      });
      await loadPublicSiteContent();
      currentImageClickTarget.src = normalizeMediaSrc(
        (siteContent.media || {})[mediaKey] || DEFAULT_SITE_MEDIA[mediaKey] || currentImageClickTarget.src
      );
      if (imageClickPreview) imageClickPreview.src = currentImageClickTarget.src;
      if (imageClickFileInput) imageClickFileInput.value = "";
      setImageClickFeedback(optimized ? "Imagem enviada com otimização!" : "Imagem enviada!", "success");
    } else {
      const dataUrl = await fileToDataUrl(file);
      await _applyImageClickSrc(dataUrl);
    }
  } catch (err) {
    setImageClickFeedback(err.message, "error");
  }
}

async function _applyImageClickSrc(src) {
  if (!currentImageClickTarget) return;
  const mediaKey = currentImageClickTarget.dataset.mediaKey;
  if (mediaKey) {
    if (!isValidMediaSrc(src)) { setImageClickFeedback("URL inválida.", "error"); return; }
    try {
      await apiRequest("/api/admin/site-content/media", {
        method: "POST",
        body: { key: mediaKey, src: normalizeMediaSrc(src) },
      });
      await loadPublicSiteContent();
      currentImageClickTarget.src = normalizeMediaSrc(src);
      if (imageClickPreview) imageClickPreview.src = currentImageClickTarget.src;
      setImageClickFeedback("Imagem atualizada!", "success");
    } catch (err) {
      setImageClickFeedback(err.message, "error");
    }
  } else {
    currentImageClickTarget.src = src;
    if (imageClickPreview) imageClickPreview.src = src;
    if (!currentImageClickTarget.dataset.editImgKey) {
      currentImageClickTarget.dataset.editImgKey = "img_" + Date.now();
    }
    setImageClickFeedback("Imagem atualizada! Clique em Salvar para publicar.", "success");
  }
}

function deleteImageClick() {
  if (!currentImageClickTarget) return;
  if (!confirm("Remover esta imagem?")) return;
  currentImageClickTarget.src = "";
  currentImageClickTarget.style.display = "none";
  closeImageClickEditor();
}

function updateInlineMediaPreview() {
  if (!inlineMediaPreview || !inlineMediaKeySelect) return;
  const key = String(inlineMediaKeySelect.value || "").trim();
  activeInlineMediaKey = key;
  const media = siteContent.media || DEFAULT_SITE_MEDIA;
  const src = normalizeMediaSrc(media[key] || DEFAULT_SITE_MEDIA[key] || "");
  if (src) {
    inlineMediaPreview.src = src;
  } else {
    inlineMediaPreview.removeAttribute("src");
  }
  inlineMediaPreview.alt = `Pre-visualizacao-${getInlineMediaLabel(key)}`;
}

function getInlineMediaLabel(mediaKey) {
  const item = MEDIA_FIELD_OPTIONS.find((entry) => entry.key === mediaKey);
  return item ? item.label : mediaKey;
}

function setInlineMediaFeedback(message, type = "info") {
  if (!inlineMediaFeedback) return;
  inlineMediaFeedback.textContent = String(message || "");
  inlineMediaFeedback.classList.remove("success", "error");
  if (type === "success" || type === "error") {
    inlineMediaFeedback.classList.add(type);
  }
}

function initializeInlineBuilderPanel() {
  setInlineBuilderTab("insert");
  updateInlineBuilderPanel();
}

function setInlineBuilderTab(tabName) {
  const next = ["insert", "pages", "themes"].includes(tabName) ? tabName : "insert";
  activeInlineBuilderTab = next;

  inlineBuilderTabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.inlineBuilderTab === next);
  });

  inlineBuilderPanes.forEach((pane) => {
    pane.classList.toggle("hidden", pane.dataset.inlineBuilderPane !== next);
  });
}

function updateInlineBuilderPanel() {
  if (!inlineBuilderPanel) return;
  // O painel lateral agora contém o menu de edição, o painel inteiro aparece se o admin estiver logado e vendo o site.
  const visible = canInlineEdit() && !siteView.classList.contains("hidden");
  inlineBuilderPanel.classList.toggle("hidden", !visible);
  document.body.classList.toggle("builder-visible", visible);

  // Ocultamos apenas as abas de edição (conteúdo/páginas) se a edição estiver inativa
  const tabsActive = inlineEditMode;
  const tabsContainer = inlineBuilderPanel.querySelector('.inline-builder-tabs');
  const panes = inlineBuilderPanel.querySelectorAll('.inline-builder-content');

  if (tabsContainer) tabsContainer.classList.toggle("hidden", !tabsActive);
  panes.forEach(pane => pane.classList.toggle("hidden", !tabsActive));

  if (visible && tabsActive) {
    setInlineBuilderTab(activeInlineBuilderTab || "insert");
  } else if (visible && !tabsActive) {
    // Esconder conteúdo ativo se modo de edição desativado
    panes.forEach(pane => pane.classList.add("hidden"));
  }
}

// ── Draggable toolbar descontinuado (agora acoplado ao painel lateral) ──────

function _positionFloatingEditor(targetElement) {
  const floatingEditor = document.getElementById('floating-text-editor');
  if (!floatingEditor || !targetElement) return;

  const rect = targetElement.getBoundingClientRect();
  const editorH = floatingEditor.offsetHeight || 380;
  const editorW = floatingEditor.offsetWidth || 660;
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  // Prefer to appear below the element, or above if not enough space
  let top = rect.bottom + window.scrollY + 8;
  if (rect.bottom + editorH > vh) {
    top = rect.top + window.scrollY - editorH - 8;
  }

  let left = rect.left + window.scrollX;
  if (left + editorW > vw + window.scrollX) {
    left = vw + window.scrollX - editorW - 12;
  }
  left = Math.max(8 + window.scrollX, left);

  floatingEditor.style.top = `${top}px`;
  floatingEditor.style.left = `${left}px`;
}

function applyRichTextChanges() {
  if (!quillEditorInstance || !currentRichTextTarget) return;
  const htmlContent = quillEditorInstance.root.innerHTML;
  currentRichTextTarget.innerHTML = htmlContent;
  closeRichTextModal();
}

function toggleInlineEditMode() {
  setInlineEditMode(!inlineEditMode);
}

function _handleImageEditClick(e) {
  if (!inlineEditMode) return;
  e.preventDefault();
  e.stopPropagation();
  // Since the event is on the wrapper, we need to find the image inside it
  const imgTarget = e.currentTarget.tagName === 'IMG' ? e.currentTarget : e.currentTarget.querySelector('img');
  if (imgTarget) openImageClickEditor(imgTarget);
}

// Called whenever the page changes while inline edit mode is active,
// so that newly-rendered images also get the click handler

var inlineStatusTimer = null;

function cancelInlineEdits() {
  if (!inlineEditMode || !canInlineEdit()) return;
  setInlineEditMode(false);
  renderPublicDynamicSections();
  setInlineStatus("Cancelado");
}

function collectInlineStructuredContent() {
  const cardMap = new Map(siteContent.homeCards.map((item) => [String(item.id), item]));
  const faqMap = new Map(siteContent.faqs.map((item) => [String(item.id), item]));

  const homeCards = homeDynamicCards
    ? Array.from(homeDynamicCards.querySelectorAll(".shortcut-card[data-home-card-id]"))
      .map((card) => {
        const id = String(card.dataset.homeCardId || "").trim();
        if (!id) return null;
        const current = cardMap.get(id) || {};
        const titleElement = card.querySelector("h4[data-edit-key]");
        const descElement = card.querySelector("p[data-edit-key]");
        const linkButton = card.querySelector("[data-public-page]");
        return {
          id,
          title: normalizeInlineText(titleElement ? titleElement.textContent : current.title || ""),
          description: normalizeInlineText(descElement ? descElement.textContent : current.description || ""),
          linkPage: String(
            (linkButton && linkButton.dataset.publicPage) || current.linkPage || "login",
          ).trim(),
        };
      })
      .filter((item) => item && item.title && item.description)
    : siteContent.homeCards.map((item) => ({ ...item }));

  const faqs = faqDynamicList
    ? Array.from(faqDynamicList.querySelectorAll(".faq-item[data-faq-id]"))
      .map((faqItem) => {
        const id = String(faqItem.dataset.faqId || "").trim();
        if (!id) return null;
        const current = faqMap.get(id) || {};
        const qElement = faqItem.querySelector('.faq-trigger[data-edit-key]');
        const aElement = faqItem.querySelector('.faq-content[data-edit-key]');
        return {
          id,
          question: normalizeInlineText(qElement ? qElement.textContent : current.question || ""),
          answer: normalizeInlineText(aElement ? aElement.textContent : current.answer || ""),
        };
      })
      .filter((item) => item && item.question && item.answer)
    : siteContent.faqs.map((item) => ({ ...item }));

  const customBlocks = buildDefaultCustomBlocks();
  SITE_PAGE_KEYS.forEach((page) => {
    const pageRoot = publicPages[page];
    if (!pageRoot) return;
    customBlocks[page] = Array.from(pageRoot.querySelectorAll(".custom-block[data-custom-block-id]"))
      .map((block) => collectSingleCustomBlock(block))
      .filter(Boolean)
      .slice(0, 40);
  });

  return { homeCards, faqs, customBlocks };
}

function collectSingleCustomBlock(blockElement) {
  const id = String(blockElement.dataset.customBlockId || "").trim();
  const type = String(blockElement.dataset.customBlockType || "").trim();
  const zone = normalizeCustomBlockZone(blockElement.dataset.customBlockZone);
  if (!id || !CUSTOM_BLOCK_TYPES.has(type)) return null;

  const output = { id, type, zone };
  const titleText = normalizeInlineText(
    (blockElement.querySelector(`[data-edit-key="cb_${id}_title"]`) || {}).textContent,
  );
  const mainText = normalizeInlineText(
    (blockElement.querySelector(`[data-edit-key="cb_${id}_text"]`) || {}).textContent,
  );
  const labelText = normalizeInlineText(
    (blockElement.querySelector(`[data-edit-key="cb_${id}_label"]`) || {}).textContent,
  );
  const text2 = normalizeInlineText(
    (blockElement.querySelector(`[data-edit-key="cb_${id}_text2"]`) || {}).textContent,
  );
  const text3 = normalizeInlineText(
    (blockElement.querySelector(`[data-edit-key="cb_${id}_text3"]`) || {}).textContent,
  );

  if (titleText) output.title = titleText;
  if (mainText) output.text = mainText;
  if (labelText) output.label = labelText;
  if (text2) output.text2 = text2;
  if (text3) output.text3 = text3;

  const runtime = findCustomBlockInMemory(id);
  if (runtime) {
    ["url", "url2", "targetPage", "height", "zone"].forEach((field) => {
      if (runtime[field] !== undefined && runtime[field] !== null && runtime[field] !== "") {
        output[field] = field === "zone" ? normalizeCustomBlockZone(runtime[field]) : runtime[field];
      }
    });
  }

  // Sincronizar trocas de imagens feitas no DOM não refletidas na memória de runtime
  if (type === "hero_banner") {
    if (blockElement.style.backgroundImage) {
      const match = blockElement.style.backgroundImage.match(/url\(['"]?(.*?)['"]?\)/);
      if (match) output.url = match[1];
    }
  } else if (type === "carousel" || type === "gallery") {
    const imgs = Array.from(blockElement.querySelectorAll("img"));
    if (imgs.length > 0) {
      output.url = imgs.map((img) => img.getAttribute("src")).filter(Boolean).join(",");
    }
  } else if (type === "image" || type === "image_text" || type === "text_image") {
    const imgElement = blockElement.querySelector("img.custom-block-image");
    if (imgElement && imgElement.hasAttribute("src")) {
      output.url = imgElement.getAttribute("src");
    }
  }

  return output;
}

function findCustomBlockInMemory(blockId) {
  const customBlocks = siteContent.customBlocks || {};
  for (const page of SITE_PAGE_KEYS) {
    const list = Array.isArray(customBlocks[page]) ? customBlocks[page] : [];
    const match = list.find((item) => String(item.id) === String(blockId));
    if (match) return match;
  }
  return null;
}

async function submitInlineMediaUrl() {
  if (!canInlineEdit() || !inlineMediaKeySelect || !inlineMediaUrlInput) return;
  const key = String(inlineMediaKeySelect.value || "").trim();
  const rawUrl = String(inlineMediaUrlInput.value || "").trim();

  if (!MEDIA_FIELD_OPTIONS.some((item) => item.key === key)) {
    setInlineMediaFeedback("Selecione uma área de imagem válida.", "error");
    return;
  }
  if (!rawUrl) {
    setInlineMediaFeedback("Informe a URL da imagem (internet) ou caminho interno.", "error");
    return;
  }
  if (!isValidMediaSrc(rawUrl)) {
    setInlineMediaFeedback("Endereço inválido. Use https://... ou assets/... .", "error");
    return;
  }

  try {
    await apiRequest("/api/admin/site-content/media", {
      method: "POST",
      body: { key, src: normalizeMediaSrc(rawUrl) },
    });
    await loadPublicSiteContent();
    updateInlineMediaPreview();
    inlineMediaUrlInput.value = "";
    setInlineMediaFeedback("Imagem atualizada com URL com sucesso.", "success");
    setInlineStatus(`Imagem "${getInlineMediaLabel(key)}" atualizada.`);
  } catch (error) {
    setInlineMediaFeedback(error.message, "error");
  }
}

async function submitInlineMediaFile() {
  if (!canInlineEdit() || !inlineMediaKeySelect || !inlineMediaFileInput) return;
  const key = String(inlineMediaKeySelect.value || "").trim();
  const file = inlineMediaFileInput.files && inlineMediaFileInput.files[0] ? inlineMediaFileInput.files[0] : null;

  if (!MEDIA_FIELD_OPTIONS.some((item) => item.key === key)) {
    setInlineMediaFeedback("Selecione uma área de imagem válida.", "error");
    return;
  }
  if (!file) {
    setInlineMediaFeedback("Selecione um arquivo do computador para enviar.", "error");
    return;
  }
  if (!ALLOWED_MEDIA_UPLOAD_TYPES.has(String(file.type || "").toLowerCase())) {
    setInlineMediaFeedback("Tipo inválido. Use JPG, PNG, WEBP ou GIF.", "error");
    return;
  }
  if (file.size > MAX_MEDIA_UPLOAD_BYTES) {
    setInlineMediaFeedback("Arquivo excede o limite de 4MB.", "error");
    return;
  }

  try {
    const { dataUrl, optimized, transformed } = await prepareMediaUploadData(file, key);
    await apiRequest("/api/admin/site-content/media/upload", {
      method: "POST",
      body: { key, dataUrl },
    });
    await loadPublicSiteContent();
    updateInlineMediaPreview();
    inlineMediaFileInput.value = "";
    const message = optimized
      ? "Imagem enviada com otimização."
      : transformed
        ? "Imagem enviada com ajuste para o bloco."
        : "Imagem enviada com sucesso.";
    setInlineMediaFeedback(message, "success");
    setInlineStatus(`Imagem "${getInlineMediaLabel(key)}" publicada.`);
  } catch (error) {
    setInlineMediaFeedback(error.message, "error");
  }
}

async function resetInlineMedia() {
  if (!canInlineEdit() || !inlineMediaKeySelect) return;
  const key = String(inlineMediaKeySelect.value || "").trim();
  if (!key) return;

  try {
    await apiRequest(`/api/admin/site-content/media/${encodeURIComponent(key)}`, { method: "DELETE" });
    await loadPublicSiteContent();
    updateInlineMediaPreview();
    setInlineMediaFeedback("Imagem restaurada para o padrão.", "success");
    setInlineStatus(`Imagem "${getInlineMediaLabel(key)}" restaurada.`);
  } catch (error) {
    setInlineMediaFeedback(error.message, "error");
  }
}

function setupInlineSortableContainer(container, itemSelector) {
  if (!container) return;

  const items = Array.from(container.querySelectorAll(itemSelector));
  items.forEach((item, index) => {
    item.classList.toggle("inline-draggable", inlineEditMode);
    item.dataset.sortPosition = String(index);
    ensureInlineDragHandle(item);
  });

  if (!container.dataset.inlineSortBound) {
    container.addEventListener("dragstart", onInlineSortDragStart);
    container.addEventListener("dragover", onInlineSortDragOver);
    container.addEventListener("drop", onInlineSortDrop);
    container.addEventListener("dragend", onInlineSortDragEnd);
    container.dataset.inlineSortBound = "true";
  }
}
