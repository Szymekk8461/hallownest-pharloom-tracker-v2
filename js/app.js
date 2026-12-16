// Hallownest Tracker – Core App Logic (v0.2 – Bosses)
// Progress is stored in localStorage per profile

const STORAGE_KEY = 'hallownest-tracker';

// ----- State -----
let state = {
  currentProfile: 'default',
  profiles: {
    default: {
      name: 'You',
      checked: {}   // itemId -> true
    }
  }
};

let bossesData = [];

// ----- DOM refs -----
const views = document.querySelectorAll('.view');
const navItems = document.querySelectorAll('.nav-item');
const overallPercentEl = document.getElementById('overall-percent');
const overallFillEl = document.getElementById('overall-fill');
const profileSelect = document.getElementById('profile-select');
const saveStatusEl = document.getElementById('save-status');
const bossesListEl = document.getElementById('bosses-list');

// ----- Navigation -----
navItems.forEach(btn => {
  btn.addEventListener('click', () => {
    const viewId = btn.dataset.view;
    setActiveView(viewId);
  });
});

function setActiveView(viewId) {
  navItems.forEach(b => b.classList.toggle('active', b.dataset.view === viewId));
  views.forEach(v => v.classList.toggle('active', v.id === `view-${viewId}`));
  if (viewId === 'bosses') renderBosses();
  if (viewId === 'overview') updateOverviewCards();
}

// ----- LocalStorage -----
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      state = { ...state, ...parsed };
      if (!state.profiles[state.currentProfile]) {
        state.currentProfile = 'default';
      }
    }
  } catch (e) {
    console.warn('Could not load saved progress', e);
  }
  updateProfileSelect();
  updateOverallProgress();
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    if (saveStatusEl) {
      saveStatusEl.textContent = 'Progress saved';
      setTimeout(() => {
        saveStatusEl.textContent = 'Progress saved locally';
      }, 1500);
    }
  } catch (e) {
    console.warn('Could not save progress', e);
    if (saveStatusEl) saveStatusEl.textContent = 'Save failed (storage full?)';
  }
}

function isChecked(id) {
  return !!state.profiles[state.currentProfile]?.checked[id];
}

function toggleChecked(id) {
  const profile = state.profiles[state.currentProfile];
  if (!profile) return;
  if (profile.checked[id]) {
    delete profile.checked[id];
  } else {
    profile.checked[id] = true;
  }
  saveState();
  updateOverallProgress();
  updateOverviewCards();
}

// ----- Profiles -----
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

// ----- Bosses data & rendering -----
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
  if (!bossesData.length) return { done: 0, total: 14, percent: 0 };
  const done = bossesData.filter(b => isChecked(b.id)).length;
  return { done, total: bossesData.length, percent: done }; // each is 1%
}

function renderBosses() {
  if (!bossesListEl) return;

  const { done, total } = getBossesProgress();

  let html = `
    <div class="list-header">
      <div class="list-stats">${done} / ${total} bosses defeated · ${done}% toward 112%</div>
      <div>
        <button class="filter-btn active" data-filter="all">All</button>
        <button class="filter-btn" data-filter="remaining">Remaining</button>
        <button class="filter-btn" data-filter="done">Defeated</button>
      </div>
    </div>
    <div class="item-list" id="bosses-items">
  `;

  bossesData.forEach(boss => {
    const checked = isChecked(boss.id);
    html += `
      <div class="item-card ${checked ? 'checked' : ''}" data-id="${boss.id}" data-done="${checked}">
        <div class="item-check">${checked ? '✓' : ''}</div>
        <div class="item-icon">${boss.icon || '⚔'}</div>
        <div class="item-info">
          <div class="item-name">${boss.name}</div>
          <div class="item-location">${boss.location}</div>
          <div class="item-area">${boss.area}</div>
        </div>
      </div>
    `;
  });

  html += '</div>';
  bossesListEl.innerHTML = html;

  // Click handlers
  bossesListEl.querySelectorAll('.item-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.dataset.id;
      toggleChecked(id);
      renderBosses(); // re-render to update UI
    });
  });

  // Filters
  bossesListEl.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const filter = btn.dataset.filter;
      bossesListEl.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      bossesListEl.querySelectorAll('.item-card').forEach(card => {
        const done = card.dataset.done === 'true';
        if (filter === 'all') card.style.display = '';
        else if (filter === 'remaining') card.style.display = done ? 'none' : '';
        else if (filter === 'done') card.style.display = done ? '' : 'none';
      });
    });
  });
}

// ----- Overview cards -----
function updateOverviewCards() {
  const grid = document.getElementById('category-grid');
  if (!grid) return;

  const bosses = getBossesProgress();

  // For now only bosses is real; others stay placeholder
  grid.innerHTML = `
    <div class="category-card" data-goto="bosses">
      <div class="card-icon">⚔</div>
      <div class="card-info">
        <h3>Bosses</h3>
        <div class="card-progress">${bosses.done} / ${bosses.total}</div>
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
    card.addEventListener('click', () => {
      setActiveView(card.dataset.goto);
    });
  });
}

// ----- Progress calculation -----
function updateOverallProgress() {
  // For now only bosses contribute (each 1%). Full calculation comes later.
  const bosses = getBossesProgress();
  const percent = bosses.percent; // temporary – will become sum of all categories
  if (overallPercentEl) overallPercentEl.textContent = `${percent}%`;
  if (overallFillEl) overallFillEl.style.width = `${Math.min(percent, 112)}%`;
}

// ----- Settings buttons -----
document.getElementById('add-profile-btn')?.addEventListener('click', () => {
  const name = prompt('Name for the new profile (e.g. friend name):');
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
  if (!confirm('Reset all progress for the current profile? This cannot be undone.')) return;
  state.profiles[state.currentProfile].checked = {};
  saveState();
  updateOverallProgress();
  updateOverviewCards();
  renderBosses();
  alert('Progress reset for this profile.');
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
          alert('Progress imported successfully.');
        } else {
          alert('Invalid file format.');
        }
      } catch {
        alert('Could not read the file.');
      }
    };
    reader.readAsText(file);
  };
  input.click();
});

// ----- Init -----
async function init() {
  loadState();
  await loadBosses();
  updateOverviewCards();
  updateOverallProgress();
  // Pre-render bosses so it's ready
  renderBosses();
  console.log('Hallownest Tracker v0.2 loaded – Bosses checklist ready.');
}

init();
