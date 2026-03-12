function escapeMuralHtml(value) {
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

function safeMuralImageSrc(value) {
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
      <button type="button" class="small-btn ghost-btn" onclick="window.changeMuralCalendar(-1)">&#8249;</button>
      <h4 style="margin: 0;">${monthNames[month]} ${year}</h4>
      <button type="button" class="small-btn ghost-btn" onclick="window.changeMuralCalendar(1)">&#8250;</button>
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
    const isSelected = window.selectedMuralDate === currentStr;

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

    html += `<div class="${classNames}" style="aspect-ratio: 1; border-radius: 6px; display: flex; flex-direction: column; align-items: center; justify-content: center; cursor: pointer; position: relative; ${bgStyle} ${colorStyle} ${borderStyle} transition: all 0.2s ease;" onclick="window.selectMuralDate('${currentStr}')" title="${hasEvent ? escapeMuralHtml(dayEvents.map(e => e.title).join(", ")) : ''}">
      <span class="day-number" style="font-weight: 600; font-size: 0.9rem;">${d}</span>
      ${hasEvent ? `<span class="event-dot" style="width: 4px; height: 4px; border-radius: 50%; background: ${isSelected ? '#fff' : 'var(--primary)'}; position: absolute; bottom: 4px;"></span>` : ''}
    </div>`;
  }

  html += `</div>`;
  return html;
}

function changeMuralCalendar(delta) {
  window.muralCalendarDate.setMonth(window.muralCalendarDate.getMonth() + delta);
  if (window.renderMural) window.renderMural();
  if (window.renderPublicMural) window.renderPublicMural();
}

function selectMuralDate(dateStr) {
  if (window.selectedMuralDate === dateStr) {
    window.selectedMuralDate = null; // deselect
  } else {
    window.selectedMuralDate = dateStr;
  }
  if (window.renderMural) window.renderMural();
  if (window.renderPublicMural) window.renderPublicMural();
}

function renderPublicMural() {
  const container = document.getElementById("mural-public-grid");
  const calendarContainer = document.getElementById("mural-public-calendar");
  if (!container) return;
  const entries = window.state.mural || [];

  if (calendarContainer) {
    calendarContainer.innerHTML = `<div class="card" style="position: sticky; top: 100px;">
      <h3 style="margin-top: 0; margin-bottom: 20px;">Calendario Escolar</h3>
      ${generateCalendarHTML(window.muralCalendarDate, entries)}
      ${window.selectedMuralDate ? `<button class="small-btn ghost-btn" style="margin-top: 16px; width: 100%;" onclick="window.selectMuralDate('${window.selectedMuralDate}')">Limpar Filtro</button>` : ''}
    </div>`;
  }

  const filteredEntries = window.selectedMuralDate ? entries.filter(e => e.date === window.selectedMuralDate) : entries;

  container.innerHTML = filteredEntries.length
    ? filteredEntries.map(item => {
      const title = escapeMuralHtml(item.title);
      const description = escapeMuralHtml(item.description);
      const imageSrc = item.images && item.images.length ? safeMuralImageSrc(item.images[0]) : "";
      return `
        <article class="card" style="display: flex; flex-direction: column; overflow: hidden; padding: 0;">
          ${imageSrc ? `<img src="${escapeMuralHtml(imageSrc)}" alt="${title}" style="width: 100%; height: 200px; object-fit: cover;">` : ''}
          <div style="padding: 24px;">
            <h4 style="margin-top: 0;">${title}</h4>
            <p style="color: var(--text-light); font-size: 0.9rem; margin-bottom: 12px;">Data: ${escapeMuralHtml(formatDate(item.date))}</p>
            <p>${description}</p>
          </div>
        </article>
      `;
    }).join("")
    : '<article class="card"><p>Nenhum evento encontrado para este filtro.</p></article>';
}

function renderMural() {
  const pane = window.panes.mural;
  const entries = window.state.mural || [];

  const filteredEntries = window.selectedMuralDate ? entries.filter(e => e.date === window.selectedMuralDate) : entries;

  pane.innerHTML = `
    <h3>Mural da Escola</h3>
    <p class="notice">Acompanhe as fotos e atividades das nossas datas comemorativas e eventos especiais.</p>
    
    <div class="mural-layout">
      <aside class="mural-calendar-wrapper" id="mural-private-calendar">
        <div class="card" style="position: sticky; top: 20px;">
          <h3 style="margin-top: 0; margin-bottom: 20px;">Calendario Escolar</h3>
          ${generateCalendarHTML(window.muralCalendarDate, entries)}
          ${window.selectedMuralDate ? `<button class="small-btn ghost-btn" style="margin-top: 16px; width: 100%;" onclick="window.selectMuralDate('${window.selectedMuralDate}')">Limpar Filtro</button>` : ''}
        </div>
      </aside>
      <div class="cards-grid mural-grid">
        ${filteredEntries.length
      ? filteredEntries.map(item => {
            const title = escapeMuralHtml(item.title);
            const description = escapeMuralHtml(item.description);
            const imageSrc = item.images && item.images.length ? safeMuralImageSrc(item.images[0]) : "";
            return `
            <article class="card" style="display: flex; flex-direction: column; overflow: hidden; padding: 0;">
              ${imageSrc ? `<img src="${escapeMuralHtml(imageSrc)}" alt="${title}" style="width: 100%; height: 200px; object-fit: cover;">` : ''}
              <div style="padding: 24px;">
                <h4 style="margin-top: 0;">${title}</h4>
                <p style="color: var(--text-light); font-size: 0.9rem; margin-bottom: 12px;">Data: ${escapeMuralHtml(formatDate(item.date))}</p>
                <p>${description}</p>
                ${window.currentUser && window.currentUser.role === "admin" ? `
                  <div style="margin-top: 16px; display: flex; gap: 8px;">
                    <button class="small-btn ghost-btn" data-action="delete-mural" data-id="${escapeMuralHtml(item.id)}" style="color: var(--error);">Excluir</button>
                  </div>
                ` : ''}
              </div>
            </article>
          `;
          }).join("")
      : '<article class="card" style="grid-column: 1 / -1;"><p>Nenhum evento encontrado para este filtro.</p></article>'
    }
      </div>
    </div>
  `;
}

async function submitMuralForm(form) {
  const formData = new FormData(form);
  const imageField = String(formData.get("image") || "").trim();
  const fileField = formData.get("imageFile");
  let finalImageStr = imageField;

  try {
    if (fileField && fileField.size > 0) {
      if (typeof window.readFileAsDataUrl === "function") {
        finalImageStr = await window.readFileAsDataUrl(fileField);
      }
    }
  } catch (error) {
    if (window.setAppFeedback) window.setAppFeedback("Erro ao processar imagem: " + error.message, "error");
    return;
  }

  const payload = {
    title: String(formData.get("title") || "").trim(),
    date: String(formData.get("date") || "").trim(),
    description: String(formData.get("description") || "").trim(),
    images: finalImageStr ? [finalImageStr] : []
  };

  try {
    await window.apiRequest("/api/admin/mural", { method: "POST", body: payload });
    form.reset();
    if (window.refreshBootstrap) await window.refreshBootstrap();
    if (window.renderAdmin) window.renderAdmin();
    if (window.setAppFeedback) window.setAppFeedback("Evento adicionado ao Mural com sucesso.", "success");
  } catch (error) {
    if (window.setAppFeedback) window.setAppFeedback(error.message, "error");
  }
}

function formatDate(isoDate) {
  if (!isoDate) return "";
  const [year, month, day] = isoDate.split("-");
  return `${day}/${month}/${year}`;
}

window.generateCalendarHTML = generateCalendarHTML;
window.changeMuralCalendar = changeMuralCalendar;
window.selectMuralDate = selectMuralDate;
window.renderPublicMural = renderPublicMural;
window.renderMural = renderMural;
window.submitMuralForm = submitMuralForm;
window.formatDate = formatDate;
