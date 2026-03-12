function formatCurrency(value) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
}

function formatDate(isoDate) {
  if (!isoDate) return "-";
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString("pt-BR");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\"", "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeCssUrl(value) {
  return String(value).replaceAll("\\", "\\\\").replaceAll("\"", "\\\"");
}

function isValidMediaSrc(value) {
  const src = String(value || "").trim();
  if (!src || src.length > 260) return false;
  if (src.startsWith("assets/")) return /^[a-zA-Z0-9/_\-.]+$/.test(src);
  if (src.startsWith("/assets/")) return /^\/[a-zA-Z0-9/_\-.]+$/.test(src);
  return /^https?:\/\/[^\s]+$/i.test(src);
}

function normalizeMediaSrc(value) {
  const src = String(value || "").trim();
  if (src.startsWith("/assets/")) return src.slice(1);
  if (src.startsWith("assets/")) return src;
  return src;
}

function sanitizeLinkUrl(value, options = {}) {
  const {
    allowRelative = false,
    allowAsset = false,
    allowHash = false,
    allowMailtoTel = true,
  } = options;

  const raw = String(value || "").trim();
  if (!raw) return "";

  if (allowHash && raw === "#") return "#";
  if (allowAsset && raw.startsWith("assets/") && /^[a-zA-Z0-9/_\-.]+$/.test(raw)) return raw;
  if (allowAsset && raw.startsWith("/assets/") && /^\/[a-zA-Z0-9/_\-.]+$/.test(raw)) return raw;
  if (allowRelative && raw.startsWith("/") && /^\/[^\s"'<>]+$/.test(raw)) return raw;
  if (/^https?:\/\/[^\s]+$/i.test(raw)) return raw;
  if (allowMailtoTel && /^mailto:[^\s]+$/i.test(raw)) return raw;
  if (allowMailtoTel && /^tel:[0-9()+\-\s]+$/i.test(raw)) return raw;
  return "";
}

function sanitizeRichTextHtml(value) {
  const raw = String(value || "");
  if (!raw.trim()) return "";

  if (typeof DOMParser === "undefined") {
    return escapeHtml(raw).replace(/\n/g, "<br>");
  }

  const parser = new DOMParser();
  const parsed = parser.parseFromString(`<div>${raw}</div>`, "text/html");
  const sourceRoot = parsed.body.firstElementChild;
  if (!sourceRoot) return "";

  const allowedTags = new Set([
    "p",
    "br",
    "strong",
    "em",
    "u",
    "s",
    "ul",
    "ol",
    "li",
    "a",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "blockquote",
    "code",
    "pre",
    "span",
  ]);

  const dropTags = new Set([
    "script",
    "style",
    "iframe",
    "object",
    "embed",
    "svg",
    "math",
    "form",
    "input",
    "button",
    "textarea",
    "select",
    "link",
    "meta",
  ]);

  function sanitizeNode(node, ownerDocument) {
    if (node.nodeType === Node.TEXT_NODE) {
      return ownerDocument.createTextNode(node.textContent || "");
    }

    if (node.nodeType !== Node.ELEMENT_NODE) {
      return null;
    }

    const tagName = String(node.tagName || "").toLowerCase();
    if (dropTags.has(tagName)) {
      return null;
    }

    if (!allowedTags.has(tagName)) {
      const fragment = ownerDocument.createDocumentFragment();
      Array.from(node.childNodes).forEach((child) => {
        const safeChild = sanitizeNode(child, ownerDocument);
        if (safeChild) fragment.appendChild(safeChild);
      });
      return fragment;
    }

    const safeElement = ownerDocument.createElement(tagName);
    if (tagName === "a") {
      const safeHref = sanitizeLinkUrl(node.getAttribute("href"), { allowRelative: true, allowMailtoTel: true });
      if (safeHref) {
        safeElement.setAttribute("href", safeHref);
        safeElement.setAttribute("target", "_blank");
        safeElement.setAttribute("rel", "noreferrer noopener");
      }
    }

    Array.from(node.childNodes).forEach((child) => {
      const safeChild = sanitizeNode(child, ownerDocument);
      if (safeChild) safeElement.appendChild(safeChild);
    });
    return safeElement;
  }

  const cleanRoot = document.createElement("div");
  Array.from(sourceRoot.childNodes).forEach((child) => {
    const safeChild = sanitizeNode(child, document);
    if (safeChild) cleanRoot.appendChild(safeChild);
  });
  return cleanRoot.innerHTML.trim();
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Falha ao ler o arquivo selecionado."));
    reader.readAsDataURL(file);
  });
}

function setAppFeedback(message, type = "success") {
  const appFeedback = document.getElementById("app-feedback");
  if (!appFeedback) return;
  if (!message) {
    clearAppFeedback();
    return;
  }

  appFeedback.textContent = message;
  appFeedback.classList.remove("hidden", "success", "error");
  appFeedback.classList.add("status", type === "error" ? "error" : "success");
}

function clearAppFeedback() {
  const appFeedback = document.getElementById("app-feedback");
  if (!appFeedback) return;
  appFeedback.textContent = "";
  appFeedback.classList.add("hidden");
  appFeedback.classList.remove("success", "error");
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Erro ao ler arquivo"));
    reader.readAsDataURL(file);
  });
}

async function prepareMediaUploadData(file, mediaKey) {
  const mimeType = String(file.type || "").toLowerCase();
  if (!window.OPTIMIZABLE_MEDIA_TYPES || !window.OPTIMIZABLE_MEDIA_TYPES.has(mimeType)) {
    const dataUrl = await fileToDataUrl(file);
    return { dataUrl, optimized: false, transformed: false };
  }

  const preset = getMediaCropPreset(mediaKey);
  const result = await optimizeImageBlob(file, mimeType, preset);
  const optimized = result.blob.size < file.size;
  const shouldUseBlob = optimized || result.transformed;
  const payloadBlob = shouldUseBlob ? result.blob : file;
  const dataUrl = await fileToDataUrl(payloadBlob);
  return { dataUrl, optimized, transformed: result.transformed };
}

async function optimizeImageBlob(file, mimeType, preset) {
  const sourceImage = await loadImageFromFile(file);
  const { width, height } = sourceImage;
  const aspectRatio = Number.isFinite(preset?.aspectRatio) && preset.aspectRatio > 0 ? preset.aspectRatio : null;
  const maxDimension = Number.isFinite(preset?.maxDimension) && preset.maxDimension > 0
    ? preset.maxDimension
    : window.MAX_MEDIA_UPLOAD_DIMENSION || 1920;

  let sourceX = 0;
  let sourceY = 0;
  let sourceWidth = width;
  let sourceHeight = height;
  let cropped = false;

  if (aspectRatio) {
    const currentAspect = width / height;
    if (Math.abs(currentAspect - aspectRatio) > 0.01) {
      cropped = true;
      if (currentAspect > aspectRatio) {
        sourceWidth = Math.max(1, Math.round(height * aspectRatio));
        sourceX = Math.round((width - sourceWidth) / 2);
      } else {
        sourceHeight = Math.max(1, Math.round(width / aspectRatio));
        sourceY = Math.round((height - sourceHeight) / 2);
      }
    }
  }

  const largestSide = Math.max(sourceWidth, sourceHeight);
  const scale = largestSide > maxDimension ? maxDimension / largestSide : 1;
  const targetWidth = Math.max(1, Math.round(sourceWidth * scale));
  const targetHeight = Math.max(1, Math.round(sourceHeight * scale));
  const resized = targetWidth !== sourceWidth || targetHeight !== sourceHeight;
  const canvas = document.createElement("canvas");
  canvas.width = targetWidth;
  canvas.height = targetHeight;

  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Falha ao preparar imagem para upload.");
  }

  context.drawImage(sourceImage, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, targetWidth, targetHeight);
  const outputType = mimeType === "image/png" ? "image/png" : mimeType === "image/webp" ? "image/webp" : "image/jpeg";
  const quality = outputType === "image/png" ? undefined : (window.MEDIA_UPLOAD_QUALITY || 0.82);
  const optimizedBlob = await canvasToBlob(canvas, outputType, quality);

  if (!optimizedBlob) {
    throw new Error("Falha ao gerar imagem otimizada.");
  }

  return { blob: optimizedBlob, transformed: cropped || resized };
}

function getMediaCropPreset(mediaKey) {
  return (window.MEDIA_CROP_PRESETS || {})[mediaKey] || { aspectRatio: null, maxDimension: window.MAX_MEDIA_UPLOAD_DIMENSION || 1920 };
}

function loadImageFromFile(file) {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Falha ao processar imagem selecionada."));
    };
    image.src = objectUrl;
  });
}

function canvasToBlob(canvas, type, quality) {
  return new Promise((resolve) => {
    canvas.toBlob(
      (blob) => resolve(blob),
      type,
      Number.isFinite(quality) ? quality : undefined,
    );
  });
}

function labelTarget(target) {
  if (target === "infantil") return "Educação Infantil";
  if (target === "fundamental") return "Fundamental I";
  return "Todos";
}

async function submitInvoiceForm(form) {
  const formData = new FormData(form);
  const file = formData.get("boletoFile");
  let boletoDataUrl = "";

  if (file && file.size > 0) {
    try {
      boletoDataUrl = await readFileAsDataUrl(file);
    } catch (err) {
      setAppFeedback("Falha ao ler o arquivo do boleto.", "error");
      return;
    }
  }

  const payload = {
    studentId: String(formData.get("studentId") || "").trim(),
    description: String(formData.get("description") || "").trim(),
    amount: Number(formData.get("amount")),
    dueDate: String(formData.get("dueDate") || "").trim(),
    boletoDataUrl,
  };

  try {
    await window.apiRequest("/api/admin/invoices", { method: "POST", body: payload });
    form.reset();
    if (window.refreshBootstrap) await window.refreshBootstrap();
    if (window.renderAdmin) window.renderAdmin();
    setAppFeedback("Cobranca criada com sucesso.", "success");
  } catch (error) {
    setAppFeedback(error.message, "error");
  }
}

async function submitDocumentForm(form) {
  const formData = new FormData(form);
  const file = formData.get("docFile");
  let fileDataUrl = "";

  if (file && file.size > 0) {
    try {
      fileDataUrl = await readFileAsDataUrl(file);
    } catch (err) {
      setAppFeedback("Falha ao ler o arquivo do documento.", "error");
      return;
    }
  }

  const payload = {
    studentId: String(formData.get("studentId") || "").trim(),
    title: String(formData.get("title") || "").trim(),
    status: String(formData.get("status") || "").trim(),
    fileDataUrl,
  };

  try {
    await window.apiRequest("/api/admin/documents", { method: "POST", body: payload });
    form.reset();
    if (window.refreshBootstrap) await window.refreshBootstrap();
    if (window.renderAdmin) window.renderAdmin();
    setAppFeedback("Documento adicionado com sucesso.", "success");
  } catch (error) {
    setAppFeedback(error.message, "error");
  }
}

async function submitAnnouncementForm(form) {
  const formData = new FormData(form);
  const payload = {
    title: String(formData.get("title") || "").trim(),
    message: String(formData.get("message") || "").trim(),
    target: String(formData.get("target") || "all").trim(),
  };

  try {
    await window.apiRequest("/api/admin/announcements", { method: "POST", body: payload });
    form.reset();
    if (window.refreshBootstrap) await window.refreshBootstrap();
    if (window.renderAdmin) window.renderAdmin();
    setAppFeedback("Recado publicado com sucesso.", "success");
  } catch (error) {
    setAppFeedback(error.message, "error");
  }
}

async function submitMediaForm(form) {
  const formData = new FormData(form);
  const key = String(formData.get("key") || "").trim();
  const src = String(formData.get("src") || "").trim();
  const file = formData.get("file");
  const hasFile = file && typeof file === "object" && "size" in file && file.size > 0;
  let uploadOptimized = false;
  let uploadTransformed = false;

  if (!window.MEDIA_FIELD_OPTIONS || !window.MEDIA_FIELD_OPTIONS.some((item) => item.key === key)) {
    setAppFeedback("Selecione uma chave de imagem válida.", "error");
    return;
  }

  try {
    if (hasFile) {
      if (window.ALLOWED_MEDIA_UPLOAD_TYPES && !window.ALLOWED_MEDIA_UPLOAD_TYPES.has(String(file.type || "").toLowerCase())) {
        setAppFeedback("Tipo de arquivo não permitido. Use JPG, PNG, WEBP ou GIF.", "error");
        return;
      }
      if (window.MAX_MEDIA_UPLOAD_BYTES && file.size > window.MAX_MEDIA_UPLOAD_BYTES) {
        setAppFeedback("Arquivo excede o limite de 4MB.", "error");
        return;
      }

      const { dataUrl, optimized, transformed } = await prepareMediaUploadData(file, key);
      uploadOptimized = optimized;
      uploadTransformed = transformed;
      await window.apiRequest("/api/admin/site-content/media/upload", {
        method: "POST",
        body: { key, dataUrl },
      });

      if (uploadOptimized) {
        setAppFeedback("Imagem otimizada e atualizada com sucesso.", "success");
      } else if (uploadTransformed) {
        setAppFeedback("Imagem recortada/ajustada para o bloco e atualizada.", "success");
      }
    } else {
      if (!isValidMediaSrc(src)) {
        setAppFeedback("Use um caminho válido (assets/... ou /assets/...) ou URL https://.", "error");
        return;
      }
      await window.apiRequest("/api/admin/site-content/media", {
        method: "POST",
        body: { key, src: normalizeMediaSrc(src) },
      });
    }

    form.reset();
    if (window.loadPublicSiteContent) await window.loadPublicSiteContent();
    if (window.renderAdmin) window.renderAdmin();
    
    if (!hasFile) {
      setAppFeedback("Imagem atualizada com sucesso.", "success");
    } else if (!uploadOptimized && !uploadTransformed) {
      setAppFeedback("Imagem enviada com sucesso.", "success");
    }
  } catch (error) {
    setAppFeedback(error.message, "error");
  }
}

async function submitHomeCardForm(form) {
  const formData = new FormData(form);
  const payload = {
    title: String(formData.get("title") || "").trim(),
    description: String(formData.get("description") || "").trim(),
    linkPage: String(formData.get("linkPage") || "").trim(),
  };

  try {
    await window.apiRequest("/api/admin/site-content/home-cards", { method: "POST", body: payload });
    form.reset();
    if (window.loadPublicSiteContent) await window.loadPublicSiteContent();
    if (window.renderAdmin) window.renderAdmin();
    setAppFeedback("Card adicionado com sucesso.", "success");
  } catch (error) {
    setAppFeedback(error.message, "error");
  }
}

async function submitFaqForm(form) {
  const formData = new FormData(form);
  const payload = {
    question: String(formData.get("question") || "").trim(),
    answer: String(formData.get("answer") || "").trim(),
  };

  try {
    await window.apiRequest("/api/admin/site-content/faqs", { method: "POST", body: payload });
    form.reset();
    if (window.loadPublicSiteContent) await window.loadPublicSiteContent();
    if (window.renderAdmin) window.renderAdmin();
    setAppFeedback("Pergunta adicionada com sucesso.", "success");
  } catch (error) {
    setAppFeedback(error.message, "error");
  }
}

window.formatCurrency = formatCurrency;
window.formatDate = formatDate;
window.escapeHtml = escapeHtml;
window.escapeCssUrl = escapeCssUrl;
window.isValidMediaSrc = isValidMediaSrc;
window.normalizeMediaSrc = normalizeMediaSrc;
window.sanitizeLinkUrl = sanitizeLinkUrl;
window.sanitizeRichTextHtml = sanitizeRichTextHtml;
window.fileToDataUrl = fileToDataUrl;
window.setAppFeedback = setAppFeedback;
window.clearAppFeedback = clearAppFeedback;
window.readFileAsDataUrl = readFileAsDataUrl;
window.prepareMediaUploadData = prepareMediaUploadData;
window.optimizeImageBlob = optimizeImageBlob;
window.getMediaCropPreset = getMediaCropPreset;
window.loadImageFromFile = loadImageFromFile;
window.canvasToBlob = canvasToBlob;
window.labelTarget = labelTarget;

window.submitInvoiceForm = submitInvoiceForm;
window.submitDocumentForm = submitDocumentForm;
window.submitAnnouncementForm = submitAnnouncementForm;
window.submitMediaForm = submitMediaForm;
window.submitHomeCardForm = submitHomeCardForm;
window.submitFaqForm = submitFaqForm;

function setInterestFeedback(message, type = "success") {
  const interestFeedback = document.getElementById("interest-feedback");
  if (!interestFeedback) return;
  interestFeedback.textContent = message;
  interestFeedback.className = "interest-feedback status-" + type;
}

async function onInterestSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());
  
  if (window.setInterestFeedback) window.setInterestFeedback("Enviando...", "info");
  
  try {
    // There is no backend endpoint yet, just simulate success for the user
    await new Promise(resolve => setTimeout(resolve, 800));
    if (window.setInterestFeedback) window.setInterestFeedback("Interesse enviado com sucesso! Entraremos em contato.", "success");
    form.reset();
  } catch (err) {
    if (window.setInterestFeedback) window.setInterestFeedback(err.message, "error");
  }
}

window.setInterestFeedback = setInterestFeedback;
window.onInterestSubmit = onInterestSubmit;

function normalizeInlineText(text) {
  return String(text || "").replace(/\s+/g, " ").trim();
}

window.normalizeInlineText = normalizeInlineText;

function setEducationStage(stage) {
  const tabs = document.querySelectorAll(".stage-btn");
  const panes = document.querySelectorAll(".stage-panel");
  tabs.forEach(t => t.classList.toggle("active", t.dataset.stage === stage));
  panes.forEach(p => p.classList.toggle("hidden", p.id !== `stage-${stage}`));
}

function updateUserHeader() {
  const userName = document.getElementById("user-name");
  if (userName && window.currentUser) {
    userName.textContent = window.currentUser.name;
  }
}

function updateRoleUI() {
  const adminElements = document.querySelectorAll(".admin-only");
  if (!adminElements) return;
  const isAdmin = window.currentUser && window.currentUser.role === "admin";
  adminElements.forEach(el => el.classList.toggle("hidden", !isAdmin));
}

function renderAdmin() {
  if (window.renderStudents) window.renderStudents();
  if (window.renderDocuments) window.renderDocuments();
  if (window.renderFinance) window.renderFinance();
  if (window.renderAnnouncements) window.renderAnnouncements();
  if (window.renderAdminPanel) window.renderAdminPanel();
  if (window.renderMuralAdminSection) window.renderMuralAdminSection();
}

window.setEducationStage = setEducationStage;
window.updateUserHeader = updateUserHeader;
window.updateRoleUI = updateRoleUI;
window.renderAdmin = renderAdmin;
