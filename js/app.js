// Hallownest Tracker – Core App Logic (v0.1)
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

// ----- DOM refs -----
const views = document.querySelectorAll('.view');
const navItems = document.querySelectorAll('.nav-item');
const overallPercentEl = document.getElementById('overall-percent');
const overallFillEl = document.getElementById('overall-fill');
const profileSelect = document.getElementById('profile-select');
const saveStatusEl = document.getElementById('save-status');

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
}

// ----- LocalStorage -----
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      // Merge carefully so new defaults survive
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
    // Later: re-render current checklist
  });
}

// ----- Progress calculation (placeholder until full data) -----
function updateOverallProgress() {
  // Temporary fake numbers until real data is loaded
  const percent = 0;
  if (overallPercentEl) overallPercentEl.textContent = `${percent}%`;
  if (overallFillEl) overallFillEl.style.width = `${percent}%`;
}

// ----- Settings buttons (basic) -----
document.getElementById('add-profile-btn')?.addEventListener('click', () => {
  const name = prompt('Name for the new profile (e.g. friend name):');
  if (!name || !name.trim()) return;
  const id = 'profile_' + Date.now();
  state.profiles[id] = { name: name.trim(), checked: {} };
  state.currentProfile = id;
  saveState();
  updateProfileSelect();
  updateOverallProgress();
});

document.getElementById('reset-btn')?.addEventListener('click', () => {
  if (!confirm('Reset all progress for the current profile? This cannot be undone.')) return;
  state.profiles[state.currentProfile].checked = {};
  saveState();
  updateOverallProgress();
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
loadState();
console.log('Hallownest Tracker loaded. Progress is stored in localStorage.');
