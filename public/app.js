const $ = (s) => document.querySelector(s);

const PIN_KEY = 'my-apps-pins-v1';
const DEFAULT_ACCENT = '#7dd3fc';
const CATEGORY_COLORS = {
  'Home / Pi': '#38bdf8',
  'Reading / Spiritual': '#c084fc',
  'Tools': '#22d3ee',
  'Media': '#fb923c',
  'Media / Fun': '#f472b6',
  'Games': '#a3e635',
  'Learning': '#fbbf24',
  'Health': '#2dd4bf',
};

let allApps = [];
let activeCategory = 'All';
let pins = loadPins();

function esc(s = '') {
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function uniq(arr) { return [...new Set(arr)]; }

function accentFor(category) {
  return CATEGORY_COLORS[category] || DEFAULT_ACCENT;
}

function loadPins() {
  try {
    const raw = JSON.parse(localStorage.getItem(PIN_KEY) || '[]');
    return new Set(Array.isArray(raw) ? raw.filter(x => typeof x === 'string') : []);
  } catch {
    return new Set();
  }
}

function savePins() {
  try {
    localStorage.setItem(PIN_KEY, JSON.stringify([...pins]));
  } catch {
    /* localStorage can be unavailable in private mode; pins stay in memory. */
  }
}

function togglePin(id) {
  if (pins.has(id)) pins.delete(id);
  else pins.add(id);
  savePins();
  if (activeCategory === 'Pinned' && pins.size === 0) activeCategory = 'All';
  renderFilters();
  render();
}

function getCategories() {
  return uniq(allApps.map(a => a.category).filter(Boolean));
}

function filterNames() {
  const names = ['All'];
  if (pins.size) names.push('Pinned');
  names.push(...getCategories());
  return names;
}

function matches(app) {
  if (activeCategory === 'Pinned') return pins.has(app.id);
  return activeCategory === 'All' || app.category === activeCategory;
}

function primaryUrl(app) {
  return app.vercel || app.web || app.local || app.github || '';
}

function statusBadge(app) {
  if (app.local && !app.vercel && !app.github && !app.web) {
    return '<span class="badge local">local / Pi</span>';
  }
  if (app.status === 'live') return '<span class="badge live">live</span>';
  if (app.status === 'in-progress') return '<span class="badge wip">in progress</span>';
  return `<span class="badge">${esc(app.status || 'app')}</span>`;
}

function countFor(name) {
  if (name === 'All') return allApps.length;
  if (name === 'Pinned') return pins.size;
  return allApps.filter(a => a.category === name).length;
}

function renderFilters() {
  const box = $('#filters');
  box.innerHTML = '';
  const names = filterNames();
  if (!names.includes(activeCategory)) activeCategory = 'All';

  for (const name of names) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'filter-btn' + (name === activeCategory ? ' active' : '');
    const accent = name === 'Pinned' ? '#fde68a' : name === 'All' ? DEFAULT_ACCENT : accentFor(name);
    btn.style.setProperty('--accent', accent);
    btn.textContent = `${name === 'Pinned' ? '★ Pinned' : name} · ${countFor(name)}`;
    btn.addEventListener('click', () => {
      activeCategory = name;
      renderFilters();
      render();
    });
    box.appendChild(btn);
  }
}

function render() {
  const grid = $('#app-grid');
  const items = allApps
    .map((app, i) => ({ app, i }))
    .filter(({ app }) => matches(app))
    .sort((a, b) => {
      const pa = pins.has(a.app.id) ? 0 : 1;
      const pb = pins.has(b.app.id) ? 0 : 1;
      return pa - pb || a.i - b.i;
    })
    .map(({ app }) => app);

  const pinnedNote = pins.size ? ` · ${pins.size} pinned` : '';
  $('#summary').textContent = `${items.length} app${items.length === 1 ? '' : 's'} shown · ${allApps.length} total${pinnedNote}`;
  $('#hero-count').textContent = `${allApps.length} apps catalogued${pins.size ? ` · ${pins.size} pinned` : ''}`;
  grid.innerHTML = '';

  items.forEach((app, index) => {
    const open = primaryUrl(app);
    const isPinned = pins.has(app.id);
    const accent = accentFor(app.category);
    const card = document.createElement('article');
    card.className = 'app-card' + (isPinned ? ' pinned' : '');
    card.style.setProperty('--accent', accent);
    card.style.animationDelay = `${Math.min(index * 35, 420)}ms`;
    card.innerHTML = `
      <div class="app-top">
        <div class="app-icon" aria-hidden="true">${esc(app.icon || '📦')}</div>
        <div class="app-heading">
          <h2 class="app-name">${esc(app.name)}</h2>
          <p class="app-cat">${esc(app.category || '')}</p>
        </div>
        <button class="pin-btn${isPinned ? ' active' : ''}" type="button"
          data-pin="${esc(app.id)}" aria-pressed="${isPinned}"
          aria-label="${isPinned ? 'Unpin' : 'Pin'} ${esc(app.name)}"
          title="${isPinned ? 'Unpin from top' : 'Pin to top'}">${isPinned ? '★' : '☆'}</button>
      </div>
      <p class="app-desc">${esc(app.description || '')}</p>
      <div class="meta-row">
        ${statusBadge(app)}
        ${app.stack ? `<span class="badge">${esc(app.stack)}</span>` : ''}
        ${app.vercel ? '<span class="badge">vercel</span>' : ''}
        ${app.web ? '<span class="badge web">web</span>' : ''}
        ${app.github ? '<span class="badge">github</span>' : ''}
      </div>
      <div class="actions">
        <a class="btn btn-primary" href="${esc(open || '#')}" ${open ? 'target="_blank" rel="noopener noreferrer"' : 'aria-disabled="true"'}>${open ? 'Open app' : 'No link'}</a>
        ${app.github ? `<a class="btn" href="${esc(app.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>` : ''}
        ${app.local ? `<a class="btn" href="${esc(app.local)}" target="_blank" rel="noopener noreferrer">Local</a>` : ''}
        ${app.vercel ? `<a class="btn" href="${esc(app.vercel)}" target="_blank" rel="noopener noreferrer">Vercel</a>` : ''}
      </div>
    `;
    grid.appendChild(card);
  });

  if (!items.length) {
    grid.innerHTML = '<div class="card empty-state"><p style="margin:0">No apps match that filter.</p></div>';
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
  $('#app-grid').addEventListener('click', (event) => {
    const button = event.target.closest('.pin-btn');
    if (!button) return;
    togglePin(button.dataset.pin);
  });

  let deferred = null;
  const btn = $('#install-btn');
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferred = event;
    btn.hidden = false;
  });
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
  try {
    await load();
  } catch {
    $('#app-grid').innerHTML = '<div class="card empty-state"><p style="margin:0">Could not load apps.json.</p></div>';
  }
});
