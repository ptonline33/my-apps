const $ = (s) => document.querySelector(s);

let allApps = [];
let activeCategory = 'All';
let searchTerm = '';

function esc(s='') {
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function uniq(arr) { return [...new Set(arr)]; }

function getCategories(apps) {
  return ['All', ...uniq(apps.map(a => a.category).filter(Boolean))];
}

function matches(app) {
  const catOk = activeCategory === 'All' || app.category === activeCategory;
  const q = searchTerm.trim().toLowerCase();
  if (!q) return catOk;
  const hay = [app.name, app.description, app.category, app.stack, app.status, app.id].join(' ').toLowerCase();
  return catOk && hay.includes(q);
}

function primaryUrl(app) {
  return app.vercel || app.local || app.github || '';
}

function renderFilters() {
  const box = $('#filters');
  const cats = getCategories(allApps);
  box.innerHTML = '';
  for (const cat of cats) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'filter-btn' + (cat === activeCategory ? ' active' : '');
    btn.textContent = cat;
    btn.addEventListener('click', () => { activeCategory = cat; renderFilters(); render(); });
    box.appendChild(btn);
  }
}

function statusBadge(app) {
  if (app.local && !app.vercel && !app.github) return '<span class="badge local">local / Pi</span>';
  if (app.status === 'live') return '<span class="badge live">live</span>';
  if (app.status === 'in-progress') return '<span class="badge wip">in progress</span>';
  return `<span class="badge">${esc(app.status || 'app')}</span>`;
}

function render() {
  const grid = $('#app-grid');
  const items = allApps.filter(matches);
  $('#summary').textContent = `${items.length} app${items.length === 1 ? '' : 's'} shown · ${allApps.length} total`;

  grid.innerHTML = '';
  for (const app of items) {
    const open = primaryUrl(app);
    const card = document.createElement('article');
    card.className = 'app-card';
    card.innerHTML = `
      <div class="app-top">
        <div class="app-icon">${esc(app.icon || '📦')}</div>
        <div style="min-width:0">
          <h2 class="app-name">${esc(app.name)}</h2>
          <p class="app-cat">${esc(app.category || '')}</p>
        </div>
      </div>
      <p class="app-desc">${esc(app.description || '')}</p>
      <div class="meta-row">
        ${statusBadge(app)}
        ${app.stack ? `<span class="badge">${esc(app.stack)}</span>` : ''}
        ${app.vercel ? '<span class="badge">vercel</span>' : ''}
        ${app.github ? '<span class="badge">github</span>' : ''}
      </div>
      <div class="actions">
        <a class="btn btn-primary" href="${esc(open || '#')}" ${open ? 'target="_blank" rel="noopener noreferrer"' : 'aria-disabled="true"'}>${open ? 'Open' : 'No link'}</a>
        ${app.github ? `<a class="btn" href="${esc(app.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>` : ''}
        ${app.local ? `<a class="btn" href="${esc(app.local)}" target="_blank" rel="noopener noreferrer">Local</a>` : ''}
        ${app.vercel ? `<a class="btn" href="${esc(app.vercel)}" target="_blank" rel="noopener noreferrer">Vercel</a>` : ''}
      </div>
    `;
    grid.appendChild(card);
  }

  if (!items.length) {
    grid.innerHTML = '<div class="card"><p class="muted" style="margin:0">No apps match that filter.</p></div>';
  }
}

async function load() {
  const res = await fetch('./data/apps.json', { cache: 'no-cache' });
  const data = await res.json();
  allApps = data.apps || [];
  $('#footer-meta').textContent = `Updated ${data.updatedAt || '—'} · ${allApps.length} apps`;
  renderFilters();
  render();
}

function wire() {
  $('#search').addEventListener('input', (e) => { searchTerm = e.target.value; render(); });

  let deferred = null;
  const btn = $('#install-btn');
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferred = e; btn.hidden = false; });
  btn.addEventListener('click', async () => {
    if (!deferred) return;
    deferred.prompt();
    await deferred.userChoice;
    deferred = null;
    btn.hidden = true;
  });

  if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
}

document.addEventListener('DOMContentLoaded', async () => {
  wire();
  try { await load(); }
  catch (e) { $('#app-grid').innerHTML = '<div class="card"><p class="muted" style="margin:0">Could not load apps.json.</p></div>'; }
});
