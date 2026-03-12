function toggleInlineEditMode() {
  window.setInlineEditMode(!window.inlineEditMode);
}

function setInlineEditMode(enabled) {
  if (!canInlineEdit()) return;
  window.registerInlineEditableElements();
  window.inlineEditMode = Boolean(enabled);
  document.body.classList.toggle("inline-edit-mode", window.inlineEditMode);

  window.inlineEditableElements.forEach((element) => {
    if (window.inlineEditMode) {
      element.addEventListener("click", handleInlineElementClick);
      element.style.cursor = "pointer";
    } else {
      element.removeEventListener("click", handleInlineElementClick);
      element.style.cursor = "";
    }
  });

  // Add/remove image click overlays for ALL images in the site view
  const siteView = document.getElementById("site-view");
  if (siteView) {
    if (window.inlineEditMode) {
      siteView.querySelectorAll("img:not(.inline-media-preview):not(#image-click-preview)").forEach((img) => {
        if (img.closest(".inline-media-editor, .inline-builder-panel, .inline-block-editor, #rich-text-editor-modal, #image-click-editor")) return;
        if (img.dataset.imgOverlayBound) return;

        // Wrap image for overlay styling
        const wrapper = document.createElement("div");
        wrapper.className = "inline-img-wrapper";
        img.parentNode.insertBefore(wrapper, img);
        wrapper.appendChild(img);

        const overlay = document.createElement("div");
        overlay.className = "inline-img-overlay";
        overlay.innerHTML = "<span>📷</span> Alterar Imagem";
        wrapper.appendChild(overlay);

        img.dataset.imgOverlayBound = "true";
        wrapper.style.cursor = "pointer";
        wrapper.addEventListener("click", _handleImageEditClick);
      });
    } else {
      siteView.querySelectorAll(".inline-img-wrapper").forEach((wrapper) => {
        const img = wrapper.querySelector("img[data-img-overlay-bound]");
        if (img) {
          delete img.dataset.imgOverlayBound;
          wrapper.parentNode.insertBefore(img, wrapper); // Unwrap
        }
        wrapper.remove();
      });
    }
  }

  if (window.inlineEditMode) {
    if (window.stopHeroAutoRotate) window.stopHeroAutoRotate();
  } else if (window.currentPublicPage === "home") {
    if (window.startHeroAutoRotate) window.startHeroAutoRotate();
  }

  if (window.updateInlineSortHandles) window.updateInlineSortHandles();
  if (!window.inlineEditMode) {
    closeInlineBlockEditor();
    closeInlineMediaEditor();
    closeImageClickEditor();
    if (window.clearInlineDragState) window.clearInlineDragState();
  }
  if (window.updateCustomSlotSelectionState) window.updateCustomSlotSelectionState();
  updateInlineEditorToolbar();
  updateInlineBuilderPanel();
}

function handleInlineElementClick(e) {
  if (!window.inlineEditMode) return;
  e.preventDefault();
  e.stopPropagation();
  openRichTextModal(e.currentTarget);
}

function _handleImageEditClick(e) {
  if (!window.inlineEditMode) return;
  e.preventDefault();
  e.stopPropagation();
  // Since the event is on the wrapper, we need to find the image inside it
  const imgTarget = e.currentTarget.tagName === 'IMG' ? e.currentTarget : e.currentTarget.querySelector('img');
  if (imgTarget) openImageClickEditor(imgTarget);
}

// Called whenever the page changes while inline edit mode is active,
// so that newly-rendered images also get the click handler
function refreshImageEditOverlays() {
  const siteView = document.getElementById("site-view");
  if (!window.inlineEditMode || !siteView) return;
  siteView.querySelectorAll("img:not(.inline-media-preview):not(#image-click-preview)").forEach((img) => {
    if (img.closest(".inline-media-editor, .inline-builder-panel, .inline-block-editor, #rich-text-editor-modal, #image-click-editor, .inline-img-wrapper")) return;
    if (img.dataset.imgOverlayBound) return;

    const wrapper = document.createElement("div");
    wrapper.className = "inline-img-wrapper";
    img.parentNode.insertBefore(wrapper, img);
    wrapper.appendChild(img);

    const overlay = document.createElement("div");
    overlay.className = "inline-img-overlay";
    overlay.innerHTML = "<span>📷</span> Alterar Imagem";
    wrapper.appendChild(overlay);

    img.dataset.imgOverlayBound = "true";
    wrapper.style.cursor = "pointer";
    wrapper.addEventListener("click", _handleImageEditClick);
  });
}

function canInlineEdit() {
  return window.currentUser?.role === "admin";
}

function updateInlineEditorToolbar() {
  const inlineEditorToolbar = document.getElementById("inline-editor-toolbar");
  const siteView = document.getElementById("site-view");
  const inlineEditorStatus = document.getElementById("inline-editor-status");
  if (!inlineEditorToolbar || !inlineEditorStatus || !siteView) return;
  const toggleButton = inlineEditorToolbar.querySelector('[data-inline-editor-action="toggle"]');
  const mediaButton = inlineEditorToolbar.querySelector('[data-inline-editor-action="media"]');
  const saveButton = inlineEditorToolbar.querySelector('[data-inline-editor-action="save"]');
  const cancelButton = inlineEditorToolbar.querySelector('[data-inline-editor-action="cancel"]');
  const toggleLabel = toggleButton ? toggleButton.querySelector('[data-inline-action-label="toggle"]') : null;
  const toggleIcon = toggleButton ? toggleButton.querySelector('[data-inline-action-icon="toggle"]') : null;

  const visible = canInlineEdit() && !siteView.classList.contains("hidden");
  inlineEditorToolbar.classList.toggle("hidden", !visible);
  inlineEditorToolbar.classList.toggle("editing", window.inlineEditMode);

  if (!visible) {
    setInlineStatus("");
    if (toggleButton) toggleButton.disabled = true;
    if (mediaButton) mediaButton.disabled = true;
    if (saveButton) saveButton.disabled = true;
    if (cancelButton) cancelButton.disabled = true;
    return;
  }

  if (toggleButton) {
    const toggleText = window.inlineEditMode ? "Desativar edição" : "Ativar edição";
    toggleButton.disabled = false;
    toggleButton.title = toggleText;
    toggleButton.setAttribute("aria-label", toggleText);
    if (toggleLabel) toggleLabel.textContent = toggleText;
    if (toggleIcon) toggleIcon.innerHTML = window.inlineEditMode ? "&#128274;" : "&#9998;";
  }
  if (mediaButton) mediaButton.disabled = !window.inlineEditMode;
  if (saveButton) saveButton.disabled = !window.inlineEditMode;
  if (cancelButton) cancelButton.disabled = !window.inlineEditMode;

  setInlineStatus(window.inlineEditMode ? "Edição ativada" : "Desativado");
  updateInlineBuilderPanel();
}

var inlineStatusTimer = null;
function setInlineStatus(message) {
  const inlineEditorStatus = document.getElementById("inline-editor-status");
  if (!inlineEditorStatus) return;
  const text = String(message || "").replace(/\s+/g, " ").trim();
  if (!text) {
    inlineEditorStatus.classList.remove("show");
    return;
  }
  inlineEditorStatus.textContent = text;
  inlineEditorStatus.title = text;
  inlineEditorStatus.classList.add("show");

  if (inlineStatusTimer) clearTimeout(inlineStatusTimer);
  inlineStatusTimer = setTimeout(() => {
    inlineEditorStatus.classList.remove("show");
  }, 2500);
}

async function saveInlineEdits() {
  console.log("saveInlineEdits called");
  if (!window.inlineEditMode || !canInlineEdit()) {
    console.log("saveInlineEdits aborted: inlineEditMode=", window.inlineEditMode, "canInlineEdit=", canInlineEdit());
    return;
  }

  // Temporarily disable to unwrap native images with overlays
  window.setInlineEditMode(false);

  const texts = {};
  for (const element of window.inlineEditableElements) {
    const key = String(element.dataset.editKey || "").toLowerCase();
    if (!key) continue;
    // Utilize innerHTML to retain the Rich Text markup generated by Quill
    const value = element.innerHTML.trim() || window.inlineEditableDefaults[key] || "";
    if (!value) continue;
    texts[key] = value;
  }
  const snapshot = window.collectInlineStructuredContent();
  console.log("saveInlineEdits doing API call...", snapshot.homeCards.length);

  // Re-enable inline edit mode
  window.setInlineEditMode(true);

  try {
    await window.apiRequest("/api/admin/site-content/snapshot", {
      method: "POST",
      body: {
        texts,
        homeCards: snapshot.homeCards,
        faqs: snapshot.faqs,
        customBlocks: snapshot.customBlocks,
      },
    });
    await window.loadPublicSiteContent();
    window.setInlineEditMode(false);
    setInlineStatus("Salvo");
  } catch (error) {
    setInlineStatus(error.message);
  }
}

function cancelInlineEdits() {
  if (!window.inlineEditMode || !canInlineEdit()) return;
  window.setInlineEditMode(false);
  if (window.renderPublicDynamicSections) window.renderPublicDynamicSections();
  setInlineStatus("Cancelado");
}

function updateInlineBuilderPanel() {
  const inlineBuilderPanel = document.getElementById("inline-builder-panel");
  const siteView = document.getElementById("site-view");
  if (!inlineBuilderPanel || !siteView) return;
  // O painel lateral agora contém o menu de edição, o painel inteiro aparece se o admin estiver logado e vendo o site.
  const visible = canInlineEdit() && !siteView.classList.contains("hidden");
  inlineBuilderPanel.classList.toggle("hidden", !visible);
  document.body.classList.toggle("builder-visible", visible);

  // Ocultamos apenas as abas de edição (conteúdo/páginas) se a edição estiver inativa
  const tabsActive = window.inlineEditMode;
  const tabsContainer = inlineBuilderPanel.querySelector('.inline-builder-tabs');
  const panes = inlineBuilderPanel.querySelectorAll('.inline-builder-content');

  if (tabsContainer) tabsContainer.classList.toggle("hidden", !tabsActive);
  panes.forEach(pane => pane.classList.toggle("hidden", !tabsActive));

  if (visible && tabsActive) {
    if (window.setInlineBuilderTab) window.setInlineBuilderTab(window.activeInlineBuilderTab || "insert");
  } else if (visible && !tabsActive) {
    // Esconder conteúdo ativo se modo de edição desativado
    panes.forEach(pane => pane.classList.add("hidden"));
  }
}

function openImageClickEditor(imgElement) {
  const imageClickEditor = document.getElementById("image-click-editor");
  const imageClickPreview = document.getElementById("image-click-preview");
  const imageClickUrlInput = document.getElementById("image-click-url");
  const imageClickFileInput = document.getElementById("image-click-file");
  if (!canInlineEdit() || !imageClickEditor) return;

  window.currentImageClickTarget = imgElement;
  if (imageClickPreview) imageClickPreview.src = imgElement.src;
  if (imageClickUrlInput) imageClickUrlInput.value = imgElement.src;
  if (imageClickFileInput) imageClickFileInput.value = "";
  setImageClickFeedback("Configure a imagem abaixo.", "info");

  imageClickEditor.classList.remove("hidden");
}

function closeImageClickEditor() {
  const imageClickEditor = document.getElementById("image-click-editor");
  if (imageClickEditor) imageClickEditor.classList.add("hidden");
  window.currentImageClickTarget = null;
}

function setImageClickFeedback(msg, type) {
  const imageClickFeedback = document.getElementById("image-click-feedback");
  if (!imageClickFeedback) return;
  imageClickFeedback.textContent = String(msg || "");
  imageClickFeedback.style.color = type === "error" ? "var(--error)" : type === "success" ? "var(--accent)" : "";
}

function closeInlineBlockEditor() {
  const inlineBlockEditor = document.getElementById("inline-block-editor");
  const inlineBlockFields = document.getElementById("inline-block-fields");
  const inlineBlockPreview = document.getElementById("inline-block-preview");
  if (!inlineBlockEditor) return;
  inlineBlockEditor.classList.add("hidden");
  window.activeInlineBlockContext = null;
  window.activeInlineBlockDraft = null;
  if (inlineBlockFields) inlineBlockFields.innerHTML = "";
  if (inlineBlockPreview) inlineBlockPreview.innerHTML = "";
  if (window.setInlineBlockFeedback) window.setInlineBlockFeedback("");
}

function closeInlineMediaEditor() {
  const inlineMediaEditor = document.getElementById("inline-media-editor");
  if (inlineMediaEditor) inlineMediaEditor.classList.add("hidden");
}

function initQuillEditor() {
  if (typeof Quill === "undefined") return;
  if (window.quillEditorInstance) return; // already initialized

  window.quillEditorInstance = new Quill('#quill-editor', {
    theme: 'snow',
    modules: {
      toolbar: {
        container: [
          [{ header: [2, 3, 4, 5, 6, false] }],
          ["bold", "italic", "underline", "strike"],
          [{ align: [] }],
          [{ list: "ordered" }, { list: "bullet" }],
          ["link", "clean"],
        ],
      }
    }
  });

  // Move the Quill toolbar into the floating toolbar bar
  const quillGeneratedToolbar = document.querySelector('.ql-toolbar');
  const floatingToolbar = document.getElementById('floating-text-toolbar');
  if (quillGeneratedToolbar && floatingToolbar) {
    floatingToolbar.appendChild(quillGeneratedToolbar);
  }

  const closeRichTextBtn = document.getElementById("close-rich-text-btn");
  const applyRichTextBtn = document.getElementById("apply-rich-text-btn");
  if (closeRichTextBtn) closeRichTextBtn.addEventListener("click", closeRichTextModal);
  if (applyRichTextBtn) applyRichTextBtn.addEventListener("click", applyRichTextChanges);
}

function openRichTextModal(targetElement) {
  if (!window.quillEditorInstance) return;

  const floatingEditor = document.getElementById('floating-text-editor');
  if (!floatingEditor) return;

  window.currentRichTextTarget = targetElement;

  // Load the element's content into Quill
  const existingHtml = targetElement.innerHTML || '';
  window.quillEditorInstance.clipboard.dangerouslyPasteHTML(0, existingHtml);

  // Position the floating editor near the element
  floatingEditor.classList.remove('hidden');
  _positionFloatingEditor(targetElement);
}

function _positionFloatingEditor(targetElement) {
  const floatingEditor = document.getElementById('floating-text-editor');
  if (!floatingEditor || !targetElement) return;

  const rect = targetElement.getBoundingClientRect();
  const editorRect = floatingEditor.getBoundingClientRect();

  // Try to place it above the element
  let top = rect.top - editorRect.height - 10;
  let left = rect.left;

  // Make sure it doesn't go off screen at the top
  if (top < 0) {
    top = rect.bottom + 10; // place below
  }

  // Make sure it doesn't go off screen at the left/right
  if (left + editorRect.width > window.innerWidth) {
    left = window.innerWidth - editorRect.width - 20;
  }
  if (left < 0) left = 10;

  // Ensure scroll offset is accounted for
  top += window.scrollY;
  left += window.scrollX;

  floatingEditor.style.top = top + 'px';
  floatingEditor.style.left = left + 'px';
}

function closeRichTextModal() {
  const floatingEditor = document.getElementById('floating-text-editor');
  if (floatingEditor) floatingEditor.classList.add('hidden');
  window.currentRichTextTarget = null;
}

function applyRichTextChanges() {
  if (!window.currentRichTextTarget || !window.quillEditorInstance) return;
  const htmlContent = window.quillEditorInstance.root.innerHTML;
  window.currentRichTextTarget.innerHTML = htmlContent;
  closeRichTextModal();
}

// Exports
window.toggleInlineEditMode = toggleInlineEditMode;
window.setInlineEditMode = setInlineEditMode;
window.handleInlineElementClick = handleInlineElementClick;
window._handleImageEditClick = _handleImageEditClick;
window.refreshImageEditOverlays = refreshImageEditOverlays;
window.canInlineEdit = canInlineEdit;
window.updateInlineEditorToolbar = updateInlineEditorToolbar;
window.setInlineStatus = setInlineStatus;
window.saveInlineEdits = saveInlineEdits;
window.cancelInlineEdits = cancelInlineEdits;
window.updateInlineBuilderPanel = updateInlineBuilderPanel;
window.openImageClickEditor = openImageClickEditor;
window.closeImageClickEditor = closeImageClickEditor;
window.setImageClickFeedback = setImageClickFeedback;
window.closeInlineBlockEditor = closeInlineBlockEditor;
window.closeInlineMediaEditor = closeInlineMediaEditor;
window.initQuillEditor = initQuillEditor;
window.openRichTextModal = openRichTextModal;
window._positionFloatingEditor = _positionFloatingEditor;
window.closeRichTextModal = closeRichTextModal;
window.applyRichTextChanges = applyRichTextChanges;

window.activeInlineInsertZone = "slot-end";
window.inlineDragSource = null;

function setActiveInlineInsertZone(page, zone) {
  window.activeInlineInsertZone = window.normalizeCustomBlockZone ? window.normalizeCustomBlockZone(zone) : zone;
  if (window.updateCustomSlotSelectionState) window.updateCustomSlotSelectionState();
}

function updateCustomSlotSelectionState() {
  const slots = document.querySelectorAll("[data-custom-zone]");
  slots.forEach(slot => {
    slot.classList.toggle("active-insert-zone", slot.dataset.customZone === window.activeInlineInsertZone);
  });
}

function updateInlineSortHandles() {
  const blocks = document.querySelectorAll("[data-custom-block-id]");
  blocks.forEach(block => {
    if (window.inlineEditMode) {
      block.setAttribute("draggable", "true");
      ensureInlineDragHandle(block);
      block.addEventListener("dragstart", onInlineSortDragStart);
      block.addEventListener("dragover", onInlineSortDragOver);
      block.addEventListener("drop", onInlineSortDrop);
      block.addEventListener("dragend", onInlineSortDragEnd);
      block.addEventListener("dragleave", clearInlineSortHover);
    } else {
      block.removeAttribute("draggable");
      const handle = block.querySelector(".inline-drag-handle");
      if (handle) handle.remove();
      block.removeEventListener("dragstart", onInlineSortDragStart);
      block.removeEventListener("dragover", onInlineSortDragOver);
      block.removeEventListener("drop", onInlineSortDrop);
      block.removeEventListener("dragend", onInlineSortDragEnd);
      block.removeEventListener("dragleave", clearInlineSortHover);
    }
  });
}

function ensureInlineDragHandle(block) {
  if (!block.querySelector(".inline-drag-handle")) {
    const handle = document.createElement("div");
    handle.className = "inline-drag-handle";
    handle.innerHTML = "⠿";
    block.appendChild(handle);
  }
}

function onInlineSortDragStart(e) {
  if (!window.inlineEditMode) return;
  window.inlineDragSource = e.currentTarget;
  e.dataTransfer.effectAllowed = "move";
  e.currentTarget.classList.add("dragging");
}

function onInlineSortDragOver(e) {
  if (!window.inlineEditMode || !window.inlineDragSource) return;
  e.preventDefault();
  e.dataTransfer.dropEffect = "move";
  const target = e.currentTarget;
  if (target !== window.inlineDragSource) {
    target.classList.add("drag-hover");
  }
}

function clearInlineSortHover(e) {
  e.currentTarget.classList.remove("drag-hover");
}

function onInlineSortDrop(e) {
  if (!window.inlineEditMode || !window.inlineDragSource) return;
  e.preventDefault();
  const target = e.currentTarget;
  target.classList.remove("drag-hover");
  
  if (target !== window.inlineDragSource) {
    const parent = target.parentNode;
    if (!parent) return;
    const items = Array.from(parent.children);
    const sourceIndex = items.indexOf(window.inlineDragSource);
    const targetIndex = items.indexOf(target);
    
    if (sourceIndex < targetIndex) {
      parent.insertBefore(window.inlineDragSource, target.nextSibling);
    } else {
      parent.insertBefore(window.inlineDragSource, target);
    }
    
    if (window.saveInlineEdits) {
      setTimeout(() => window.saveInlineEdits(), 50);
    }
  }
}

function onInlineSortDragEnd(e) {
  e.currentTarget.classList.remove("dragging");
  clearInlineDragState();
}

function clearInlineDragState() {
  window.inlineDragSource = null;
  document.querySelectorAll(".drag-hover").forEach(el => el.classList.remove("drag-hover"));
  document.querySelectorAll(".dragging").forEach(el => el.classList.remove("dragging"));
}

window.setActiveInlineInsertZone = setActiveInlineInsertZone;
window.updateCustomSlotSelectionState = updateCustomSlotSelectionState;
window.updateInlineSortHandles = updateInlineSortHandles;
window.ensureInlineDragHandle = ensureInlineDragHandle;
window.onInlineSortDragStart = onInlineSortDragStart;
window.onInlineSortDragOver = onInlineSortDragOver;
window.onInlineSortDrop = onInlineSortDrop;
window.onInlineSortDragEnd = onInlineSortDragEnd;
window.clearInlineSortHover = clearInlineSortHover;
window.clearInlineDragState = clearInlineDragState;

function registerInlineEditableElements() {
  window.inlineEditableElements = Array.from(document.querySelectorAll("[data-edit-key]"));
  if (!window.inlineEditableDefaults) {
    window.inlineEditableDefaults = {};
  }
  window.inlineEditableElements.forEach(el => {
    const key = el.dataset.editKey;
    if (key && !window.inlineEditableDefaults[key]) {
      window.inlineEditableDefaults[key] = el.innerHTML;
    }
  });
}

function collectInlineEdits() {
  const texts = {};
  if (window.inlineEditableElements) {
    window.inlineEditableElements.forEach(el => {
      const key = el.dataset.editKey;
      if (key) {
        texts[key] = el.innerHTML;
      }
    });
  }
  return texts;
}

function getInlineModeStatus() {
  return window.inlineEditMode || false;
}

function updateAdminPreviewVisibility() {
  // No-op or basic visibility toggles if needed
}

window.registerInlineEditableElements = registerInlineEditableElements;
window.collectInlineEdits = collectInlineEdits;
window.getInlineModeStatus = getInlineModeStatus;
window.updateAdminPreviewVisibility = updateAdminPreviewVisibility;

function initDraggableToolbar() {
  const toolbar = document.getElementById("inline-editor-toolbar");
  const handle = document.getElementById("inline-editor-drag-handle");
  if (!toolbar || !handle) return;

  let isDragging = false;
  let startX, startY, initialTop, initialLeft;

  handle.addEventListener("mousedown", (e) => {
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
    const rect = toolbar.getBoundingClientRect();
    initialTop = rect.top;
    initialLeft = rect.left;
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
  });

  function onMouseMove(e) {
    if (!isDragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    toolbar.style.top = `${initialTop + dy}px`;
    toolbar.style.left = `${initialLeft + dx}px`;
    toolbar.style.bottom = "auto";
    toolbar.style.right = "auto";
    toolbar.style.transform = "none";
  }

  function onMouseUp() {
    isDragging = false;
    document.removeEventListener("mousemove", onMouseMove);
    document.removeEventListener("mouseup", onMouseUp);
  }
}

window.initDraggableToolbar = initDraggableToolbar;
