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
  "text", "image", "button", "divider", "spacer", "placeholder", "youtube", "map", "embed", "drive", "carousel", "calendar", "docs", "slides", "sheets", "forms", "charts", "collapsible", "social", "columns2", "columns3", "toc", "testimonials", "pricing", "cta-banner",
]);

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

// Application State Variables
window.authToken = "";
window.currentUser = null;
window.currentTab = "overview";
window.currentPublicPage = "home";
window.siteContent = structuredClone(DEFAULT_PUBLIC_CONTENT);
window.state = {
  students: [],
  documents: [],
  invoices: [],
  announcements: [],
  parents: [],
};

// DOM Elements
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
window.quillEditorInstance = null;
window.currentRichTextTarget = null;

// Image click editor variables
var imageClickEditor = document.getElementById("image-click-editor");
var imageClickPreview = document.getElementById("image-click-preview");
var imageClickUrlInput = document.getElementById("image-click-url");
var imageClickFileInput = document.getElementById("image-click-file");
var imageClickFeedback = document.getElementById("image-click-feedback");
window.currentImageClickTarget = null; // The <img> element being edited
window.customBlockContainers = [];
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

window.carouselState = {
  hero: 0,
  structure: 0,
};

window.heroAutoRotateTimer = null;
window.revealObserver = null;
window.inlineEditMode = false;
window.inlineEditableElements = [];
window.inlineEditableDefaults = {};
window.inlineDragContext = null;
window.activeInlineMediaKey = "";
window.activeInlineBuilderTab = "insert";
window.activeInlineBlockContext = null;
window.activeInlineBlockDraft = null;
window.activeInlineInsertZone = "slot-end";

// Mural state
window.muralCalendarDate = new Date();
window.selectedMuralDate = null;

var publicPages = {
  home: document.getElementById("public-home"),
  institution: document.getElementById("public-institution"),
  education: document.getElementById("public-education"),
  convenios: document.getElementById("public-convenios"),
  mural: document.getElementById("public-mural"),
  login: document.getElementById("public-login"),
  transicao: document.getElementById("public-transicao"),
  avaliacao: document.getElementById("public-avaliacao"),
  inclusao: document.getElementById("public-inclusao"),
  comunicacao: document.getElementById("public-comunicacao"),
  portal: document.getElementById("public-portal"),
  seguranca: document.getElementById("public-seguranca"),
};

var educationStages = {
  infantil: document.getElementById("stage-infantil"),
  fundamental: document.getElementById("stage-fundamental"),
};

var panes = {
  overview: document.getElementById("tab-overview"),
  students: document.getElementById("tab-students"),
  documents: document.getElementById("tab-documents"),
  finance: document.getElementById("tab-finance"),
  announcements: document.getElementById("tab-announcements"),
  mural: document.getElementById("tab-mural"),
  admin: document.getElementById("tab-admin"),
  chat: document.getElementById("tab-chat"),
};

window.publicPages = publicPages;
window.educationStages = educationStages;
window.panes = panes;

// Chat state
window.chatState = {
  messages: [],
  activeContactId: null,
  pollsInterval: null
};

// Event Bindings are done elsewhere in modular functions
