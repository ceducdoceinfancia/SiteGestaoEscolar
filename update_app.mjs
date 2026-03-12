import fs from "fs";

// List of all functions that have been extracted to component files
const extractedFunctions = [
    // setup.js variables/functions
    "bootstrapPublicPages",
    "bootstrapAppPanes",
    "bootstrapButtons",
    
    // auth.js
    "apiRequest",
    "refreshBootstrap",
    "initializeSession",
    "onLogin",
    "onLogout",
    
    // navigation.js
    "showPublicSite",
    "enterApp",
    "clearSession",
    "setPublicPage",
    "setActiveTab",
    "renderCurrentTab",

    // content.js
    "loadPublicSiteContent",
    "sanitizePublicContent",
    "sanitizeMediaMap",
    "sanitizeTextMap",
    "sanitizeCustomBlocks",
    "sanitizeCustomBlock",
    "renderPublicDynamicSections",
    "renderSiteMedia",
    "renderSiteTexts",
    "getFirstZoneForPage",
    "normalizeCustomBlockZone",
    "parseCarouselUrls",
    "resolveEmbedUrl",
    "initScrollReveal",
    "refreshScrollReveal",
    "buildAdminHomeCardItems",
    "buildAdminFaqItems",
    "buildMediaFieldOptions",
    "buildAdminMediaItems",

    // carousel.js
    "handleCarouselTrigger",
    "getCarouselCollections",
    "advanceCarousel",
    "setCarouselIndex",
    "startHeroAutoRotate",
    "stopHeroAutoRotate",
    "restartHeroAutoRotate",

    // students.js
    "getVisibleStudents",
    "getStudentById",
    "renderOverview",
    "buildUpcomingInvoices",
    "buildLatestAnnouncements",
    "renderStudents",
    "renderDocuments",
    "renderFinance",
    "renderAnnouncements",
    "submitParentForm",
    "submitStudentForm",

    // mural.js
    "renderMural",
    "renderAdminAdminSection",
    "renderMuralAdminSection",
    "renderAdminMuralSection",
    "submitMuralForm",

    // messages.js
    "startChatPolling",
    "stopChatPolling",
    "fetchChatMessages",
    "renderChat",
    "renderChatContacts",
    "renderChatMessages",
    "sendChatMessage",

    // blocks.js
    "insertCustomBlock",
    "createDefaultCustomBlock",
    "handleCustomBlockAction",
    "removeCustomBlock",
    "configureCustomBlock",
    "openInlineBlockEditor",
    "closeInlineBlockEditor",
    "renderInlineBlockFields",
    "_layoutControlHtml",
    "renderInlineBlockPreview",
    "syncInlineBlockDraftFromForm",
    "submitInlineBlockImageFile",
    "submitInlineBlockForm",
    "validateInlineBlockDraft",
    "parseCarouselInput",
    "setInlineBlockFeedback",
    "pageLabel",
    "inlineBlockTypeLabel",
    "isHttpUrl",
    "applyThemePreset",
    "normalizeInlineText",

    // editor.js
    "canInlineEdit",
    "getInlineModeStatus",
    "setInlineEditMode",
    "registerInlineEditableElements",
    "handleInlineElementClick",
    "openRichTextModal",
    "closeRichTextModal",
    "openImageClickEditor",
    "closeImageClickEditor",
    "updateInlineEditorToolbar",
    "setInlineStatus",
    "saveInlineEdits",
    "collectInlineEdits",
    "updateAdminPreviewVisibility",
    "initDraggableToolbar",
    "refreshImageEditOverlays",
    "setActiveInlineInsertZone",
    "updateCustomSlotSelectionState",
    "updateInlineSortHandles",
    "ensureInlineDragHandle",
    "onInlineSortDragStart",
    "onInlineSortDragOver",
    "onInlineSortDrop",
    "onInlineSortDragEnd",
    "clearInlineSortHover",
    "clearInlineDragState",
    "initQuillEditor",

    // utils.js
    "setInterestFeedback",
    "onInterestSubmit",
    "setEducationStage",
    "updateUserHeader",
    "updateRoleUI",
    "renderAdmin",
    "readFileAsDataUrl",
    "submitInvoiceForm",
    "submitDocumentForm",
    "submitAnnouncementForm",
    "submitHomeCardForm",
    "submitFaqForm",
    "submitMediaForm",
    "setAppFeedback",
    "clearAppFeedback",
    "formatCurrency",
    "formatDate",
    "escapeHtml",
    "escapeCssUrl",
    "isValidMediaSrc",
    "normalizeMediaSrc",
    "fileToDataUrl",
    "prepareMediaUploadData",
    "optimizeImageBlob",
    "getMediaCropPreset",
    "loadImageFromFile",
    "canvasToBlob",
    "labelTarget"
];

let appJsContent = fs.readFileSync("public/js/app.js", "utf8");

// We iterate through the string and use a regex to match block definitions of the functions
for (const fn of extractedFunctions) {
    // Regex matches \nasync? function fnName(...) { ... }
    const regex = new RegExp(`(?<=\n|^)(?:async\\s+)?function\\s+${fn}\\s*\\([\\s\\S]*?\\n\\}`);
    
    // Custom match method because standard regex might fail on nested brackets 
    // We parse manually.
    
    let pattern = new RegExp(`(?<=\\n|^)(?:async\\s+)?function\\s+${fn}\\s*\\(`, 'g');
    let match;
    while((match = pattern.exec(appJsContent)) !== null) {
      const startIndex = match.index;
      let brackets = 0;
      let started = false;
      let endIndex = startIndex;
      
      for (let i = startIndex; i < appJsContent.length; i++) {
        if (appJsContent[i] === '{') {
          brackets++;
          started = true;
        } else if (appJsContent[i] === '}') {
          brackets--;
          if (started && brackets === 0) {
            endIndex = i;
            break;
          }
        }
      }
      
      if (endIndex > startIndex) {
        // Remove the function
        const lengthToRemove = (endIndex - startIndex) + 1;
        appJsContent = appJsContent.substring(0, startIndex) + appJsContent.substring(endIndex + 1);
        pattern.lastIndex = 0; // restart search since length changed
        console.log("Removed:", fn);
      }
    }
}

// Ensure the variables block is NOT clashing but keep the event listeners.
// The variables block is very long at the top up to "let isSubmitting = false;"
// And Event Listeners starts at "document.addEventListener("DOMContentLoaded", () => {"

appJsContent = appJsContent.replace(/^\s*\n/gm, '\n'); // remove empty lines
fs.writeFileSync("public/js/app.js", appJsContent);
console.log("Cleanup done.");
