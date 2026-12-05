/* ============================================================
   MYKEL — local studio state
   ============================================================ */

const KEY = 'mykel.studio.v1';
const OLD_KEY = 'euphoria.studio.v1';
const UNLOCK_KEY = 'mykel.studio.unlocked';
const OLD_UNLOCK_KEY = 'euphoria.studio.unlocked';
const PASSKEY_HASH = 'fea18660a57c808ce3722a672bcb8a6c0ee4be88f90c35f90939c9b07e1621a7';

export const presets = {
  golden: {
    label: 'Golden Hour',
    tone: 'euphoria',
    palette: {
      bg: '#F7F2EC', bgSoft: '#FBF8F3', surface: '#EFE7DE', ink: '#1E1920', inkSoft: '#5D525C',
      silver: '#8E8294', rose: '#B81D3A', roseDeep: '#8E1226', lilac: '#DCD0E8', blush: '#E8C5CE',
      satin: '#D9A7B0', gold: '#E6C28B', dark: '#16121A', plum: '#2B1F33', cream: '#F7F2EC'
    }
  },
  carrie: {
    label: 'Prom Crimson',
    tone: 'euphoria',
    palette: {
      bg: '#F6E8E4', bgSoft: '#FBF1ED', surface: '#EEDBD7', ink: '#241419', inkSoft: '#6B4B54',
      silver: '#A08088', rose: '#8E1226', roseDeep: '#5F0713', lilac: '#E7C3C6', blush: '#E8A6A0',
      satin: '#D98C93', gold: '#D9A26A', dark: '#1A0B10', plum: '#3A1420', cream: '#F6E8E4'
    }
  },
  lilac: {
    label: 'Twilight Lilac',
    tone: 'euphoria',
    palette: {
      bg: '#F4F0F7', bgSoft: '#FAF7FC', surface: '#E9E2F0', ink: '#211A28', inkSoft: '#5F526B',
      silver: '#9486A2', rose: '#A61E42', roseDeep: '#7E1130', lilac: '#D8C8EA', blush: '#E6C8D8',
      satin: '#D2AFC2', gold: '#D8B98A', dark: '#171220', plum: '#2E2139', cream: '#F4F0F7'
    }
  },
  monochrome: {
    label: 'Archival Mono',
    tone: 'euphoria',
    palette: {
      bg: '#F2F0EB', bgSoft: '#F8F6F2', surface: '#E6E2DA', ink: '#1A1917', inkSoft: '#5B5852',
      silver: '#8B8780', rose: '#7A1B27', roseDeep: '#551018', lilac: '#D8D4CB', blush: '#D9CEC6',
      satin: '#BDB4AA', gold: '#B99A6B', dark: '#141312', plum: '#292622', cream: '#F2F0EB'
    }
  },
  velvet: {
    label: 'Nocturne Velvet',
    tone: 'nocturne',
    palette: {
      bg: '#16121A', bgSoft: '#1B1620', surface: '#221B27', ink: '#F1E8E2', inkSoft: '#C6B8C2',
      silver: '#9A8DA0', rose: '#E04761', roseDeep: '#B81D3A', lilac: '#3B2E48', blush: '#4A2A36',
      satin: '#B98A9B', gold: '#E6C28B', dark: '#16121A', plum: '#2B1F33', cream: '#F1E8E2'
    }
  }
};

export const defaultSections = {
  works: true,
  review: true,
  ideas: true,
  about: true,
  desk: true,
  manuscripts: true
};

export const defaults = {
  version: 2,
  tone: 'euphoria',
  preset: 'golden',
  palette: { ...presets.golden.palette },
  atmosphere: { petals: 34, speed: 1, grain: .045, leak: .55 },
  typography: { base: 19 },
  sections: { ...defaultSections },
  copy: {},
  manuscripts: [],
  workOverrides: {},
  customWorks: [],
  articleOverrides: {},
  customArticles: [],
  ideaOverrides: {},
  customIdeas: [],
  schedule: [],
  profile: {},
  site: {},
  publishedAt: null,
  updatedAt: null
};

function clone(value) { return JSON.parse(JSON.stringify(value)); }

function merge(base, extra) {
  if (!extra || typeof extra !== 'object') return base;
  const out = Array.isArray(base) ? [...base] : { ...base };
  for (const [k, v] of Object.entries(extra)) {
    if (v && typeof v === 'object' && !Array.isArray(v) && base?.[k] && typeof base[k] === 'object') out[k] = merge(base[k], v);
    else out[k] = v;
  }
  return out;
}

let state = load();

function load() {
  try {
    const raw = localStorage.getItem(KEY) || localStorage.getItem(OLD_KEY);
    if (!raw) return clone(defaults);
    const parsed = JSON.parse(raw);
    return merge(clone(defaults), parsed);
  } catch {
    return clone(defaults);
  }
}

let saveTimer = null;
export function save({ immediate = false } = {}) {
  state.updatedAt = new Date().toISOString();
  if (immediate) {
    localStorage.setItem(KEY, JSON.stringify(state));
    window.dispatchEvent(new CustomEvent('studio:change', { detail: { state } }));
    return;
  }
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => save({ immediate: true }), 300);
}

export function getState() { return state; }

export function setState(patch, opts) {
  state = merge(state, patch);
  applySettings();
  save(opts);
  window.dispatchEvent(new CustomEvent('studio:change', { detail: { state } }));
}

export function applySettings() {
  const root = document.documentElement;
  const p = state.palette;
  const vars = {
    '--bg-primary': p.bg, '--bg-soft': p.bgSoft, '--surface': p.surface, '--surface-2': p.surface,
    '--ink': p.ink, '--ink-soft': p.inkSoft, '--silver': p.silver, '--rose': p.rose,
    '--rose-deep': p.roseDeep, '--lilac': p.lilac, '--blush': p.blush, '--satin': p.satin,
    '--gold': p.gold, '--dark': p.dark, '--plum': p.plum, '--cream': p.cream
  };
  for (const [k, v] of Object.entries(vars)) root.style.setProperty(k, v);
  root.style.setProperty('--grain-opacity', String(state.atmosphere.grain));
  root.style.setProperty('--leak-opacity', String(state.atmosphere.leak));
  root.style.setProperty('--petal-density', String(state.atmosphere.petals / 34));
  document.body.style.fontSize = `${state.typography.base}px`;
  root.dataset.tone = state.tone;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', p.bg);
  document.body.classList.toggle('studio-unlocked', isUnlocked());
}

export function applyPreset(key) {
  const preset = presets[key];
  if (!preset) return;
  state.preset = key;
  state.tone = preset.tone;
  state.palette = { ...preset.palette };
  applySettings();
  save();
  window.dispatchEvent(new CustomEvent('studio:change', { detail: { state } }));
}

export function setTone(tone) {
  applyPreset(tone === 'nocturne' ? 'velvet' : 'golden');
}

export function setPalette(key, value) {
  state.palette[key] = value;
  state.preset = 'custom';
  applySettings();
  save();
}

export function setAtmosphere(patch) {
  state.atmosphere = { ...state.atmosphere, ...patch };
  applySettings();
  save();
}

export function setTypeSize(value) {
  state.typography.base = value;
  applySettings();
  save();
}

export function setSection(key, value) {
  state.sections[key] = value;
  save();
  window.dispatchEvent(new CustomEvent('studio:change', { detail: { state } }));
}

export function getCopy(key, fallback) {
  return state.copy[key] ?? fallback;
}

export function setCopy(key, html) {
  state.copy[key] = html;
  save();
}

export function resetCopy() {
  state.copy = {};
  save({ immediate: true });
  window.dispatchEvent(new CustomEvent('studio:change', { detail: { state } }));
}

export function publish() {
  state.publishedAt = new Date().toISOString();
  save({ immediate: true });
}

export function hasUnpublished() {
  if (!state.publishedAt) return true;
  return state.updatedAt && new Date(state.updatedAt) > new Date(state.publishedAt);
}

export function resetAll() {
  state = clone(defaults);
  localStorage.removeItem(KEY);
  localStorage.removeItem(OLD_KEY);
  applySettings();
  window.dispatchEvent(new CustomEvent('studio:change', { detail: { state } }));
}

export function isUnlocked() {
  try {
    return sessionStorage.getItem(UNLOCK_KEY) === 'true' || sessionStorage.getItem(OLD_UNLOCK_KEY) === 'true';
  } catch { return false; }
}

async function sha256(text) {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('');
}

export async function unlock(pass) {
  let hash = '';
  try { hash = await sha256(String(pass).trim()); } catch { return false; }
  if (hash !== PASSKEY_HASH) return false;
  try { sessionStorage.setItem(UNLOCK_KEY, 'true'); } catch {}
  document.body.classList.add('studio-unlocked');
  return true;
}

export function lock() {
  try {
    sessionStorage.removeItem(UNLOCK_KEY);
    sessionStorage.removeItem(OLD_UNLOCK_KEY);
  } catch {}
  document.body.classList.remove('studio-unlocked', 'edit-mode');
  document.querySelector('.edit-mode-banner')?.remove();
}

export function exportState() {
  return JSON.stringify(state, null, 2);
}

export function importState(raw) {
  const parsed = JSON.parse(raw);
  state = merge(clone(defaults), parsed);
  applySettings();
  save({ immediate: true });
  window.dispatchEvent(new CustomEvent('studio:change', { detail: { state } }));
}

/* ------------------------------------------------------------
   Content mutations
   ------------------------------------------------------------ */

export function setWorkOverride(slug, patch) {
  state.workOverrides[slug] = merge(state.workOverrides[slug] || {}, patch);
  save();
  window.dispatchEvent(new CustomEvent('studio:change', { detail: { state } }));
}

export function addCustomWork(work) {
  state.customWorks.push(work);
  save();
  window.dispatchEvent(new CustomEvent('studio:change', { detail: { state } }));
}

export function updateCustomWork(slug, patch) {
  const idx = state.customWorks.findIndex(w => w.slug === slug);
  if (idx === -1) return setWorkOverride(slug, patch);
  state.customWorks[idx] = merge(state.customWorks[idx], patch);
  save();
  window.dispatchEvent(new CustomEvent('studio:change', { detail: { state } }));
}

export function deleteWork(slug) {
  state.customWorks = state.customWorks.filter(w => w.slug !== slug);
  delete state.workOverrides[slug];
  save();
  window.dispatchEvent(new CustomEvent('studio:change', { detail: { state } }));
}

export function addManuscript(meta) {
  state.manuscripts.push(meta);
  save();
  window.dispatchEvent(new CustomEvent('studio:change', { detail: { state } }));
}

export function deleteManuscript(id) {
  state.manuscripts = state.manuscripts.filter(m => m.id !== id);
  save();
  window.dispatchEvent(new CustomEvent('studio:change', { detail: { state } }));
}

export function setIdeaOverride(id, patch) {
  state.ideaOverrides[id] = merge(state.ideaOverrides[id] || {}, patch);
  save();
  window.dispatchEvent(new CustomEvent('studio:change', { detail: { state } }));
}

export function addIdea(idea) {
  state.customIdeas.push(idea);
  save();
  window.dispatchEvent(new CustomEvent('studio:change', { detail: { state } }));
}

export function updateIdea(id, patch) {
  const idx = state.customIdeas.findIndex(i => i.id === id);
  if (idx === -1) return setIdeaOverride(id, patch);
  state.customIdeas[idx] = merge(state.customIdeas[idx], patch);
  save();
  window.dispatchEvent(new CustomEvent('studio:change', { detail: { state } }));
}

export function deleteIdea(id) {
  state.customIdeas = state.customIdeas.filter(i => i.id !== id);
  delete state.ideaOverrides[id];
  save();
  window.dispatchEvent(new CustomEvent('studio:change', { detail: { state } }));
}

export function addArticle(article) {
  state.customArticles.push(article);
  save();
  window.dispatchEvent(new CustomEvent('studio:change', { detail: { state } }));
}

export function updateArticle(slug, patch) {
  const idx = state.customArticles.findIndex(a => a.slug === slug);
  if (idx === -1) {
    state.articleOverrides[slug] = merge(state.articleOverrides[slug] || {}, patch);
  } else {
    state.customArticles[idx] = merge(state.customArticles[idx], patch);
  }
  save();
  window.dispatchEvent(new CustomEvent('studio:change', { detail: { state } }));
}

export function deleteArticle(slug) {
  state.customArticles = state.customArticles.filter(a => a.slug !== slug);
  delete state.articleOverrides[slug];
  save();
  window.dispatchEvent(new CustomEvent('studio:change', { detail: { state } }));
}

export function addSchedule(item) {
  state.schedule.push(item);
  save();
  window.dispatchEvent(new CustomEvent('studio:change', { detail: { state } }));
}

export function deleteSchedule(id) {
  state.schedule = state.schedule.filter(s => s.id !== id);
  save();
  window.dispatchEvent(new CustomEvent('studio:change', { detail: { state } }));
}

export function setProfile(patch) {
  state.profile = merge(state.profile || {}, patch);
  save();
  window.dispatchEvent(new CustomEvent('studio:change', { detail: { state } }));
}

export function setSite(patch) {
  state.site = merge(state.site || {}, patch);
  save();
  window.dispatchEvent(new CustomEvent('studio:change', { detail: { state } }));
}

applySettings();
