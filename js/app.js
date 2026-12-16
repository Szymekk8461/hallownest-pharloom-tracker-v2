// Hallownest Tracker – Core App Logic (v0.3 – All Bosses + Area filter)
// Progress is stored in localStorage per profile

const STORAGE_KEY = 'hallownest-tracker';

let state = {
  currentProfile: 'default',
  profiles: {
    default: { name: 'You', checked: {} }
  }
};

let bossesData = [];
let currentAreaFilter = 'all';
let currentStatusFilter = 'all';
let sortByArea = false;

const views = document.querySelectorAll('.view');
const navItems = document.querySelectorAll('.nav-item');
const overallPercentEl = document.getElementById('overall-percent');
const overallFillEl = document.getElementById('overall-fill');
const profileSelect = document.getElementById('profile-select');
const saveStatusEl = document.getElementById('save-status');
const bossesListEl = document.getElementById('bosses-list');

navItems.forEach(btn => {
  btn.addEventListener('click', () => setActiveView(btn.dataset.view));
});

function setActiveView(viewId) {
  navItems.forEach(b => b.classList.toggle('active', b.dataset.view === viewId));
  views.forEach(v => v.classList.toggle('active', v.id === `view-${viewId}`));
  if (viewId === 'bosses') renderBosses();
  if (viewId === 'overview') updateOverviewCards();
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      state = { ...state, ...parsed };
      if (!state.profiles[state.currentProfile]) state.currentProfile = 'default';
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

if (profileSelect) {
  profileSelect.addEventListener('change', () => {
    state.currentProfile = profileSelect.value;
    saveState();
    updateOverallProgress();
    updateOverviewCards();
    renderBosses();
  });
}

async function loadBosses() {
  try {
    const res = await fetch('data/bosses.json');
    bossesData = await res.json();
  } catch (e) {
    console.warn('Could not load bosses.json', e);
    bossesData = [];
  }
}

function getBossesProgress() {
  const counting = bossesData.filter(b => b.countsFor112);
  const done = counting.filter(b => isChecked(b.id)).length;
  return { done, total: counting.length || 14, percent: done };
}

function getAreas() {
  const areas = [...new Set(bossesData.map(b => b.area))].sort();
  return areas;
}

function renderBosses() {
  if (!bossesListEl) return;

  const { done, total } = getBossesProgress();
  const areas = getAreas();

  let list = [...bossesData];
  if (currentAreaFilter !== 'all') {
    list = list.filter(b => b.area === currentAreaFilter);
  }
  if (currentStatusFilter === 'remaining') {
    list = list.filter(b => !isChecked(b.id));
  } else if (currentStatusFilter === 'done') {
    list = list.filter(b => isChecked(b.id));
  } else if (currentStatusFilter === '112') {
    list = list.filter(b => b.countsFor112);
  }

  if (sortByArea) {
    list.sort((a, b) => a.area.localeCompare(b.area) || a.name.localeCompare(b.name));
  }

  let html = `
    <div class="list-header">
      <div class="list-stats">
        ${done} / ${total} for 112% · showing ${list.length} of ${bossesData.length} bosses
      </div>
    </div>
    <div class="filters-row">
      <div class="filter-group">
        <span class="filter-label">Status:</span>
        <button class="filter-btn ${currentStatusFilter==='all'?'active':''}" data-status="all">All</button>
        <button class="filter-btn ${currentStatusFilter==='remaining'?'active':''}" data-status="remaining">Remaining</button>
        <button class="filter-btn ${currentStatusFilter==='done'?'active':''}" data-status="done">Defeated</button>
        <button class="filter-btn ${currentStatusFilter==='112'?'active':''}" data-status="112">112% only</button>
      </div>
      <div class="filter-group">
        <span class="filter-label">Area:</span>
        <select id="area-select" class="area-select">
          <option value="all">All areas</option>
          ${areas.map(a => `<option value="${a}" ${currentAreaFilter===a?'selected':''}>${a}</option>`).join('')}
        </select>
        <button class="filter-btn ${sortByArea?'active':''}" id="sort-area-btn">Sort by area</button>
      </div>
    </div>
    <div class="item-list" id="bosses-items">
  `;

  let lastArea = null;
  list.forEach(boss => {
    if (sortByArea && boss.area !== lastArea) {
      html += `<div class="area-header">${boss.area}</div>`;
      lastArea = boss.area;
    }
    const checked = isChecked(boss.id);
    const badge = boss.countsFor112 ? '<span class="badge-112">112%</span>' : '';
    html += `
      <div class="item-card ${checked ? 'checked' : ''}" data-id="${boss.id}" data-done="${checked}">
        <div class="item-check">${checked ? '✓' : ''}</div>
        <div class="item-icon">${boss.icon || '⚔'}</div>
        <div class="item-info">
          <div class="item-name">${boss.name} ${badge}</div>
          <div class="item-location">${boss.location}</div>
          <div class="item-area">${boss.area}</div>
        </div>
      </div>
    `;
  });

  html += '</div>';
  bossesListEl.innerHTML = html;

  bossesListEl.querySelectorAll('.item-card').forEach(card => {
    card.addEventListener('click', () => {
      toggleChecked(card.dataset.id);
      renderBosses();
    });
  });

  bossesListEl.querySelectorAll('[data-status]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      currentStatusFilter = btn.dataset.status;
      renderBosses();
    });
  });

  const areaSelect = document.getElementById('area-select');
  if (areaSelect) {
    areaSelect.addEventListener('change', () => {
      currentAreaFilter = areaSelect.value;
      renderBosses();
    });
  }

  const sortBtn = document.getElementById('sort-area-btn');
  if (sortBtn) {
    sortBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      sortByArea = !sortByArea;
      renderBosses();
    });
  }
}

function updateOverviewCards() {
  const grid = document.getElementById('category-grid');
  if (!grid) return;
  const bosses = getBossesProgress();
  grid.innerHTML = `
    <div class="category-card" data-goto="bosses">
      <div class="card-icon">⚔</div>
      <div class="card-info">
        <h3>Bosses</h3>
        <div class="card-progress">${bosses.done} / ${bosses.total} (112%)</div>
        <div class="mini-bar"><div class="mini-fill" style="width:${(bosses.done / bosses.total) * 100}%"></div></div>
      </div>
    </div>
    <div class="category-card placeholder">
      <div class="card-icon">◇</div>
      <div class="card-info">
        <h3>Charms</h3>
        <div class="card-progress">0 / 40</div>
        <div class="mini-bar"><div class="mini-fill" style="width:0%"></div></div>
      </div>
    </div>
    <div class="category-card placeholder">
      <div class="card-icon">●</div>
      <div class="card-info">
        <h3>Collectibles</h3>
        <div class="card-progress">0 / —</div>
        <div class="mini-bar"><div class="mini-fill" style="width:0%"></div></div>
      </div>
    </div>
    <div class="category-card placeholder">
      <div class="card-icon">↑</div>
      <div class="card-info">
        <h3>Abilities</h3>
        <div class="card-progress">0 / —</div>
        <div class="mini-bar"><div class="mini-fill" style="width:0%"></div></div>
      </div>
    </div>
  `;
  grid.querySelectorAll('.category-card[data-goto]').forEach(card => {
    card.addEventListener('click', () => setActiveView(card.dataset.goto));
  });
}

function updateOverallProgress() {
  const bosses = getBossesProgress();
  const percent = bosses.percent;
  if (overallPercentEl) overallPercentEl.textContent = `${percent}%`;
  if (overallFillEl) overallFillEl.style.width = `${Math.min(percent, 112)}%`;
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
  renderBosses();
});

document.getElementById('reset-btn')?.addEventListener('click', () => {
  if (!confirm('Reset all progress for the current profile?')) return;
  state.profiles[state.currentProfile].checked = {};
  saveState();
  updateOverallProgress();
  updateOverviewCards();
  renderBosses();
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
          renderBosses();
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
  await loadBosses();
  updateOverviewCards();
  updateOverallProgress();
  renderBosses();
  console.log('Hallownest Tracker v0.3 – All 47 bosses + area filter ready.');
}

init();
