// Hallownest Tracker – Core App Logic (v1.2 – Segregated Categories, Exact Item % Marks, PNG Icons & Mobile Drawer)
// Progress & layout preferences are stored in localStorage

const STORAGE_KEY = 'hallownest-tracker';

let state = {
  currentProfile: 'default',
  displayMode: 'list', // 'list' | 'grid' | 'compact'
  profiles: {
    default: { name: 'You', checked: {} }
  }
};

const views = document.querySelectorAll('.view');
const navItems = document.querySelectorAll('.nav-item');
const overallPercentEl = document.getElementById('overall-percent');
const overallFillEl = document.getElementById('overall-fill');
const profileSelect = document.getElementById('profile-select');
const saveStatusEl = document.getElementById('save-status');
const bossesListEl = document.getElementById('bosses-list');
const charmsListEl = document.getElementById('charms-list');
const collectiblesListEl = document.getElementById('collectibles-list');
const abilitiesListEl = document.getElementById('abilities-list');
const dreamsTrialsListEl = document.getElementById('dreams-trials-list');

// ----- Mobile Extendable Sidebar Drawer -----
const menuToggleBtn = document.getElementById('menu-toggle');
const sidebarEl = document.getElementById('sidebar');
const sidebarBackdrop = document.getElementById('sidebar-backdrop');

function setSidebarOpen(isOpen) {
  if (!sidebarEl || !sidebarBackdrop || !menuToggleBtn) return;
  sidebarEl.classList.toggle('open', isOpen);
  sidebarBackdrop.classList.toggle('open', isOpen);
  menuToggleBtn.setAttribute('aria-expanded', String(isOpen));
  menuToggleBtn.textContent = isOpen ? '✕' : '☰';
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

menuToggleBtn?.addEventListener('click', () => {
  const isOpen = sidebarEl?.classList.contains('open');
  setSidebarOpen(!isOpen);
});

sidebarBackdrop?.addEventListener('click', () => setSidebarOpen(false));

window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    setSidebarOpen(false);
  }
});

navItems.forEach(btn => {
  btn.addEventListener('click', () => setActiveView(btn.dataset.view));
});

// ----- Interactive Map Source Switcher -----
const mapFrame = document.getElementById('hallownest-map-frame');
const mapExternalLink = document.getElementById('map-external-link');
const mapSourceBtns = document.querySelectorAll('[data-map-src]');

mapSourceBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const url = btn.dataset.mapSrc;
    mapSourceBtns.forEach(b => b.classList.toggle('active', b === btn));
    if (mapFrame && mapFrame.src !== url) mapFrame.src = url;
    if (mapExternalLink) mapExternalLink.href = url;
  });
});

function setActiveView(viewId) {
  navItems.forEach(b => b.classList.toggle('active', b.dataset.view === viewId));
  views.forEach(v => {
    const isTarget = v.id === `view-${viewId}`;
    v.classList.remove('active');
    if (isTarget) {
      void v.offsetWidth;
      v.classList.add('active');
    }
  });
  setSidebarOpen(false);
  if (viewId === 'bosses') renderBosses();
  if (viewId === 'charms') renderCharms();
  if (viewId === 'collectibles') renderCollectibles();
  if (viewId === 'abilities') renderAbilities();
  if (viewId === 'dreams-trials') renderDreamsTrials();
  if (viewId === 'overview') updateOverviewCards();
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      state = { ...state, ...parsed };
      if (!state.profiles[state.currentProfile]) state.currentProfile = 'default';
      if (!['list', 'grid', 'compact'].includes(state.displayMode)) state.displayMode = 'list';
    }
  } catch (e) { console.warn(e); }
  updateProfileSelect();
  updateOverallProgress();
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    if (saveStatusEl) {
      saveStatusEl.textContent = 'Progress saved';
      setTimeout(() => { saveStatusEl.textContent = 'Progress saved locally'; }, 1500);
    }
  } catch (e) { console.warn(e); }
}

function isChecked(id) {
  return !!state.profiles[state.currentProfile]?.checked[id];
}

function toggleChecked(id) {
  const profile = state.profiles[state.currentProfile];
  if (!profile) return;
  if (profile.checked[id]) delete profile.checked[id];
  else profile.checked[id] = true;
  saveState();
  updateOverallProgress();
  updateOverviewCards();
}

function updateProfileSelect() {
  if (!profileSelect) return;
  profileSelect.innerHTML = '';
  Object.entries(state.profiles).forEach(([id, profile]) => {
    const opt = document.createElement('option');
    opt.value = id;
    opt.textContent = profile.name;
    if (id === state.currentProfile) opt.selected = true;
    profileSelect.appendChild(opt);
  });
}

function renderAllViews() {
  renderBosses();
  renderCharms();
  renderCollectibles();
  renderAbilities();
  renderDreamsTrials();
}

if (profileSelect) {
  profileSelect.addEventListener('change', () => {
    state.currentProfile = profileSelect.value;
    saveState();
    updateOverallProgress();
    updateOverviewCards();
    renderAllViews();
  });
}

async function loadJson(path) {
  try {
    const res = await fetch(path);
    return await res.json();
  } catch (e) {
    console.warn('Could not load ' + path, e);
    return [];
  }
}

const categories = {
  bosses:          { label: 'Bosses',          icon: '⚔', noun: 'bosses',       listEl: bossesListEl,       data: [], area: 'all', type: 'all', status: 'all', sortByArea: false },
  charms:          { label: 'Charms',          icon: '◇', noun: 'charms',       listEl: charmsListEl,       data: [], area: 'all', type: 'all', status: 'all', sortByArea: false },
  collectibles:    { label: 'Collectibles',    icon: '●', noun: 'collectibles', listEl: collectiblesListEl, data: [], area: 'all', type: 'all', status: 'all', sortByArea: false },
  abilities:       { label: 'Abilities',       icon: '↑', noun: 'abilities',    listEl: abilitiesListEl,    data: [], area: 'all', type: 'all', status: 'all', sortByArea: false },
  'dreams-trials': { label: 'Dreams & Trials', icon: '✦', noun: 'challenges',   listEl: dreamsTrialsListEl, data: [], area: 'all', type: 'all', status: 'all', sortByArea: false }
};

function countsFor112(item) {
  return item.countsFor112 !== false;
}

function getItemPercentValue(item) {
  if (item.id === 'kings_brand') return 2;
  if (item.type === 'Mask Shard') return 0.25;
  if (item.type === 'Vessel Fragment') return 1 / 3;
  if (typeof item.percent === 'number') return item.percent;
  return countsFor112(item) ? 1 : 0;
}

function getProgress(key) {
  const counting = categories[key].data.filter(countsFor112);
  const done = counting.filter(i => isChecked(i.id)).length;
  return { done, total: counting.length };
}

function getCollectibles112Percent() {
  const items = categories.collectibles.data;
  const shards = items.filter(i => i.type === 'Mask Shard' && isChecked(i.id)).length;
  const vessels = items.filter(i => i.type === 'Vessel Fragment' && isChecked(i.id)).length;
  const kingsBrand = isChecked('kings_brand') ? 2 : 0;
  return Math.floor(shards / 4) + Math.floor(vessels / 3) + kingsBrand;
}

function getCategoryPercent(key) {
  if (key === 'collectibles') return getCollectibles112Percent();
  return categories[key].data
    .filter(item => countsFor112(item) && isChecked(item.id))
    .reduce((sum, item) => sum + getItemPercentValue(item), 0);
}

function renderChecklist(key) {
  const cat = categories[key];
  if (!cat.listEl) return;

  const { done, total } = getProgress(key);
  const earnedPct = getCategoryPercent(key);
  const areas = [...new Set(cat.data.map(i => i.area))].sort();
  const types = [...new Set(cat.data.map(i => i.type).filter(Boolean))];
  const hasBadge = cat.data.some(i => i.countsFor112 === false);

  let list = [...cat.data];
  if (cat.area !== 'all') list = list.filter(i => i.area === cat.area);
  if (cat.type !== 'all') list = list.filter(i => i.type === cat.type);
  if (cat.status === 'remaining') list = list.filter(i => !isChecked(i.id));
  else if (cat.status === 'done') list = list.filter(i => isChecked(i.id));
  else if (cat.status === '112') list = list.filter(countsFor112);

  if (cat.sortByArea) {
    list.sort((a, b) => a.area.localeCompare(b.area) || a.name.localeCompare(b.name));
  }

  const doneLabel = (key === 'bosses' || key === 'dreams-trials')
    ? 'Completed'
    : key === 'abilities'
      ? 'Unlocked'
      : 'Collected';

  const modeClass = `view-${state.displayMode}`;

  let html = `
    <div class="list-header">
      <div class="list-stats">
        ${done} / ${total} for 112% (+${earnedPct}% earned) · showing ${list.length} of ${cat.data.length} ${cat.noun}
      </div>
      <div class="layout-switcher" role="group" aria-label="Display layout">
        <button class="layout-btn ${state.displayMode === 'list' ? 'active' : ''}" data-layout="list" title="Detailed list view">☰ List</button>
        <button class="layout-btn ${state.displayMode === 'grid' ? 'active' : ''}" data-layout="grid" title="Square cards view">⊞ Squares</button>
        <button class="layout-btn ${state.displayMode === 'compact' ? 'active' : ''}" data-layout="compact" title="Compact view">≣ Compact</button>
      </div>
    </div>
    <div class="filters-row">
      <div class="filter-group">
        <span class="filter-label">Status:</span>
        <button class="filter-btn ${cat.status==='all'?'active':''}" data-status="all">All</button>
        <button class="filter-btn ${cat.status==='remaining'?'active':''}" data-status="remaining">Remaining</button>
        <button class="filter-btn ${cat.status==='done'?'active':''}" data-status="done">${doneLabel}</button>
        ${hasBadge ? `<button class="filter-btn ${cat.status==='112'?'active':''}" data-status="112">112% only</button>` : ''}
      </div>
      ${types.length > 0 ? `
      <div class="filter-group">
        <span class="filter-label">Type:</span>
        <select class="area-select" data-role="type">
          <option value="all">All types</option>
          ${types.map(t => `<option value="${t}" ${cat.type===t?'selected':''}>${t}</option>`).join('')}
        </select>
      </div>` : ''}
      <div class="filter-group">
        <span class="filter-label">Area:</span>
        <select class="area-select" data-role="area">
          <option value="all">All areas</option>
          ${areas.map(a => `<option value="${a}" ${cat.area===a?'selected':''}>${a}</option>`).join('')}
        </select>
        <button class="filter-btn ${cat.sortByArea?'active':''}" data-role="sort">Sort by area</button>
      </div>
    </div>
    <div class="item-list ${modeClass}">
  `;

  let lastArea = null;
  list.forEach((item, idx) => {
    if (cat.sortByArea && item.area !== lastArea) {
      html += `<div class="area-header">${item.area}</div>`;
      lastArea = item.area;
    }
    const checked = isChecked(item.id);
    const itemPct = getItemPercentValue(item);
    const pctText = itemPct === 0
      ? '0%'
      : Number.isInteger(itemPct)
        ? `+${itemPct}%`
        : `+${itemPct.toFixed(2)}%`;
    const badge = `<span class="badge-112">${pctText}</span>`;
    const typeTag = item.type ? `<span class="item-type-tag">${item.type}</span>` : '';
    const fallbackIcon = item.icon || cat.icon;
    const iconHtml = item.image
      ? `<img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.outerHTML='${fallbackIcon}'">`
      : fallbackIcon;
    const wiki = item.wiki
      ? `<a class="wiki-btn" href="${item.wiki}" target="_blank" rel="noopener noreferrer" title="Open ${item.name} on the Hollow Knight wiki">Wiki ↗</a>`
      : '';
    const delay = Math.min(idx * 15, 250);
    html += `
      <div class="item-card ${checked ? 'checked' : ''}" data-id="${item.id}" style="animation-delay: ${delay}ms">
        <div class="item-check">${checked ? '✓' : ''}</div>
        <div class="item-icon">${iconHtml}</div>
        <div class="item-info">
          <div class="item-name">${item.name} ${badge}</div>
          <div class="item-location">${item.location}</div>
          <div class="item-meta">
            <span class="item-area">${item.area}</span>
            ${typeTag}
          </div>
        </div>
        ${wiki}
      </div>
    `;
  });

  html += '</div>';
  cat.listEl.innerHTML = html;

  cat.listEl.querySelectorAll('.item-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.wiki-btn')) return;
      toggleChecked(card.dataset.id);
      renderChecklist(key);
    });
  });

  cat.listEl.querySelectorAll('[data-layout]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.displayMode = btn.dataset.layout;
      saveState();
      renderAllViews();
    });
  });

  cat.listEl.querySelectorAll('[data-status]').forEach(btn => {
    btn.addEventListener('click', () => {
      cat.status = btn.dataset.status;
      renderChecklist(key);
    });
  });

  cat.listEl.querySelector('[data-role="type"]')?.addEventListener('change', (e) => {
    cat.type = e.target.value;
    renderChecklist(key);
  });

  cat.listEl.querySelector('[data-role="area"]')?.addEventListener('change', (e) => {
    cat.area = e.target.value;
    renderChecklist(key);
  });

  cat.listEl.querySelector('[data-role="sort"]')?.addEventListener('click', () => {
    cat.sortByArea = !cat.sortByArea;
    renderChecklist(key);
  });
}

function renderBosses() { renderChecklist('bosses'); }
function renderCharms() { renderChecklist('charms'); }
function renderCollectibles() { renderChecklist('collectibles'); }
function renderAbilities() { renderChecklist('abilities'); }
function renderDreamsTrials() { renderChecklist('dreams-trials'); }

function categoryCard(key) {
  const cat = categories[key];
  const { done, total } = getProgress(key);
  const pct = total ? (done / total) * 100 : 0;
  return `
    <div class="category-card" data-goto="${key}">
      <div class="card-icon">${cat.icon}</div>
      <div class="card-info">
        <h3>${cat.label}</h3>
        <div class="card-progress">${done} / ${total || '—'}</div>
        <div class="mini-bar"><div class="mini-fill" style="width:${pct}%"></div></div>
      </div>
    </div>`;
}

function updateOverviewCards() {
  const grid = document.getElementById('category-grid');
  if (!grid) return;
  grid.innerHTML = `
    ${categoryCard('bosses')}
    ${categoryCard('charms')}
    ${categoryCard('collectibles')}
    ${categoryCard('abilities')}
    ${categoryCard('dreams-trials')}
  `;
  grid.querySelectorAll('.category-card[data-goto]').forEach(card => {
    card.addEventListener('click', () => setActiveView(card.dataset.goto));
  });
}

function updateOverallProgress() {
  const percent = Math.round(
    getCategoryPercent('bosses') +
    getCategoryPercent('charms') +
    getCategoryPercent('collectibles') +
    getCategoryPercent('abilities') +
    getCategoryPercent('dreams-trials')
  );

  if (overallPercentEl) overallPercentEl.textContent = `${percent}%`;
  if (overallFillEl) overallFillEl.style.width = `${Math.min((percent / 112) * 100, 100)}%`;
}

document.getElementById('add-profile-btn')?.addEventListener('click', () => {
  const name = prompt('Name for the new profile:');
  if (!name || !name.trim()) return;
  const id = 'profile_' + Date.now();
  state.profiles[id] = { name: name.trim(), checked: {} };
  state.currentProfile = id;
  saveState();
  updateProfileSelect();
  updateOverallProgress();
  updateOverviewCards();
  renderAllViews();
});

document.getElementById('reset-btn')?.addEventListener('click', () => {
  if (!confirm('Reset all progress for the current profile?')) return;
  state.profiles[state.currentProfile].checked = {};
  saveState();
  updateOverallProgress();
  updateOverviewCards();
  renderAllViews();
});

document.getElementById('export-btn')?.addEventListener('click', () => {
  const data = JSON.stringify(state, null, 2);
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `hallownest-tracker-${state.currentProfile}.json`;
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById('import-btn')?.addEventListener('click', () => {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'application/json';
  input.onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        if (imported.profiles) {
          state = imported;
          saveState();
          updateProfileSelect();
          updateOverallProgress();
          updateOverviewCards();
          renderAllViews();
          alert('Progress imported.');
        } else alert('Invalid file.');
      } catch { alert('Could not read file.'); }
    };
    reader.readAsText(file);
  };
  input.click();
});

async function init() {
  loadState();
  [
    categories.bosses.data,
    categories.charms.data,
    categories.collectibles.data,
    categories.abilities.data,
    categories['dreams-trials'].data
  ] = await Promise.all([
    loadJson('data/bosses.json'),
    loadJson('data/charms.json'),
    loadJson('data/collectibles.json'),
    loadJson('data/abilities.json'),
    loadJson('data/dreams-trials.json')
  ]);
  updateOverviewCards();
  updateOverallProgress();
  renderAllViews();
  console.log('Hallownest Tracker v1.2 – ready.');
}

init();