function insertCustomBlock(type) {
  if (!window.inlineEditMode || !window.canInlineEdit()) return;
  if (!window.CUSTOM_BLOCK_TYPES || !window.CUSTOM_BLOCK_TYPES.has(type)) return;

  const page = window.currentPublicPage;
  if (!window.SITE_PAGE_KEYS || !window.SITE_PAGE_KEYS.includes(page)) return;
  if (!window.siteContent.customBlocks || typeof window.siteContent.customBlocks !== "object") {
    window.siteContent.customBlocks = window.buildDefaultCustomBlocks ? window.buildDefaultCustomBlocks() : {};
  }

  const zone = window.normalizeCustomBlockZone ? window.normalizeCustomBlockZone(window.activeInlineInsertZone || (window.getFirstZoneForPage && window.getFirstZoneForPage(page))) : "slot-end";
  const block = createDefaultCustomBlock(type, zone);
  if (!Array.isArray(window.siteContent.customBlocks[page])) {
    window.siteContent.customBlocks[page] = [];
  }
  window.siteContent.customBlocks[page].push(block);
  if (window.renderPublicDynamicSections) window.renderPublicDynamicSections();
  if (window.updateInlineSortHandles) window.updateInlineSortHandles();

  if (type === "image") {
    configureCustomBlock(block.id, page);
  }
}

function createDefaultCustomBlock(type, zone = "slot-end") {
  const id = `cb_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
  const base = { id, type, zone: window.normalizeCustomBlockZone ? window.normalizeCustomBlockZone(zone) : zone };
  if (type === "divider") return base;
  if (type === "spacer") return { ...base, height: 36 };
  if (type === "image") return { ...base, title: "Nova imagem", url: "assets/images/kids-collective-1.jpg" };
  if (type === "button") return { ...base, title: "Ação", text: "Texto de apoio", label: "Clique aqui", targetPage: "home" };
  if (type === "youtube") return { ...base, title: "Vídeo", url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" };
  if (type === "map") return { ...base, title: "Mapa", url: "https://www.google.com/maps" };
  if (type === "embed") return { ...base, title: "Embed", url: "https://example.com" };
  if (type === "drive") return { ...base, title: "Drive", url: "https://drive.google.com" };
  if (type === "carousel") {
    return {
      ...base,
      title: "Carrossel de imagens",
      url: "assets/images/kids-collective-1.jpg,assets/images/kids-didactic-toys.jpg,assets/images/kids-active-learning.jpg",
    };
  }
  if (type === "calendar") return { ...base, title: "Calendario", url: "https://calendar.google.com" };
  if (type === "docs") return { ...base, title: "Documento", url: "https://docs.google.com/document" };
  if (type === "slides") return { ...base, title: "Slides", url: "https://docs.google.com/presentation" };
  if (type === "sheets") return { ...base, title: "Planilha", url: "https://docs.google.com/spreadsheets" };
  if (type === "forms") return { ...base, title: "Formulario", url: "https://docs.google.com/forms" };
  if (type === "charts") return { ...base, title: "Grafico", url: "https://lookerstudio.google.com" };
  if (type === "collapsible") return { ...base, title: "Grupo retratil", text: "Conteúdo retratil" };
  if (type === "social") return { ...base, title: "Redes sociais", url: "https://instagram.com", url2: "https://facebook.com" };
  if (type === "columns2") return { ...base, title: "Bloco 2 colunas", text: "Coluna 1", text2: "Coluna 2" };
  if (type === "columns3") return { ...base, title: "Bloco 3 colunas", text: "Coluna 1", text2: "Coluna 2", text3: "Coluna 3" };
  if (type === "toc") return { ...base, title: "Sumario da página" };
  if (type === "placeholder") return { ...base, title: "Placeholder", text: "Novo conteúdo" };
  return { ...base, type: "text", title: "Caixa de texto", text: "Novo bloco de texto" };
}

function handleCustomBlockAction(action, blockElement) {
  const blockId = String(blockElement.dataset.customBlockId || "").trim();
  const page = String(blockElement.dataset.customBlockPage || "").trim();
  if (!blockId || !window.SITE_PAGE_KEYS || !window.SITE_PAGE_KEYS.includes(page)) return;

  if (action === "remove") {
    removeCustomBlock(blockId, page);
    return;
  }
  if (action === "config") {
    configureCustomBlock(blockId, page);
  }
}

function removeCustomBlock(blockId, page) {
  if (!window.siteContent.customBlocks || !Array.isArray(window.siteContent.customBlocks[page])) return;
  window.siteContent.customBlocks[page] = window.siteContent.customBlocks[page].filter((item) => String(item.id) !== String(blockId));
  if (window.renderPublicDynamicSections) window.renderPublicDynamicSections();
}

function configureCustomBlock(blockId, page) {
  const blocks = window.siteContent.customBlocks && Array.isArray(window.siteContent.customBlocks[page])
    ? window.siteContent.customBlocks[page]
    : [];
  const block = blocks.find((item) => String(item.id) === String(blockId));
  if (!block) return;
  openInlineBlockEditor(page, block);
}

function openInlineBlockEditor(page, block) {
  const inlineBlockEditor = document.getElementById("inline-block-editor");
  const inlineBlockFields = document.getElementById("inline-block-fields");
  const inlineBlockPreview = document.getElementById("inline-block-preview");
  const inlineBlockTitle = document.getElementById("inline-block-title");
  const inlineBlockMeta = document.getElementById("inline-block-meta");

  if (!inlineBlockEditor || !inlineBlockFields || !inlineBlockPreview) return;
  if (!block || !block.id || !block.type) return;
  window.activeInlineBlockContext = { page, blockId: String(block.id) };
  window.activeInlineBlockDraft = structuredClone(block);

  if (inlineBlockTitle) {
    inlineBlockTitle.textContent = `Configurar bloco: ${inlineBlockTypeLabel(block.type)}`;
  }
  if (inlineBlockMeta) {
    inlineBlockMeta.textContent = `Página: ${pageLabel(page)} | Tipo: ${inlineBlockTypeLabel(block.type)}`;
  }
  setInlineBlockFeedback("");
  renderInlineBlockFields();
  renderInlineBlockPreview();
  inlineBlockEditor.classList.remove("hidden");
}

function renderInlineBlockFields() {
  const inlineBlockFields = document.getElementById("inline-block-fields");
  if (!inlineBlockFields || !window.activeInlineBlockDraft) return;
  
  const escapeHtmlHelper = window.escapeHtml || window.exploreHtml || function(str) { return str; };
  const block = window.activeInlineBlockDraft;
  const fieldInput = (label, name, value = "", placeholder = "") => `
    <label>
      ${label}
      <input name="${escapeHtmlHelper(name)}" value="${escapeHtmlHelper(String(value || ""))}" placeholder="${escapeHtmlHelper(placeholder)}" />
    </label>
  `;
  const fieldTextarea = (label, name, value = "", placeholder = "") => `
    <label>
      ${label}
      <textarea name="${escapeHtmlHelper(name)}" placeholder="${escapeHtmlHelper(placeholder)}">${escapeHtmlHelper(String(value || ""))}</textarea>
    </label>
  `;

  const embedLikeTypes = new Set(["youtube", "map", "embed", "drive", "calendar", "docs", "slides", "sheets", "forms", "charts"]);
  const pageOptions = (window.SITE_PAGE_KEYS || []).filter(p => p !== "contact").map(
    (page) => `<option value="${escapeHtmlHelper(page)}"${block.targetPage === page ? " selected" : ""}>${escapeHtmlHelper(pageLabel(page))}</option>`,
  ).join("");
  let html = "";

  if (block.type === "divider") {
    html = `<p class="admin-meta">Este bloco adiciona uma linha divisória na página.</p>`;
  } else if (block.type === "spacer") {
    html = `
      <label>
        Altura do espaçador (20 a 160 px)
        <input name="height" type="number" min="20" max="160" value="${escapeHtmlHelper(String(block.height || 36))}" />
      </label>
    `;
  } else if (block.type === "image") {
    html = `
      ${fieldInput("Titulo", "title", block.title, "Ex.: Brincadeira coletiva")}
      ${fieldInput("URL/caminho da imagem", "url", block.url, "https://... ou assets/images/...")}
      <div class="inline-block-image-tools">
        <label>
          Arquivo do computador
          <input id="inline-block-image-file" type="file" accept="image/jpeg,image/png,image/webp,image/gif" />
        </label>
        <button type="button" class="small-btn" data-inline-block-action="upload-image">Enviar arquivo e usar imagem</button>
      </div>
    `;
  } else if (block.type === "button") {
    html = `
      ${fieldInput("Titulo", "title", block.title, "Bloco de ação")}
      ${fieldTextarea("Texto de apoio", "text", block.text, "Mensagem para os pais")}
      ${fieldInput("Texto do botao", "label", block.label, "Clique aqui")}
      <label>
        Página interna
        <select name="targetPage">${pageOptions}</select>
      </label>
      ${fieldInput("Link externo (opcional)", "url", block.url, "https://...")}
    `;
  } else if (block.type === "carousel") {
    const tVal = block.transition || "slide";
    const parseCarouselHelper = window.parseCarouselUrls || function(urls) { return String(urls||"").split(',').map(s=>s.trim()).filter(Boolean); };
    
    html = `
      ${fieldInput("Titulo", "title", block.title, "Carrossel de imagens")}
      ${fieldTextarea("Lista de imagens (uma por linha ou separadas por virgula)", "carouselUrls", parseCarouselHelper(block.url).join("\n"), "assets/images/foto.jpg")}
      <label>
        Tipo de Transição
        <select name="transition">
          <option value="slide"${tVal === "slide" ? " selected" : ""}>Deslizar (Clássico)</option>
          <option value="seamless"${tVal === "seamless" ? " selected" : ""}>Carrossel Infinito</option>
          <option value="fade"${tVal === "fade" ? " selected" : ""}>Dissolver (Suave)</option>
          <option value="zoom"${tVal === "zoom" ? " selected" : ""}>Zoom In/Out</option>
          <option value="effect"${tVal === "effect" ? " selected" : ""}>Corte Rápido</option>
          <option value="film"${tVal === "film" ? " selected" : ""}>Efeito Rolo de Filme</option>
          <option value="parallax"${tVal === "parallax" ? " selected" : ""}>Sobreposição (Fundo Fixo)</option>
        </select>
      </label>
    `;
  } else if (embedLikeTypes.has(block.type)) {
    html = `
      ${fieldInput("Titulo", "title", block.title, inlineBlockTypeLabel(block.type))}
      ${fieldInput("URL para incorporar", "url", block.url, "https://...")}
    `;
  } else if (block.type === "social") {
    html = `
      ${fieldInput("Titulo", "title", block.title, "Redes sociais")}
      ${fieldInput("Instagram", "url", block.url, "https://instagram.com/...")}
      ${fieldInput("Facebook", "url2", block.url2, "https://facebook.com/...")}
    `;
  } else if (block.type === "columns2") {
    html = `
      ${fieldInput("Titulo", "title", block.title, "Bloco 2 colunas")}
      ${fieldTextarea("Coluna 1", "text", block.text, "Conteúdo da coluna 1")}
      ${fieldTextarea("Coluna 2", "text2", block.text2, "Conteúdo da coluna 2")}
    `;
  } else if (block.type === "columns3") {
    html = `
      ${fieldInput("Titulo", "title", block.title, "Bloco 3 colunas")}
      ${fieldTextarea("Coluna 1", "text", block.text, "Conteúdo da coluna 1")}
      ${fieldTextarea("Coluna 2", "text2", block.text2, "Conteúdo da coluna 2")}
      ${fieldTextarea("Coluna 3", "text3", block.text3, "Conteúdo da coluna 3")}
    `;
  } else if (block.type === "toc") {
    html = `${fieldInput("Titulo", "title", block.title, "Sumario da página")}`;
  } else {
    html = `
      ${fieldInput("Titulo", "title", block.title, "Titulo do bloco")}
      ${fieldTextarea("Texto", "text", block.text, "Conteúdo do bloco")}
    `;
  }

  html += _layoutControlHtml(block);
  inlineBlockFields.innerHTML = html;
}

function _layoutControlHtml(block) {
  const widthVal = block.width || "100";
  const alignVal = block.align || "center";
  return `
    <fieldset class="block-layout-fieldset">
      <legend>📐 Tamanho e posição</legend>
      <label>
        Largura do bloco
        <select name="width">
          <option value="25"${widthVal === "25" ? " selected" : ""}>25% — Pequeno</option>
          <option value="33"${widthVal === "33" ? " selected" : ""}>33% — 1/3</option>
          <option value="50"${widthVal === "50" ? " selected" : ""}>50% — Metade</option>
          <option value="66"${widthVal === "66" ? " selected" : ""}>66% — 2/3</option>
          <option value="75"${widthVal === "75" ? " selected" : ""}>75% — Grande</option>
          <option value="100"${widthVal === "100" ? " selected" : ""}>100% — Toda a largura</option>
        </select>
      </label>
      <label>
        Posição horizontal
        <select name="align">
          <option value="left"${alignVal === "left" ? " selected" : ""}>← Esquerda</option>
          <option value="center"${alignVal === "center" ? " selected" : ""}>↔ Centro</option>
          <option value="right"${alignVal === "right" ? " selected" : ""}>→ Direita</option>
        </select>
      </label>
    </fieldset>
  `;
}

function renderInlineBlockPreview() {
  const inlineBlockPreview = document.getElementById("inline-block-preview");
  if (!inlineBlockPreview || !window.activeInlineBlockDraft) return;
  const block = window.activeInlineBlockDraft;
  const type = block.type;
  const title = block.title || inlineBlockTypeLabel(type);
  const escapeHtmlHelper = window.escapeHtml || window.exploreHtml || function(str) { return str; };

  if (type === "divider") {
    inlineBlockPreview.innerHTML = `<h6>${escapeHtmlHelper(title)}</h6><hr class="custom-divider" />`;
    return;
  }
  if (type === "spacer") {
    const height = Number.isFinite(Number(block.height)) ? Math.max(20, Math.min(160, Number(block.height))) : 36;
    inlineBlockPreview.innerHTML = `<h6>${escapeHtmlHelper(title)}</h6><div class="custom-spacer" style="height:${height}px"></div>`;
    return;
  }
  if (type === "image") {
    const src = window.normalizeMediaSrc ? window.normalizeMediaSrc(block.url || "assets/images/kids-collective-1.jpg") : block.url;
    inlineBlockPreview.innerHTML = `<h6>${escapeHtmlHelper(title)}</h6><img class="custom-block-image" src="${escapeHtmlHelper(src)}" alt="${escapeHtmlHelper(title)}" />`;
    return;
  }
  if (type === "carousel") {
    const parseCarouselHelper = window.parseCarouselUrls || function(urls) { return String(urls||"").split(',').map(s=>s.trim()).filter(Boolean); };
    const images = parseCarouselHelper(block.url);
    inlineBlockPreview.innerHTML = `
      <h6>${escapeHtmlHelper(title)}</h6>
      ${images.length
        ? `<div class="custom-carousel-grid">${images.map((src, index) => `<img src="${escapeHtmlHelper(src)}" alt="${escapeHtmlHelper(`${title} ${index + 1}`)}" />`).join("")}</div>`
        : "<p>Adicione imagens para montar o carrossel.</p>"}
    `;
    return;
  }
  if (["youtube", "map", "embed", "drive", "calendar", "docs", "slides", "sheets", "forms", "charts"].includes(type)) {
    const embedUrl = window.resolveEmbedUrl ? window.resolveEmbedUrl(type, block.url) : block.url;
    inlineBlockPreview.innerHTML = `
      <h6>${escapeHtmlHelper(title)}</h6>
      ${embedUrl ? `<iframe class="custom-block-frame" src="${escapeHtmlHelper(embedUrl)}" loading="lazy"></iframe>` : "<p>Informe uma URL válida para incorporar.</p>"}
    `;
    return;
  }
  if (type === "button") {
    const label = block.label || "Clique aqui";
    inlineBlockPreview.innerHTML = `
      <h6>${escapeHtmlHelper(title)}</h6>
      <p>${escapeHtmlHelper(block.text || "Texto de apoio")}</p>
      <button class="small-btn" type="button" disabled>${escapeHtmlHelper(label)}</button>
    `;
    return;
  }
  if (type === "social") {
    inlineBlockPreview.innerHTML = `
      <h6>${escapeHtmlHelper(title)}</h6>
      <ul>
        <li>Instagram: ${escapeHtmlHelper(block.url || "-")}</li>
        <li>Facebook: ${escapeHtmlHelper(block.url2 || "-")}</li>
      </ul>
    `;
    return;
  }
  if (type === "columns2" || type === "columns3") {
    const colClass = type === "columns3" ? "three" : "two";
    const col3 = type === "columns3" ? `<article class="custom-block-col">${escapeHtmlHelper(block.text3 || "Coluna 3")}</article>` : "";
    inlineBlockPreview.innerHTML = `
      <h6>${escapeHtmlHelper(title)}</h6>
      <div class="custom-block-columns ${colClass}">
        <article class="custom-block-col">${escapeHtmlHelper(block.text || "Coluna 1")}</article>
        <article class="custom-block-col">${escapeHtmlHelper(block.text2 || "Coluna 2")}</article>
        ${col3}
      </div>
    `;
    return;
  }
  if (type === "toc") {
    inlineBlockPreview.innerHTML = `
      <h6>${escapeHtmlHelper(title)}</h6>
      <ul><li>Seção 1</li><li>Seção 2</li><li>Seção 3</li></ul>
    `;
    return;
  }

  inlineBlockPreview.innerHTML = `
    <h6>${escapeHtmlHelper(title)}</h6>
    <p>${escapeHtmlHelper(block.text || "Novo bloco de texto.")}</p>
  `;
}

function syncInlineBlockDraftFromForm() {
  const inlineBlockForm = document.getElementById("inline-block-form");
  if (!inlineBlockForm || !window.activeInlineBlockDraft) return;
  const formData = new FormData(inlineBlockForm);
  const draft = { ...window.activeInlineBlockDraft };
  const type = draft.type;
  const textFields = ["title", "text", "label", "url", "url2", "text2", "text3"];

  textFields.forEach((field) => {
    if (formData.has(field)) {
      draft[field] = String(formData.get(field) || "").trim().slice(0, 1500);
    }
  });

  if (type === "button" && formData.has("targetPage")) {
    const page = String(formData.get("targetPage") || "").trim();
    draft.targetPage = window.SITE_PAGE_KEYS.includes(page) ? page : "home";
  }

  if (type === "spacer" && formData.has("height")) {
    const value = Number(formData.get("height"));
    draft.height = Number.isFinite(value) ? Math.max(20, Math.min(160, Math.round(value))) : 36;
  }

  if (type === "carousel") {
    if (formData.has("carouselUrls")) {
      draft.url = String(formData.get("carouselUrls") || "").trim();
    }
    if (formData.has("transition")) {
      const t = String(formData.get("transition") || "slide").trim();
      draft.transition = ["slide", "seamless", "fade", "zoom", "effect", "film", "parallax"].includes(t) ? t : "slide";
    }
  }

  // Sync layout controls (width and align)
  if (formData.has("width")) {
    const w = String(formData.get("width") || "100").trim();
    draft.width = ["25", "33", "50", "66", "75", "100"].includes(w) ? w : "100";
  }
  if (formData.has("align")) {
    const a = String(formData.get("align") || "center").trim();
    draft.align = ["left", "center", "right"].includes(a) ? a : "center";
  }

  window.activeInlineBlockDraft = draft;
}

async function submitInlineBlockImageFile() {
  const inlineBlockFields = document.getElementById("inline-block-fields");
  if (!window.activeInlineBlockDraft || window.activeInlineBlockDraft.type !== "image" || !inlineBlockFields) return;
  const fileInput = inlineBlockFields.querySelector("#inline-block-image-file");
  const file = fileInput && fileInput.files && fileInput.files[0] ? fileInput.files[0] : null;

  if (!file) {
    setInlineBlockFeedback("Selecione um arquivo para enviar.", "error");
    return;
  }
  if (window.ALLOWED_MEDIA_UPLOAD_TYPES && !window.ALLOWED_MEDIA_UPLOAD_TYPES.has(String(file.type || "").toLowerCase())) {
    setInlineBlockFeedback("Tipo inválido. Use JPG, PNG, WEBP ou GIF.", "error");
    return;
  }
  if (window.MAX_MEDIA_UPLOAD_BYTES && file.size > window.MAX_MEDIA_UPLOAD_BYTES) {
    setInlineBlockFeedback("Arquivo excede o limite de 4MB.", "error");
    return;
  }

  try {
    const { dataUrl } = await window.prepareMediaUploadData(file, "");
    const payload = await window.apiRequest("/api/admin/site-content/uploads", {
      method: "POST",
      body: { dataUrl },
    });
    if (payload && payload.src) {
      window.activeInlineBlockDraft.url = window.normalizeMediaSrc ? window.normalizeMediaSrc(payload.src) : payload.src;
      const urlInput = inlineBlockFields.querySelector('[name="url"]');
      if (urlInput) urlInput.value = window.activeInlineBlockDraft.url;
      renderInlineBlockPreview();
      setInlineBlockFeedback("Imagem enviada e aplicada no rascunho do bloco.", "success");
    }
  } catch (error) {
    setInlineBlockFeedback(error.message, "error");
  }
}

function submitInlineBlockForm() {
  if (!window.activeInlineBlockContext || !window.activeInlineBlockDraft) return;
  syncInlineBlockDraftFromForm();
  const validation = validateInlineBlockDraft(window.activeInlineBlockDraft);
  if (!validation.ok) {
    setInlineBlockFeedback(validation.error, "error");
    return;
  }

  const { page, blockId } = window.activeInlineBlockContext;
  const blocks = window.siteContent.customBlocks && Array.isArray(window.siteContent.customBlocks[page])
    ? window.siteContent.customBlocks[page]
    : [];
  const index = blocks.findIndex((item) => String(item.id) === String(blockId));
  if (index < 0) {
    setInlineBlockFeedback("Bloco não encontrado para salvar.", "error");
    return;
  }

  blocks[index] = validation.block;
  if (window.renderPublicDynamicSections) window.renderPublicDynamicSections();
  if (window.updateInlineSortHandles) window.updateInlineSortHandles();
  if (window.closeInlineBlockEditor) window.closeInlineBlockEditor();
  if (window.setInlineStatus) window.setInlineStatus("Bloco atualizado.");
}

function validateInlineBlockDraft(rawDraft) {
  if (!rawDraft || !rawDraft.id || !rawDraft.type) {
    return { ok: false, error: "Bloco inválido para salvar." };
  }
  const block = structuredClone(rawDraft);
  const type = String(block.type || "").trim();
  if (!window.CUSTOM_BLOCK_TYPES || !window.CUSTOM_BLOCK_TYPES.has(type)) {
    return { ok: false, error: "Tipo de bloco não permitido." };
  }
  block.zone = window.normalizeCustomBlockZone ? window.normalizeCustomBlockZone(block.zone) : block.zone;

  ["title", "text", "label", "url", "url2", "text2", "text3"].forEach((field) => {
    if (block[field] === undefined) return;
    block[field] = String(block[field] || "").trim().slice(0, 1500);
  });

  if (type === "spacer") {
    const height = Number(block.height);
    block.height = Number.isFinite(height) ? Math.max(20, Math.min(160, Math.round(height))) : 36;
  }

  if (type === "image" && block.url && window.isValidMediaSrc && !window.isValidMediaSrc(block.url)) {
    return { ok: false, error: "URL/caminho da imagem inválido." };
  }

  if (type === "carousel") {
    const list = parseCarouselInput(block.url);
    if (list.length > 8) {
      return { ok: false, error: "Use no maximo 8 imagens no carrossel." };
    }
    if (window.isValidMediaSrc && list.some((item) => !window.isValidMediaSrc(item))) {
      return { ok: false, error: "Uma ou mais URLs/caminhos do carrossel sao invalidos." };
    }
    block.url = list.join(",");
  }

  if (type === "button") {
    block.label = block.label || "Clique aqui";
    block.targetPage = window.SITE_PAGE_KEYS && window.SITE_PAGE_KEYS.includes(String(block.targetPage || "").trim())
      ? String(block.targetPage || "").trim()
      : "home";
    if (block.url && !isHttpUrl(block.url)) {
      return { ok: false, error: "Link externo do botao deve iniciar com http:// ou https://." };
    }
  }

  if (["youtube", "map", "embed", "drive", "calendar", "docs", "slides", "sheets", "forms", "charts"].includes(type)) {
    if (block.url && !isHttpUrl(block.url)) {
      return { ok: false, error: "URL de incorporação inválida." };
    }
  }

  if (type === "social") {
    if (block.url && !isHttpUrl(block.url)) {
      return { ok: false, error: "Link do Instagram inválido." };
    }
    if (block.url2 && !isHttpUrl(block.url2)) {
      return { ok: false, error: "Link do Facebook inválido." };
    }
  }

  return { ok: true, block };
}

function parseCarouselInput(rawValue) {
  return String(rawValue || "")
    .split(/[\n,]/g)
    .map((item) => window.normalizeMediaSrc ? window.normalizeMediaSrc(item.trim()) : item.trim())
    .filter(Boolean);
}

function setInlineBlockFeedback(message, type = "info") {
  const inlineBlockFeedback = document.getElementById("inline-block-feedback");
  if (!inlineBlockFeedback) return;
  inlineBlockFeedback.textContent = String(message || "");
  inlineBlockFeedback.classList.remove("success", "error");
  if (type === "success" || type === "error") {
    inlineBlockFeedback.classList.add(type);
  }
}

function pageLabel(page) {
  if (page === "home") return "Inicio";
  if (page === "institution") return "Instituição";
  if (page === "education") return "Ensino";
  if (page === "login") return "Login";
  return page;
}

function inlineBlockTypeLabel(type) {
  const labels = {
    text: "Texto",
    image: "Imagem",
    button: "Botao",
    divider: "Divisor",
    spacer: "Espacador",
    placeholder: "Placeholder",
    youtube: "YouTube",
    map: "Mapa",
    embed: "Embed",
    drive: "Drive",
    carousel: "Carrossel",
    calendar: "Calendario",
    docs: "Docs",
    slides: "Slides",
    sheets: "Sheets",
    forms: "Forms",
    charts: "Charts",
    collapsible: "Grupo retratil",
    social: "Links sociais",
    columns2: "2 colunas",
    columns3: "3 colunas",
    toc: "Sumario",
  };
  return labels[type] || "Bloco";
}

function isHttpUrl(value) {
  return /^https?:\/\/[^\s]+$/i.test(String(value || "").trim());
}

window.insertCustomBlock = insertCustomBlock;
window.createDefaultCustomBlock = createDefaultCustomBlock;
window.handleCustomBlockAction = handleCustomBlockAction;
window.removeCustomBlock = removeCustomBlock;
window.configureCustomBlock = configureCustomBlock;
window.openInlineBlockEditor = openInlineBlockEditor;
window.renderInlineBlockFields = renderInlineBlockFields;
window._layoutControlHtml = _layoutControlHtml;
window.renderInlineBlockPreview = renderInlineBlockPreview;
window.syncInlineBlockDraftFromForm = syncInlineBlockDraftFromForm;
window.submitInlineBlockImageFile = submitInlineBlockImageFile;
window.submitInlineBlockForm = submitInlineBlockForm;
window.validateInlineBlockDraft = validateInlineBlockDraft;
window.parseCarouselInput = parseCarouselInput;
window.setInlineBlockFeedback = setInlineBlockFeedback;
window.pageLabel = pageLabel;
window.inlineBlockTypeLabel = inlineBlockTypeLabel;
window.isHttpUrl = isHttpUrl;
