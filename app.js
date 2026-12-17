/**
 * Home App Launcher - Springboard Logic
 */

function init() {
  renderApps();
  initClock();
}

function renderApps() {
  const container = document.getElementById("apps-grid");
  if (!container) return;

  container.innerHTML = APPS.map(app => `
    <a 
      href="${escapeHtml(app.url)}" 
      target="${escapeHtml(app.target || '_blank')}"
      class="app-item"
      title="${escapeHtml(app.name)}"
      rel="noopener noreferrer"
    >
      <div 
        class="app-icon bg-gradient-to-br ${app.gradient}"
        style="box-shadow: 0 10px 25px -4px ${app.shadow};"
      >
        ${app.image
          ? `<img src="${escapeHtml(app.image)}" alt="${escapeHtml(app.name)}" class="w-full h-full object-cover" />`
          : `<i data-lucide="${escapeHtml(app.icon)}" class="w-10 h-10 sm:w-12 sm:h-12 drop-shadow-md"></i>`
        }
      </div>
      <span class="app-label">${escapeHtml(app.name)}</span>
    </a>
  `).join("");

  if (window.lucide) {
    lucide.createIcons();
  }
}

function initClock() {
  const timeEl = document.getElementById("clock-time");
  const dateEl = document.getElementById("clock-date");

  function update() {
    const now = new Date();
    if (timeEl) {
      timeEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    if (dateEl) {
      dateEl.textContent = now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });
    }
  }

  update();
  setInterval(update, 1000);
}

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

document.addEventListener("DOMContentLoaded", init);
