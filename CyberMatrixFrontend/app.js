const API_URL = 'http://localhost:8080/api';

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

async function getJson(path) {
  const response = await fetch(`${API_URL}${path}`);
  if (!response.ok) throw new Error(`API xatosi: ${response.status}`);
  return response.json();
}

async function loadDashboard() {
  try {
    const [health, dashboard, modules, incidents] = await Promise.all([
      getJson('/health'), getJson('/dashboard'), getJson('/modules'), getJson('/incidents')
    ]);
    document.getElementById('connection-label').textContent = health.status === 'UP' ? 'API faol' : 'API holati noma’lum';
    document.getElementById('security-score').textContent = dashboard.securityScore;
    document.getElementById('module-count').textContent = dashboard.activeModules;
    document.getElementById('incident-count').textContent = dashboard.openIncidents;
    document.getElementById('training-progress').textContent = dashboard.trainingProgress;
    document.getElementById('progress-bar').style.width = `${dashboard.trainingProgress}%`;
    renderModules(modules);
    renderIncidents(incidents);
  } catch (error) {
    document.getElementById('connection-label').textContent = 'Backend bilan aloqa yo‘q';
    document.getElementById('module-list').innerHTML = '<p class="error-message">Ma’lumotlarni yuklab bo‘lmadi. Backendni ishga tushiring va qayta urinib ko‘ring.</p>';
    document.getElementById('incident-list').innerHTML = '<tr><td colspan="5" class="error-message">Backend API mavjud emas.</td></tr>';
    console.error(error);
  }
}

function renderModules(modules) {
  const icons = { IDENTITY: '◉', AWARENESS: '◇', HARDENING: '▣', RESPONSE: '↗' };
  document.getElementById('module-list').innerHTML = modules.map((module) => `
    <article class="module-item">
      <div class="module-icon">${icons[module.category] || '◈'}</div>
      <div class="module-info"><h3>${escapeHtml(module.title)}</h3><p>${escapeHtml(module.description)}</p><div class="module-meta"><span>${escapeHtml(module.level)}</span><span>·</span><span>${module.durationMinutes} daqiqa</span></div></div>
      <span class="module-arrow" aria-hidden="true">↗</span>
    </article>`).join('');
}

function renderIncidents(incidents) {
  document.getElementById('incident-list').innerHTML = incidents.map((incident) => `
    <tr><td class="event-id">${escapeHtml(incident.id)}</td><td>${escapeHtml(incident.title)}</td><td><span class="severity severity-${escapeHtml(incident.severity.toLowerCase())}">${escapeHtml(incident.severity)}</span></td><td><span class="incident-status">${escapeHtml(incident.status)}</span></td><td class="time-cell">${escapeHtml(incident.reportedAt)}</td></tr>`).join('');
}

async function runSimulation() {
  const button = document.getElementById('simulation-button');
  const result = document.getElementById('simulation-result');
  button.disabled = true;
  button.textContent = 'Tayyorlanmoqda...';
  result.innerHTML = '';
  try {
    const response = await fetch(`${API_URL}/simulation`, { method: 'POST' });
    if (!response.ok) throw new Error('Simulyatsiya so‘rovi bajarilmadi');
    const data = await response.json();
    result.innerHTML = `<div class="result-card"><strong>${escapeHtml(data.id)}</strong><p>${escapeHtml(data.message)}</p><ul>${data.recommendations.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul></div>`;
  } catch (error) {
    result.innerHTML = '<p class="error-message">Backendga ulanib bo‘lmadi. Avval backendni ishga tushiring.</p>';
    console.error(error);
  } finally {
    button.disabled = false;
    button.innerHTML = 'Simulyatsiyani ishga tushirish <span>→</span>';
  }
}

document.getElementById('simulation-button').addEventListener('click', runSimulation);
loadDashboard();
