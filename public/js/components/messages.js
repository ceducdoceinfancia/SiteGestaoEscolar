function startChatPolling() {
  if (window.chatState.pollsInterval) {
    clearInterval(window.chatState.pollsInterval);
  }
  fetchChatMessages(); // Initial fetch
  window.chatState.pollsInterval = setInterval(fetchChatMessages, 5000);
}

function stopChatPolling() {
  if (window.chatState.pollsInterval) {
    clearInterval(window.chatState.pollsInterval);
    window.chatState.pollsInterval = null;
  }
}

async function fetchChatMessages() {
  try {
    const data = await window.apiRequest("/api/messages");
    window.chatState.messages = data.messages || [];
    renderChatContacts();
    renderChatMessages();
  } catch (_error) {
    // silently fail polling
  }
}

function renderChat() {
  const pane = window.panes.chat;
  if (!pane) return;

  const isAdmin = window.currentUser.role === "admin";
  
  pane.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
      <h3 style="margin: 0;">Atendimento e Dúvidas</h3>
      <span class="badge ${isAdmin ? 'admin' : 'parent'}" style="font-size: 0.8em;">
        ${isAdmin ? 'Equipe' : 'Família'}
      </span>
    </div>

    <div class="chat-layout">
      ${isAdmin ? `
        <div class="chat-sidebar">
          <div class="chat-search">
            <input type="text" placeholder="Buscar família..." style="width: 100%; border-radius: 20px;" disabled>
          </div>
          <div class="chat-contacts" id="chat-contacts-list">
            <!-- Rendered via JS -->
          </div>
        </div>
      ` : ''}
      
      <div class="chat-main" style="${isAdmin ? '' : 'width: 100%; max-width: 800px; margin: 0 auto; border-radius: 12px;'}">
        <div class="chat-header">
          <div style="display: flex; align-items: center; gap: 12px;">
            <div class="chat-avatar" style="background: var(--primary); color: white;">
              ${isAdmin ? '👤' : '🏫'}
            </div>
            <div>
              <strong id="chat-header-title" style="display: block; font-size: 1.1em;">
                ${isAdmin ? 'Selecione uma família' : 'Secretaria / Coordenação'}
              </strong>
              <span style="font-size: 0.85em; color: var(--text-light);">
                ${isAdmin ? 'Histórico de mensagens' : 'Tempo de resposta: até 1 dia útil'}
              </span>
            </div>
          </div>
        </div>
        
        <div class="chat-messages" id="chat-messages-container">
          <!-- Messages will be rendered here -->
        </div>
        <div class="chat-input-area">
          <div class="chat-form">
            <textarea id="chat-message-input" class="chat-input" placeholder="Digite sua mensagem..." aria-label="Nova mensagem"></textarea>
            <button type="button" id="chat-send-btn" class="chat-send-btn" aria-label="Enviar mensagem">
              <span class="chat-send-icon">➤</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  fetchChatMessages();
}

function renderChatContacts() {
  if (window.currentUser.role !== "admin") return;
  const listContainer = document.getElementById("chat-contacts-list");
  if (!listContainer) return;

  // Get latest message for each parent for preview
  const parentPreviews = window.state.parents.map(parent => {
    const parentMessages = window.chatState.messages
      .filter(m => m.senderId === parent.id || m.parentId === parent.id)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    const lastMsg = parentMessages.length > 0 ? parentMessages[0] : null;
    const preview = lastMsg ? lastMsg.content : "Nenhuma mensagem";

    return {
      ...parent,
      preview,
      lastMsgDate: lastMsg ? new Date(lastMsg.createdAt) : new Date(0)
    };
  }).sort((a, b) => b.lastMsgDate - a.lastMsgDate); // Sort by most recent message

  if (parentPreviews.length === 0) {
    listContainer.innerHTML = '<div class="chat-empty-state" style="padding: 10px; font-size: 0.9em;">Nenhum pai/mãe cadastrado.</div>';
    return;
  }

  listContainer.innerHTML = parentPreviews.map(parent => `
    <div class="chat-contact-item ${parent.id === window.chatState.activeContactId ? 'active' : ''}" data-parent-id="${parent.id}">
      <div class="chat-contact-name">${exploreHtml(parent.name)}</div>
      <div class="chat-contact-preview">${exploreHtml(parent.preview)}</div>
    </div>
  `).join("");

  // Update header title
  const activeParent = window.state.parents.find(p => p.id === window.chatState.activeContactId);
  const headerTitle = document.getElementById("chat-header-title");
  if (headerTitle) {
    headerTitle.textContent = activeParent ? activeParent.name : 'Selecione uma família';
  }
}

function renderChatMessages() {
  const container = document.getElementById("chat-messages-container");
  if (!container) return;

  if (!window.chatState.activeContactId && window.currentUser.role === 'admin') {
    container.innerHTML = `
      <div class="chat-empty-state">
        <div class="chat-empty-icon">💬</div>
        <div>Selecione um contato na barra lateral para iniciar a conversa.</div>
      </div>
    `;
    return;
  }

  let relevantMessages = [];
  if (window.currentUser.role === "admin") {
    // Admin sees messages involving the selected parent
    relevantMessages = window.chatState.messages.filter(
      m => m.senderId === window.chatState.activeContactId || m.parentId === window.chatState.activeContactId
    );
  } else {
    // Parent sees their own messages
    relevantMessages = window.chatState.messages;
  }

  // Sort chronically
  relevantMessages.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));

  if (relevantMessages.length === 0) {
    container.innerHTML = `
      <div class="chat-empty-state">
        <div class="chat-empty-icon">👋</div>
        <div>Nenhuma mensagem nesta conversa ainda.<br>Envie uma mensagem para começar!</div>
      </div>
    `;
    return;
  }

  // Check if we need to auto-scroll to bottom (if user is currently at the bottom)
  const isAtBottom = container.scrollHeight - container.scrollTop <= container.clientHeight + 50;

  container.innerHTML = relevantMessages.map(msg => {
    const isSentByMe = msg.senderId === window.currentUser.id;
    const msgClass = isSentByMe ? "msg-sent" : "msg-received";
    const timeString = new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // For admin, if receiving a message, we know it's from the active contact.
    // However, the api stores the senderName, let's just use it or a generic name.
    const senderName = isSentByMe ? "Você" : msg.senderName;

    return `
      <div class="chat-message ${msgClass}">
        ${!isSentByMe ? `<div style="font-size: 0.75rem; font-weight: bold; margin-bottom: 3px;">${exploreHtml(senderName)}</div>` : ''}
        <div>${exploreHtml(msg.content).replace(/\\n/g, '<br>')}</div>
        <div class="msg-meta">${timeString}</div>
      </div>
    `;
  }).join("");

  // Auto-scroll to bottom
  if (isAtBottom) {
    container.scrollTop = container.scrollHeight;
  }
}

async function sendChatMessage() {
  const input = document.getElementById("chat-message-input");
  if (!input) return;

  const content = input.value.trim();
  if (!content) return;

  // If admin, ensure a contact is selected
  if (window.currentUser.role === "admin" && !window.chatState.activeContactId) {
    if (window.setAppFeedback) window.setAppFeedback("Selecione um contato para enviar a mensagem.", "error");
    return;
  }

  const payload = {
    content,
  };

  // If admin is replying, specify the parent ID
  if (window.currentUser.role === "admin") {
    payload.receiverId = window.chatState.activeContactId;
  }

  input.disabled = true;
  const sendBtn = document.getElementById("chat-send-btn");
  if (sendBtn) sendBtn.disabled = true;

  try {
    const response = await window.apiRequest("/api/messages", { method: "POST", body: payload });
    // Add locally to feel faster, or just re-fetch
    input.value = "";

    // Optimistic UI update (optional, but makes it snappier)
    window.chatState.messages.push(response.message);
    renderChatContacts();
    renderChatMessages();

    // Force scroll to bottom on new message send
    const container = document.getElementById("chat-messages-container");
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  } catch (error) {
    if (window.setAppFeedback) window.setAppFeedback(error.message, "error");
  } finally {
    input.disabled = false;
    if (sendBtn) sendBtn.disabled = false;
    input.focus();
  }
}

function exploreHtml(str) {
  return String(str || "").replace(/[&<>"']/g, function (m) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[m];
  });
}

window.startChatPolling = startChatPolling;
window.stopChatPolling = stopChatPolling;
window.fetchChatMessages = fetchChatMessages;
window.renderChat = renderChat;
window.renderChatContacts = renderChatContacts;
window.renderChatMessages = renderChatMessages;
window.sendChatMessage = sendChatMessage;
