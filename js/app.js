// Hallownest Tracker – Core App Logic (v1.2 – Segregated Categories, Exact Item % Marks, PNG Icons, Mobile Drawer, Side Collectibles & Hunter's Journal)
// Progress & layout preferences are stored in localStorage

const STORAGE_KEY = 'hallownest-tracker';

let state = {
  currentProfile: 'default',
  displayMode: 'list', // 'list' | 'grid' | 'compact'
  profiles: {
    default: { name: 'You', checked: {} }
  }
};

const CATEGORY_ICONS = {
  bosses: {
    image: 'assets/category-icons/False_Knight.png',
    fallback: '⚔'
  },
  charms: {
    image: 'assets/category-icons/Wayward_Compass.png',
    fallback: '◇'
  },
  collectibles: {
    image: 'assets/category-icons/Mask_Shard.png',
    fallback: '●'
  },
  abilities: {
    image: 'assets/category-icons/Mothwing_Cloak.png',
    fallback: '↑'
  },
  'dreams-trials': {
    image: 'assets/category-icons/Awoken_Dream_Nail.png',
    fallback: '✦'
  },
  'side-collectibles': {
    image: 'assets/side-collectibles/Rancid_Egg.png',
    fallback: '🥚'
  },
  'hunters-journal': {
    image: "assets/hunters-journal/Hunter's_Mark.png",
    fallback: '📖'
  }
};

function renderCategoryIcon(key) {
  const cfg = CATEGORY_ICONS[key];
  if (!cfg) return '';
  if (!cfg.image) return cfg.fallback;
  return `<img src="${cfg.image}" alt="" loading="lazy" onerror="this.outerHTML='${cfg.fallback}'">`;
}

const SIDE_COLLECTIBLE_IMAGES = {
  'Rancid Egg': "assets/side-collectibles/Rancid_Egg.png",
  "Wanderer's Journal": "assets/side-collectibles/Wanderer's_Journal.png",
  'Hallownest Seal': "assets/side-collectibles/Hallownest_Seal.png",
  "King's Idol": "assets/side-collectibles/King's_Idol.png",
  'Arcane Egg': "assets/side-collectibles/Arcane_Egg.png"
};

const JOURNAL_DIR = 'assets/hunters-journal/';

const HUNTERS_JOURNAL_IMAGES = {
  hj_crawlid: 'Crawlid.png',
  hj_vengefly: 'Vengefly.png',
  hj_vengefly_king: 'Vengefly_King.png',
  hj_gruzzer: 'Gruzzer.png',
  hj_gruz_mother: 'Gruz_Mother.png',
  hj_tiktik: 'Tiktik.png',
  hj_aspid_hunter: 'Aspid_Hunter.png',
  hj_aspid_mother: 'Aspid_Mother.png',
  hj_aspid_hatchling: 'Aspid_Hatchling.png',
  hj_goam: 'Goam.png',
  hj_wandering_husk: 'Wandering_Husk.png',
  hj_husk_hornhead: 'Hornhead.png',
  hj_leaping_husk: 'Leaping_Husk.png',
  hj_husk_bully: 'Husk_Bully.png',
  hj_husk_warrior: 'Husk_Warrior.png',
  hj_husk_guard: 'Husk_Guard.png',
  hj_entombed_husk: 'Entombed_Husk.png',
  hj_false_knight: 'False_Knight.png',
  hj_maggot: 'Maggot.png',
  hj_menderbug: 'Menderbug.png',
  hj_lifeseed: 'Lifeseed.png',
  hj_baldur: 'Baldur.png',
  hj_elder_baldur: 'Elder_Baldur.png',
  hj_mosscreep: 'Mosscreep.png',
  hj_mossfly: 'Mossfly.png',
  hj_mosskin: 'Mosskin.png',
  hj_volatile_mosskin: 'Volatile_Mosskin.png',
  hj_fool_eater: 'Fool_Eater.png',
  hj_squit: 'Squit.png',
  hj_obble: 'Obble.png',
  hj_gulka: 'Gulka.png',
  hj_maskfly: 'Maskfly.png',
  hj_moss_charger: 'Moss_Charger.png',
  hj_massive_moss_charger: 'Massive_Moss_Charger.png',
  hj_moss_knight: 'Moss_Knight.png',
  hj_mossy_vagabond: 'Mossy_Vagabond.png',
  hj_durandoo: 'Durandoo.png',
  hj_duranda: 'Duranda.png',
  hj_aluba: 'Aluba.png',
  hj_charged_lumafly: 'Charged_Lumafly.png',
  hj_uoma: 'Uoma.png',
  hj_ooma: 'Ooma.png',
  hj_uumuu: 'Uumuu.png',
  hj_ambloom: 'Ambloom.png',
  hj_fungling: 'Fungling.png',
  hj_fungoon: 'Fungoon.png',
  hj_sporg: 'Sporg.png',
  hj_fungified_husk: 'Fungified_Husk.png',
  hj_shrumeling: 'Shrumeling.png',
  hj_shrumal_warrior: 'Shrumal_Warrior.png',
  hj_shrumal_ogre: 'Shrumal_Ogre.png',
  hj_mantis_youth: 'Mantis_Youth.png',
  hj_mantis_warrior: 'Mantis_Warrior.png',
  hj_mantis_lords: 'Mantis_Lords.png',
  hj_husk_sentry: 'Husk_Sentry.png',
  hj_heavy_sentry: 'Heavy_Sentry.png',
  hj_winged_sentry: 'Winged_Sentry.png',
  hj_lance_sentry: 'Lance_Sentry.png',
  hj_mistake: 'Mistake.png',
  hj_folly: 'Folly.png',
  hj_soul_twister: 'Soul_Twister.png',
  hj_soul_warrior: 'Soul_Warrior.png',
  hj_soul_master: 'Soul_Master.png',
  hj_husk_dandy: 'Husk_Dandy.png',
  hj_cowardly_husk: 'Cowardly_Husk.png',
  hj_gluttonous_husk: 'Gluttonous_Husk.png',
  hj_gorgeous_husk: 'Gorgeous_Husk.png',
  hj_great_husk_sentry: 'Great_Husk_Sentry.png',
  hj_watcher_knight: 'Watcher_Knight.png',
  hj_the_collector: 'The_Collector.png',
  hj_belfly: 'Belfly.png',
  hj_pilflip: 'Pilflip.png',
  hj_hwurmp: 'Hwurmp.png',
  hj_bluggsac: 'Bluggsac.png',
  hj_dung_defender: 'Dung_Defender.png',
  hj_flukefey: 'Flukefey.png',
  hj_flukemon: 'Flukemon.png',
  hj_flukemarm: 'Flukemarm.png',
  hj_shardmite: 'Shardmite.png',
  hj_glimback: 'Glimback.png',
  hj_crystal_hunter: 'Crystal_Hunter.png',
  hj_crystal_crawler: 'Crystal_Crawler.png',
  hj_husk_miner: 'Husk_Miner.png',
  hj_crystallised_husk: 'Crystallised_Husk.png',
  hj_crystal_guardian: 'Crystal_Guardian.png',
  hj_furious_vengefly: 'Furious_Vengefly.png',
  hj_volatile_gruzzer: 'Volatile_Gruzzer.png',
  hj_violent_husk: 'Violent_Husk.png',
  hj_slobbering_husk: 'Slobbering_Husk.png',
  hj_dirtcarver: 'Dirtcarver.png',
  hj_carver_hatcher: 'Carver_Hatcher.png',
  hj_garpede: 'Garpede.png',
  hj_corpse_creeper: 'Corpse_Creeper.png',
  hj_deepling: 'Deepling.png',
  hj_deephunter: 'Deephunter.png',
  hj_little_weaver: 'Little_Weaver.png',
  hj_stalking_devout: 'Stalking_Devout.png',
  hj_nosk: 'Nosk.png',
  hj_shadow_creeper: 'Shadow_Creeper.png',
  hj_lesser_mawlek: 'Lesser_Mawlek.png',
  hj_mawlurk: 'Mawlurk.png',
  hj_brooding_mawlek: 'Brooding_Mawlek.png',
  hj_lightseed: 'Lightseed.png',
  hj_infected_balloon: 'Infected_Balloon.png',
  hj_broken_vessel: 'Broken_Vessel.png',
  hj_boofly: 'Boofly.png',
  hj_primal_aspid: 'Primal_Aspid.png',
  hj_hopper: 'Hopper.png',
  hj_great_hopper: 'Great_Hopper.png',
  hj_grub_mimic: 'Grub_Mimic.png',
  hj_hiveling: 'Hiveling.png',
  hj_hive_soldier: 'Hive_Soldier.png',
  hj_hive_guardian: 'Hive_Guardian.png',
  hj_husk_hive: 'Husk_Hive.png',
  hj_spiny_husk: 'Spiny_Husk.png',
  hj_loodle: 'Loodle.png',
  hj_mantis_petra: 'Mantis_Petra.png',
  hj_mantis_traitor: 'Mantis_Traitor.png',
  hj_traitor_lord: 'Traitor_Lord.png',
  hj_sharp_baldur: 'Sharp_Baldur.png',
  hj_armoured_squit: 'Armoured_Squit.png',
  hj_battle_obble: 'Battle_Obble.png',
  hj_oblobbles: 'Oblobbles.png',
  hj_shielded_fool: 'Shielded_Fool.png',
  hj_sturdy_fool: 'Sturdy_Fool.png',
  hj_winged_fool: 'Winged_Fool.png',
  hj_heavy_fool: 'Heavy_Fool.png',
  hj_death_loodle: 'Death_Loodle.png',
  hj_volt_twister: 'Volt_Twister.png',
  hj_god_tamer: 'God_Tamer.png',
  hj_zote: 'Zote.png',
  hj_xero: 'Xero.png',
  hj_gorb: 'Gorb.png',
  hj_elder_hu: 'Elder_Hu.png',
  hj_marmu: 'Marmu.png',
  hj_no_eyes: 'No_Eyes.png',
  hj_galien: 'Galien.png',
  hj_markoth: 'Markoth.png',
  hj_wingmould: 'Wingmould.png',
  hj_royal_retainer: 'Royal_Retainer.png',
  hj_kingsmould: 'Kingsmould.png',
  hj_sibling: 'Sibling.png',
  hj_void_tendrils: 'Void_Tendrils.png',
  hj_hornet: 'Hornet.png',
  hj_the_hollow_knight: 'Hollow_Knight.png',
  hj_the_radiance: 'Radiance.png',
  hj_shade: 'Shade.png',
  hj_hunters_mark: "Hunter's_Mark.png",
  hj_grey_prince_zote: 'Grey_Prince_Zote.png',
  hj_winged_zoteling: 'Winged_Zoteling.png',
  hj_hopping_zoteling: 'Hopping_Zoteling.png',
  hj_volatile_zoteling: 'Volatile_Zoteling.png',
  hj_white_defender: 'White_Defender.png',
  hj_grimmkin_novice: 'Grimmkin_Novice.png',
  hj_grimmkin_master: 'Grimmkin_Master.png',
  hj_grimmkin_nightmare: 'Grimmkin_Nightmare.png',
  hj_grimm: 'Grimm.png',
  hj_nightmare_king: 'Nightmare_King.png',
  hj_seal_of_binding: 'Seal_of_Binding.png',
  hj_hive_knight: 'Hive_Knight.png',
  hj_flukemunga: 'Flukemunga.png',
  hj_pale_lurker: 'Pale_Lurker.png',
  hj_nailmasters_oro_mato: 'Nailmasters_Oro_&_Mato.png',
  hj_paintmaster_sheo: 'Paintmaster_Sheo.png',
  hj_great_nailsage_sly: 'Great_Nailsage_Sly.png',
  hj_pure_vessel: 'Pure_Vessel.png',
  hj_void_idol: 'Void_Idol.png',
  hj_weathered_mask: 'Weathered_Mask.png'
};

function getItemImage(item) {
  if (item.image) return item.image;
  if (item.id && HUNTERS_JOURNAL_IMAGES[item.id]) {
    return `${JOURNAL_DIR}${HUNTERS_JOURNAL_IMAGES[item.id]}`;
  }
  if (item.type && SIDE_COLLECTIBLE_IMAGES[item.type]) {
    return SIDE_COLLECTIBLE_IMAGES[item.type];
  }
  return null;
}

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
const sideCollectiblesListEl = document.getElementById('side-collectibles-list');
const huntersJournalListEl = document.getElementById('hunters-journal-list');

const NON_112_CATEGORIES = new Set(['side-collectibles', 'hunters-journal']);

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
  if (viewId === 'side-collectibles') renderSideCollectibles();
  if (viewId === 'hunters-journal') renderHuntersJournal();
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
  renderSideCollectibles();
  renderHuntersJournal();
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
  bosses:              { label: 'Bosses',           icon: '⚔', noun: 'bosses',       listEl: bossesListEl,           data: [], area: 'all', type: 'all', status: 'all', sortByArea: false },
  charms:              { label: 'Charms',           icon: '◇', noun: 'charms',       listEl: charmsListEl,           data: [], area: 'all', type: 'all', status: 'all', sortByArea: false },
  collectibles:        { label: 'Collectibles',     icon: '●', noun: 'collectibles', listEl: collectiblesListEl,     data: [], area: 'all', type: 'all', status: 'all', sortByArea: false },
  abilities:           { label: 'Abilities',        icon: '↑', noun: 'abilities',    listEl: abilitiesListEl,        data: [], area: 'all', type: 'all', status: 'all', sortByArea: false },
  'dreams-trials':     { label: 'Dreams & Trials',  icon: '✦', noun: 'challenges',   listEl: dreamsTrialsListEl,     data: [], area: 'all', type: 'all', status: 'all', sortByArea: false },
  'side-collectibles': { label: 'Side Collectibles', icon: '🥚', noun: 'side items',   listEl: sideCollectiblesListEl, data: [], area: 'all', type: 'all', status: 'all', sortByArea: false },
  'hunters-journal':   { label: "Hunter's Journal", icon: '📖', noun: 'entries',      listEl: huntersJournalListEl,   data: [], area: 'all', type: 'all', status: 'all', sortByArea: false }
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
  if (NON_112_CATEGORIES.has(key)) return 0;
  if (key === 'collectibles') return getCollectibles112Percent();
  return categories[key].data
    .filter(item => countsFor112(item) && isChecked(item.id))
    .reduce((sum, item) => sum + getItemPercentValue(item), 0);
}

function renderChecklist(key) {
  const cat = categories[key];
  if (!cat.listEl) return;

  const isNon112 = NON_112_CATEGORIES.has(key);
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

  const statsText = isNon112
    ? `${list.filter(i => isChecked(i.id)).length} / ${cat.data.length} collected (0% toward 112%) · showing ${list.length} of ${cat.data.length} ${cat.noun}`
    : `${done} / ${total} for 112% (+${earnedPct}% earned) · showing ${list.length} of ${cat.data.length} ${cat.noun}`;

  let html = `
    <div class="list-header">
      <div class="list-stats">
        ${statsText}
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
        ${hasBadge && !isNon112 ? `<button class="filter-btn ${cat.status==='112'?'active':''}" data-status="112">112% only</button>` : ''}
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
    const itemImage = getItemImage(item);
    const iconHtml = itemImage
      ? `<img src="${itemImage}" alt="${item.name}" loading="lazy" onerror="this.outerHTML='${fallbackIcon}'">`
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
function renderSideCollectibles() { renderChecklist('side-collectibles'); }
function renderHuntersJournal() { renderChecklist('hunters-journal'); }

function categoryCard(key) {
  const cat = categories[key];
  if (!cat) return '';
  const isNonMain = NON_112_CATEGORIES.has(key);
  const done = isNonMain
    ? cat.data.filter(i => isChecked(i.id)).length
    : getProgress(key).done;
  const total = isNonMain
    ? cat.data.length
    : getProgress(key).total;
  const pct = total ? (done / total) * 100 : 0;
  const subtitle = isNonMain ? ' (0%)' : '';

  return `
    <div class="category-card" data-goto="${key}">
      <div class="card-icon">${renderCategoryIcon(key) || cat.icon}</div>
      <div class="card-info">
        <h3>${cat.label}${subtitle}</h3>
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
    ${categoryCard('side-collectibles')}
    ${categoryCard('hunters-journal')}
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
    categories['dreams-trials'].data,
    categories['side-collectibles'].data,
    categories['hunters-journal'].data
  ] = await Promise.all([
    loadJson('data/bosses.json'),
    loadJson('data/charms.json'),
    loadJson('data/collectibles.json'),
    loadJson('data/abilities.json'),
    loadJson('data/dreams-trials.json'),
    loadJson('data/side-collectibles.json'),
    loadJson('data/hunters-journal.json')
  ]);
  updateOverviewCards();
  updateOverallProgress();
  renderAllViews();
  console.log('Hallownest Tracker v1.2 – ready.');
}

init();
function updateOverviewCards() {
  const grid = document.getElementById('category-grid');
  if (!grid) return;

  const order = [
    'bosses',
    'charms',
    'collectibles',
    'abilities',
    'dreams-trials',
    'side-collectibles',
    'hunters-journal'
  ];

  grid.innerHTML = order
    .map((key, idx) => categoryCard(key))
    .join('');

  grid.querySelectorAll('.category-card[data-goto]').forEach((card, idx) => {
    card.style.animationDelay = `${Math.min(idx * 45, 300)}ms`;
    card.classList.remove('card-enter');
    void card.offsetWidth;
    card.classList.add('card-enter');
    card.addEventListener('click', () => setActiveView(card.dataset.goto));
  });
}