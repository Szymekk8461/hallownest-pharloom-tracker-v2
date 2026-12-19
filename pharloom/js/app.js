// Pharloom Tracker – Core App Logic (v1.2 – 107% Completion Cap, Exact Item % Marks, PNG Icons, Mobile Drawer, Side Collectibles & Hunter's Journal)
// Progress & layout preferences are stored in localStorage

const STORAGE_KEY = 'pharloom-tracker';
const COMPLETION_CAP = 107;
const QUEST_POINTS_GOAL = 17;
const DATA_BASE = 'data';

let state = {
  currentProfile: 'default',
  displayMode: 'list', // 'list' | 'grid' | 'compact'
  profiles: {
    default: { name: 'You', checked: {} }
  }
};

const CATEGORY_ICONS = {
  bosses: {
    image: 'assets/category-icons/Lace.png',
    fallback: '⚔'
  },
  charms: {
    image: 'assets/category-icons/Cogfly.png',
    fallback: '◇'
  },
  collectibles: {
    image: 'assets/category-icons/Mask_Shard.png',
    fallback: '●'
  },
  abilities: {
    image: 'assets/category-icons/Deep_Memory_Prompt.png',
    fallback: '↑'
  },
  'dreams-trials': {
    image: 'assets/category-icons/Wayfarer_Quest_Icon.png',
    fallback: '✦'
  },
  'side-collectibles': {
    image: 'assets/category-icons/Rosary_String.png',
    fallback: '🥚'
  },
  'hunters-journal': {
    image: "assets/category-icons/Hunter's_Memento.png",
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
  'Rancid Egg': 'assets/side-collectibles/Rancid_Egg.png',
  "Wanderer's Journal": "assets/side-collectibles/Wanderer's_Journal.png",
  'Hallownest Seal': 'assets/side-collectibles/Hallownest_Seal.png',
  "King's Idol": "assets/side-collectibles/King's_Idol.png",
  'Arcane Egg': 'assets/side-collectibles/Arcane_Egg.png'
};

const JOURNAL_DIR = 'assets/hunters-journal/';

const HUNTERS_JOURNAL_IMAGES = {
  ss_hj_mossgrub: 'Mossgrub.png',
  ss_hj_massive_mossgrub: 'Massive_Mossgrub.png',
  ss_hj_mossmir: 'Mossmir.png',
  ss_hj_moss_mother: 'Moss_Mother.png',
  ss_hj_aknid: 'Aknid.png',
  ss_hj_skull_scuttler: 'Skull_Scuttler.png',
  ss_hj_skullwing: 'Skullwing.png',
  ss_hj_skull_brute: 'Skull_Brute.png',
  ss_hj_skull_tyrant: 'Skull_Tyrant.png',
  ss_hj_kilik: 'Kilik.png',
  ss_hj_beastfly: 'Beastfly.png',
  ss_hj_savage_beastfly: 'Savage_Beastfly.png',
  ss_hj_caranid: 'Caranid.png',
  ss_hj_vicious_caranid: 'Vicious_Caranid.png',
  ss_hj_hardbone_hopper: 'Hardbone_Hopper.png',
  ss_hj_hardbone_elder: 'Hardbone_Elder.png',
  ss_hj_tarmite: 'Tarmite.png',
  ss_hj_mawling: 'Mawling.png',
  ss_hj_marrowmaw: 'Marrowmaw.png',
  ss_hj_hoker: 'Hoker.png',
  ss_hj_flintbeetle: 'Flintbeetle.png',
  ss_hj_rhinogrund: 'Rhinogrund.png',
  ss_hj_gromling: 'Gromling.png',
  ss_hj_grom: 'Grom.png',
  ss_hj_bell_beast: 'Bell_Beast.png',
  ss_hj_pilgrim_groveller: 'Pilgrim_Groveller.png',
  ss_hj_pilgrim_pouncer: 'Pilgrim_Pouncer.png',
  ss_hj_pilgrim_hornfly: 'Pilgrim_Hornfly.png',
  ss_hj_pilgrim_hulk: 'Pilgrim_Hulk.png',
  ss_hj_pilgrim_bellbearer: 'Pilgrim_Bellbearer.png',
  ss_hj_winged_pilgrim: 'Winged_Pilgrim.png',
  ss_hj_elder_pilgrim: 'Elder_Pilgrim.png',
  ss_hj_winged_pilgrim_bellbearer: 'Winged_Pilgrim_Bellbearer.png',
  ss_hj_pilgrim_hiker: 'Pilgrim_Hiker.png',
  ss_hj_pilgrim_guide: 'Pilgrim_Guide.png',
  ss_hj_overgrown_pilgrim: 'Overgrown_Pilgrim.png',
  ss_hj_covetous_pilgrim: 'Covetous_Pilgrim.png',
  ss_hj_snitchfly: 'Snitchfly.png',
  ss_hj_lavalug: 'Lavalug.png',
  ss_hj_lavalarga: 'Lavalarga.png',
  ss_hj_smelt_shoveller: 'Smelt_Shoveller.png',
  ss_hj_flintstone_flyer: 'Flintstone_Flyer.png',
  ss_hj_flintflame_flyer: 'Flintflame_Flyer.png',
  ss_hj_smokerock_sifter: 'Smokerock_Sifter.png',
  ss_hj_deep_diver: 'Deep_Diver.png',
  ss_hj_forebrothers_signis_gron: 'Forebrothers_Signis_&_Gron.png',
  ss_hj_cragglite: 'Cragglite.png',
  ss_hj_craggler: 'Craggler.png',
  ss_hj_brushflit: 'Brushflit.png',
  ss_hj_fertid: 'Fertid.png',
  ss_hj_flapping_fertid: 'Flapping_Fertid.png',
  ss_hj_fourth_chorus: 'Fourth_Chorus.png',
  ss_hj_skarrlid: 'Skarrlid.png',
  ss_hj_skarrwing: 'Skarrwing.png',
  ss_hj_skarr_scout: 'Skarr_Scout.png',
  ss_hj_skarr_stalker: 'Skarr_Stalker.png',
  ss_hj_spear_skarr: 'Spear_Skarr.png',
  ss_hj_skarrgard: 'Skarrgard.png',
  ss_hj_gurr_the_outcast: 'Gurr_the_Outcast.png',
  ss_hj_last_claw: 'Last_Claw.png',
  ss_hj_skarrsinger_karmelita: 'Skarrsinger_Karmelita.png',
  ss_hj_mite: 'Mite.png',
  ss_hj_fluttermite: 'Fluttermite.png',
  ss_hj_mitemother: 'Mitemother.png',
  ss_hj_dreg_catcher: 'Dreg_Catcher.png',
  ss_hj_silk_snipper: 'Silk_Snipper.png',
  ss_hj_thread_raker: 'Thread_Raker.png',
  ss_hj_moorwing: 'Moorwing.png',
  ss_hj_wisp: 'Wisp.png',
  ss_hj_burning_bug: 'Burning_Bug.png',
  ss_hj_father_of_the_flame: 'Father_of_the_Flame.png',
  ss_hj_craw: 'Craw.png',
  ss_hj_tallcraw: 'Tallcraw.png',
  ss_hj_squatcraw: 'Squatcraw.png',
  ss_hj_craw_juror: 'Craw_Juror.png',
  ss_hj_tallcraw_juror: 'Tallcraw_Juror.png',
  ss_hj_squatcraw_juror: 'Squatcraw_Juror.png',
  ss_hj_crawfather: 'Crawfather.png',
  ss_hj_muckmaggot: 'Muckmaggot.png',
  ss_hj_slubberlug: 'Slubberlug.png',
  ss_hj_muckroach: 'Muckroach.png',
  ss_hj_bloatroach: 'Bloatroach.png',
  ss_hj_roachcatcher: 'Roachcatcher.png',
  ss_hj_roachfeeder: 'Roachfeeder.png',
  ss_hj_roachkeeper: 'Roachkeeper.png',
  ss_hj_roachserver: 'Roachserver.png',
  ss_hj_disgraced_chef_lugoli: 'Disgraced_Chef_Lugoli.png',
  ss_hj_wraith: 'Wraith.png',
  ss_hj_mothleaf_lagnia: 'Mothleaf_Lagnia.png',
  ss_hj_miremite: 'Miremite.png',
  ss_hj_swamp_squit: 'Swamp_Squit.png',
  ss_hj_spit_squit: 'Spit_Squit.png',
  ss_hj_stilkin: 'Stilkin.png',
  ss_hj_stilkin_trapper: 'Stilkin_Trapper.png',
  ss_hj_groal_the_great: 'Groal_the_Great.png',
  ss_hj_barnak: 'Barnak.png',
  ss_hj_ductsucker: 'Ductsucker.png',
  ss_hj_pond_skipper: 'Pond_Skipper.png',
  ss_hj_pondcatcher: 'Pondcatcher.png',
  ss_hj_shellwood_gnat: 'Shellwood_Gnat.png',
  ss_hj_wood_wasp: 'Wood_Wasp.png',
  ss_hj_splinter: 'Splinter.png',
  ss_hj_splinterhorn: 'Splinterhorn.png',
  ss_hj_splinterbark: 'Splinterbark.png',
  ss_hj_sister_splinter: 'Sister_Splinter.png',
  ss_hj_phacia: 'Phacia.png',
  ss_hj_pollenica: 'Pollenica.png',
  ss_hj_gahlia: 'Gahlia.png',
  ss_hj_shrine_guardian_seth: 'Shrine_Guardian_Seth.png',
  ss_hj_nyleth: 'Nyleth.png',
  ss_hj_furm: 'Furm.png',
  ss_hj_winged_furm: 'Winged_Furm.png',
  ss_hj_pharlid: 'Pharlid.png',
  ss_hj_pharlid_diver: 'Pharlid_Diver.png',
  ss_hj_shardillard: 'Shardillard.png',
  ss_hj_sandcarver: 'Sandcarver.png',
  ss_hj_squirrm: 'Squirrm.png',
  ss_hj_judge: 'Judge.png',
  ss_hj_last_judge: 'Last_Judge.png',
  ss_hj_coral_furm: 'Coral_Furm.png',
  ss_hj_driznit: 'Driznit.png',
  ss_hj_driznarga: 'Driznarga.png',
  ss_hj_pokenabbin: 'Pokenabbin.png',
  ss_hj_conchfly: 'Conchfly.png',
  ss_hj_great_conchflies: 'Great_Conchflies.png',
  ss_hj_crustcrawler: 'Crustcrawler.png',
  ss_hj_crustcrag: 'Crustcrag.png',
  ss_hj_kai: 'Kai.png',
  ss_hj_spinebeak_kai: 'Spinebeak_Kai.png',
  ss_hj_steelspine_kai: 'Steelspine_Kai.png',
  ss_hj_yuma: 'Yuma.png',
  ss_hj_yumama: 'Yumama.png',
  ss_hj_karaka: 'Karaka.png',
  ss_hj_kakri: 'Kakri.png',
  ss_hj_yago: 'Yago.png',
  ss_hj_karak_gor: 'Karak_Gor.png',
  ss_hj_alita: 'Alita.png',
  ss_hj_corrcrust_karaka: 'Corrcrust_Karaka.png',
  ss_hj_crust_king_khann: 'Crust_King_Khann.png',
  ss_hj_watcher_at_the_edge: 'Watcher_at_the_Edge.png',
  ss_hj_voltvyrm: 'Voltvyrm.png',
  ss_hj_drapefly: 'Drapefly.png',
  ss_hj_drapelord: 'Drapelord.png',
  ss_hj_drapemite: 'Drapemite.png',
  ss_hj_giant_drapemite: 'Giant_Drapemite.png',
  ss_hj_underworker: 'Underworker.png',
  ss_hj_underscrub: 'Underscrub.png',
  ss_hj_undersweep: 'Undersweep.png',
  ss_hj_underpoke: 'Underpoke.png',
  ss_hj_underloft: 'Underloft.png',
  ss_hj_undercrank: 'Undercrank.png',
  ss_hj_envoy: 'Envoy.png',
  ss_hj_choir_pouncer: 'Choir_Pouncer.png',
  ss_hj_choir_hornhead: 'Choir_Hornhead.png',
  ss_hj_choir_bellbearer: 'Choir_Bellbearer.png',
  ss_hj_choir_flyer: 'Choir_Flyer.png',
  ss_hj_choir_elder: 'Choir_Elder.png',
  ss_hj_choristor: 'Choristor.png',
  ss_hj_reed: 'Reed.png',
  ss_hj_grand_reed: 'Grand_Reed.png',
  ss_hj_choir_clapper: 'Choir_Clapper.png',
  ss_hj_clawmaiden: 'Clawmaiden.png',
  ss_hj_memoria: 'Memoria.png',
  ss_hj_minister: 'Minister.png',
  ss_hj_maestro: 'Maestro.png',
  ss_hj_second_sentinel: 'Second_Sentinel.png',
  ss_hj_dreg_husk: 'Dreg_Husk.png',
  ss_hj_dregwheel: 'Dregwheel.png',
  ss_hj_surgeon: 'Surgeon.png',
  ss_hj_mortician: 'Mortician.png',
  ss_hj_the_unravelled: 'The_Unravelled.png',
  ss_hj_cogwork_underfly: 'Cogwork_Underfly.png',
  ss_hj_cogwork_hauler: 'Cogwork_Hauler.png',
  ss_hj_cogwork_crawler: 'Cogwork_Crawler.png',
  ss_hj_cogworker: 'Cogworker.png',
  ss_hj_cogwork_spine: 'Cogwork_Spine.png',
  ss_hj_cogwork_choirbug: 'Cogwork_Choirbug.png',
  ss_hj_cogwork_cleanser: 'Cogwork_Cleanser.png',
  ss_hj_cogwork_defender: 'Cogwork_Defender.png',
  ss_hj_cogwork_clapper: 'Cogwork_Clapper.png',
  ss_hj_cogwork_dancers: 'Cogwork_Dancers.png',
  ss_hj_vaultborn: 'Vaultborn.png',
  ss_hj_lampbearer: 'Lampbearer.png',
  ss_hj_scrollreader: 'Scrollreader.png',
  ss_hj_vaultkeeper: 'Vaultkeeper.png',
  ss_hj_trobbio: 'Trobbio.png',
  ss_hj_tormented_trobbio: 'Tormented_Trobbio.png',
  ss_hj_penitent: 'Penitent.png',
  ss_hj_puny_penitent: 'Puny_Penitent.png',
  ss_hj_freshfly: 'Freshfly.png',
  ss_hj_scabfly: 'Scabfly.png',
  ss_hj_guardfly: 'Guardfly.png',
  ss_hj_wardenfly: 'Wardenfly.png',
  ss_hj_broodmother: 'Broodmother.png',
  ss_hj_driftlin: 'Driftlin.png',
  ss_hj_mnemonid: 'Mnemonid.png',
  ss_hj_mnemonord: 'Mnemonord.png',
  ss_hj_servitor_ignim: 'Servitor_Ignim.png',
  ss_hj_servitor_boran: 'Servitor_Boran.png',
  ss_hj_winged_lifeseed: 'Winged_Lifeseed.png',
  ss_hj_plasmid: 'Plasmid.png',
  ss_hj_plasmidas: 'Plasmidas.png',
  ss_hj_plasmified_zango: 'Plasmified_Zango.png',
  ss_hj_leaf_glider: 'Leaf_Glider.png',
  ss_hj_leaf_roller: 'Leaf_Roller.png',
  ss_hj_pendra: 'Pendra.png',
  ss_hj_pendragor: 'Pendragor.png',
  ss_hj_nuphar: 'Nuphar.png',
  ss_hj_cloverstag: 'Cloverstag.png',
  ss_hj_palestag: 'Palestag.png',
  ss_hj_kindanir: 'Kindanir.png',
  ss_hj_verdanir: 'Verdanir.png',
  ss_hj_escalion: 'Escalion.png',
  ss_hj_clover_dancers: 'Clover_Dancers.png',
  ss_hj_shadow_creeper: 'Shadow_Creeper.png',
  ss_hj_shadow_charger: 'Shadow_Charger.png',
  ss_hj_gloomsac: 'Gloomsac.png',
  ss_hj_gargant_gloom: 'Gargant_Gloom.png',
  ss_hj_void_tendrils: 'Void_Tendrils.png',
  ss_hj_void_mass: 'Void_Mass.png',
  ss_hj_summoned_saviour: 'Summoned_Saviour.png',
  ss_hj_wingmould: 'Wingmould.png',
  ss_hj_garpid: 'Garpid.png',
  ss_hj_imoba: 'Imoba.png',
  ss_hj_skrill: 'Skrill.png',
  ss_hj_bell_eater: 'Bell_Eater.png',
  ss_hj_huge_flea: 'Huge_Flea.png',
  ss_hj_shakra: 'Shakra.png',
  ss_hj_garmond_and_zaza: 'Garmond_and_Zaza.png',
  ss_hj_lost_garmond: 'Lost_Garmond.png',
  ss_hj_pinstress: 'Pinstress.png',
  ss_hj_widow: 'Widow.png',
  ss_hj_first_sinner: 'First_Sinner.png',
  ss_hj_phantom: 'Phantom.png',
  ss_hj_lace: 'Lace.png',
  ss_hj_grand_mother_silk: 'Grand_Mother_Silk.png',
  ss_hj_lost_lace: 'Lost_Lace.png',
  ss_hj_squib: 'Squib.png',
  ss_hj_kuttler: 'Kuttler.png',
  ss_hj_saltspore: 'Saltspore.png',
  ss_hj_groll: 'Groll.png',
  ss_hj_heavy_groll: 'Heavy_Groll.png',
  ss_hj_abersham_the_insatiable: 'Abersham_the_Insatiable.png',
  ss_hj_gust_clam: 'Gust_Clam.png',
  ss_hj_clambeast: 'Clambeast.png',
  ss_hj_flinnskipper: 'Flinnskipper.png',
  ss_hj_hook_hermit: 'Hook_Hermit.png',
  ss_hj_harpoon_hermit: 'Harpoon_Hermit.png',
  ss_hj_winged_hermit: 'Winged_Hermit.png',
  ss_hj_scourer_hookswain: 'Scourer_Hookswain.png',
  ss_hj_scourer_rigfly: 'Scourer_Rigfly.png',
  ss_hj_scourer_cannoneer: 'Scourer_Cannoneer.png',
  ss_hj_scourer_breacher: 'Scourer_Breacher.png',
  ss_hj_scourer_pinchclaw: 'Scourer_Pinchclaw.png',
  ss_hj_scourer_bosun: 'Scourer_Bosun.png',
  ss_hj_captain_blueblood: 'Captain_Blueblood.png',
  ss_hj_greensquib: 'Greensquib.png',
  ss_hj_laola: 'Laola.png',
  ss_hj_laomuu: 'Laomuu.png',
  ss_hj_dreadclaw: 'Dreadclaw.png',
  ss_hj_creeping_tokk: 'Creeping_Tokk.png',
  ss_hj_stalking_tokk: 'Stalking_Tokk.png',
  ss_hj_plasmified_kuttler: 'Plasmified_Kuttler.png',
  ss_hj_plasmalax: 'Plasmalax.png',
  ss_hj_plasmidia: 'Plasmidia.png'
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
const mapFrame = document.getElementById('pharloom-map-frame') || document.getElementById('hallownest-map-frame');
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
  charms:              { label: 'Crests & Tools',   icon: '◇', noun: 'items',        listEl: charmsListEl,           data: [], area: 'all', type: 'all', status: 'all', sortByArea: false },
  collectibles:        { label: 'Collectibles',     icon: '●', noun: 'collectibles', listEl: collectiblesListEl,     data: [], area: 'all', type: 'all', status: 'all', sortByArea: false },
  abilities:           { label: 'Abilities & Skills', icon: '↑', noun: 'abilities',  listEl: abilitiesListEl,        data: [], area: 'all', type: 'all', status: 'all', sortByArea: false },
  'dreams-trials':     { label: 'Wishes & Trials',  icon: '✦', noun: 'challenges',   listEl: dreamsTrialsListEl,     data: [], area: 'all', type: 'all', status: 'all', sortByArea: false },
  'side-collectibles': { label: 'Side Collectibles', icon: '🥚', noun: 'side items',   listEl: sideCollectiblesListEl, data: [], area: 'all', type: 'all', status: 'all', sortByArea: false },
  'hunters-journal':   { label: "Hunter's Journal", icon: '📖', noun: 'entries',      listEl: huntersJournalListEl,   data: [], area: 'all', type: 'all', status: 'all', sortByArea: false }
};

function countsFor112(item) {
  return item.countsFor112 !== false;
}

function getItemPercentValue(item) {
  if (!countsFor112(item)) return 0;
  if (typeof item.percent === 'number') return item.percent;
  return 1;
}

function getProgress(key) {
  const counting = categories[key].data.filter(countsFor112);
  const done = counting.filter(i => isChecked(i.id)).length;
  return { done, total: counting.length };
}

function getCollectibles112Percent() {
  return categories.collectibles.data
    .filter(item => countsFor112(item) && isChecked(item.id))
    .reduce((sum, item) => sum + getItemPercentValue(item), 0);
}

function getCategoryPercent(key) {
  if (NON_112_CATEGORIES.has(key)) return 0;
  if (key === 'collectibles') return getCollectibles112Percent();
  return categories[key].data
    .filter(item => countsFor112(item) && isChecked(item.id))
    .reduce((sum, item) => sum + getItemPercentValue(item), 0);
}

// ----- Wishes Quest Points Helpers -----
function getQuestPointsEarned() {
  const wishData = categories['dreams-trials']?.data || [];
  return wishData
    .filter(item => isChecked(item.id) && typeof item.questPoints === 'number')
    .reduce((sum, item) => sum + item.questPoints, 0);
}

function getQuestPointsTotal() {
  const wishData = categories['dreams-trials']?.data || [];
  return wishData
    .filter(item => typeof item.questPoints === 'number')
    .reduce((sum, item) => sum + item.questPoints, 0);
}

function formatQuestPoints(num) {
  return Number.isInteger(num) ? String(num) : num.toFixed(1).replace(/\.0$/, '');
}

function renderWishesQuestPointsBanner(container) {
  if (!container) return;
  const earned = getQuestPointsEarned();
  const total = getQuestPointsTotal();
  const remaining = Math.max(QUEST_POINTS_GOAL - earned, 0);
  const statusText = earned >= QUEST_POINTS_GOAL
    ? 'Silk and Soul threshold met'
    : `${formatQuestPoints(remaining)} more needed for Silk and Soul`;

  const existing = container.querySelector('.qp-summary-banner');
  if (existing) existing.remove();

  const banner = document.createElement('div');
  banner.className = 'qp-summary-banner';
  banner.innerHTML = `
    <strong>Quest Points:</strong> ${formatQuestPoints(earned)} / ${QUEST_POINTS_GOAL}+ QP
    <span>(${statusText} · ${formatQuestPoints(total)} QP total)</span>
  `;

  const listHeader = container.querySelector('.list-header');
  if (listHeader) listHeader.after(banner);
  else container.prepend(banner);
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
    ? `${list.filter(i => isChecked(i.id)).length} / ${cat.data.length} collected (0% toward ${COMPLETION_CAP}%) · showing ${list.length} of ${cat.data.length} ${cat.noun}`
    : `${done} / ${total} for ${COMPLETION_CAP}% (+${earnedPct}% earned) · showing ${list.length} of ${cat.data.length} ${cat.noun}`;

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
        ${hasBadge && !isNon112 ? `<button class="filter-btn ${cat.status==='112'?'active':''}" data-status="112">${COMPLETION_CAP}% only</button>` : ''}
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
      if (key === 'dreams-trials') {
        renderWishesQuestPointsBanner(cat.listEl);
      }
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
      if (key === 'dreams-trials') {
        renderWishesQuestPointsBanner(cat.listEl);
      }
    });
  });

  cat.listEl.querySelector('[data-role="type"]')?.addEventListener('change', (e) => {
    cat.type = e.target.value;
    renderChecklist(key);
    if (key === 'dreams-trials') {
      renderWishesQuestPointsBanner(cat.listEl);
    }
  });

  cat.listEl.querySelector('[data-role="area"]')?.addEventListener('change', (e) => {
    cat.area = e.target.value;
    renderChecklist(key);
    if (key === 'dreams-trials') {
      renderWishesQuestPointsBanner(cat.listEl);
    }
  });

  cat.listEl.querySelector('[data-role="sort"]')?.addEventListener('click', () => {
    cat.sortByArea = !cat.sortByArea;
    renderChecklist(key);
    if (key === 'dreams-trials') {
      renderWishesQuestPointsBanner(cat.listEl);
    }
  });
}

function renderBosses() { renderChecklist('bosses'); }
function renderCharms() { renderChecklist('charms'); }
function renderCollectibles() { renderChecklist('collectibles'); }
function renderAbilities() { renderChecklist('abilities'); }
function renderDreamsTrials() {
  renderChecklist('dreams-trials');
  renderWishesQuestPointsBanner(categories['dreams-trials']?.listEl);
}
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
  const rawPercent =
    getCategoryPercent('bosses') +
    getCategoryPercent('charms') +
    getCategoryPercent('collectibles') +
    getCategoryPercent('abilities') +
    getCategoryPercent('dreams-trials');
  const percent = Math.min(Math.round(rawPercent), COMPLETION_CAP);

  if (overallPercentEl) overallPercentEl.textContent = `${percent}%`;
  if (overallFillEl) overallFillEl.style.width = `${Math.min((percent / COMPLETION_CAP) * 100, 100)}%`;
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
  a.download = `pharloom-tracker-${state.currentProfile}.json`;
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
    loadJson(`${DATA_BASE}/bosses.json`),
    loadJson(`${DATA_BASE}/charms.json`),
    loadJson(`${DATA_BASE}/collectibles.json`),
    loadJson(`${DATA_BASE}/abilities.json`),
    loadJson(`${DATA_BASE}/dreams-trials.json`),
    loadJson(`${DATA_BASE}/side-collectibles.json`),
    loadJson(`${DATA_BASE}/hunters-journal.json`)
  ]);
  updateOverviewCards();
  updateOverallProgress();
  renderAllViews();
  console.log('Pharloom Tracker v1.2 – ready.');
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