/* ============================================================
   MYKEL — live studio chrome
   ============================================================ */

import {
  getState, setPalette, setAtmosphere, setTypeSize, setSection, applyPreset,
  presets, publish, lock, hasUnpublished, resetCopy, resetAll, exportState,
  isUnlocked
} from './store.js';
import { qs, qsa, toast, debounce, download } from './utils.js';
import { syncStudioChrome } from './ui.js';

let editMode = false;
let previewMode = false;
let saveIndicator = null;

export function initStudio() {
  const dock = qs('#studio-dock');
  const drawer = qs('#studio-drawer');
  if (!dock) return;

  dock.addEventListener('click', e => {
    const btn = e.target.closest('[data-studio]');
    if (!btn) return;
    action(btn.dataset.studio);
  });

  qs('#drawer-close')?.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && drawer?.classList.contains('open')) closeDrawer();
    if (e.key === 'Escape' && editMode) toggleEdit(false);
  });

  window.addEventListener('studio:action', e => action(e.detail));
  window.addEventListener('studio:change', () => {
    syncStudioChrome();
    updateDockState();
  });

  document.addEventListener('input', e => {
    if (!editMode) return;
    const el = e.target.closest('[data-edit]');
    if (!el) return;
    queueSave(el);
  }, true);
  document.addEventListener('blur', e => {
    if (!editMode) return;
    const el = e.target.closest?.('[data-edit]');
    if (el) saveEditable(el);
  }, true);

  if (isUnlocked()) {
    document.body.classList.add('studio-unlocked');
    dock.hidden = false;
  }
  updateDockState();
}

export function refreshEditable() {
  if (!editMode) return;
  qsa('[data-edit]').forEach(el => {
    el.contentEditable = 'true';
    el.spellcheck = false;
  });
  ensureBanner();
}

function action(name) {
  switch (name) {
    case 'edit': toggleEdit(); break;
    case 'theme': openDrawer('theme'); break;
    case 'content': openDrawer('content'); break;
    case 'preview': togglePreview(); break;
    case 'publish': doPublish(); break;
    case 'exit': doExit(); break;
    case 'export': doExport(); break;
    default: break;
  }
}

function toggleEdit(force) {
  if (!document.body.classList.contains('studio-unlocked')) return;
  editMode = force ?? !editMode;
  document.body.classList.toggle('edit-mode', editMode);
  qsa('[data-edit]').forEach(el => {
    el.contentEditable = editMode ? 'true' : 'false';
    el.spellcheck = false;
  });
  const btn = qs('[data-studio="edit"]');
  btn?.classList.toggle('active', editMode);
  updateDockState();
  if (editMode) {
    ensureBanner();
    toast('Edit mode on. Click any dashed text to rewrite it.', { tone: 'rose' });
  } else {
    qs('.edit-mode-banner')?.remove();
    toast('Edit mode off.', { duration: 1600 });
  }
}

function ensureBanner() {
  if (qs('.edit-mode-banner')) return;
  const banner = document.createElement('div');
  banner.className = 'edit-mode-banner';
  banner.textContent = 'LIVE EDITING / CLICK TEXT TO CHANGE / ESC TO EXIT';
  document.body.appendChild(banner);
}

const queueSave = debounce(el => saveEditable(el), 650);

function saveEditable(el) {
  const key = el.dataset.edit;
  if (!key) return;
  // Imported lazily to keep the dock lightweight.
  import('./store.js').then(({ setCopy }) => {
    setCopy(key, el.innerHTML);
    setIndicator('SAVED');
  });
}

function setIndicator(text) {
  const el = qs('#dock-state');
  if (!el) return;
  el.textContent = text;
  clearTimeout(saveIndicator);
  saveIndicator = setTimeout(updateDockState, 1800);
}

function updateDockState() {
  const el = qs('#dock-state');
  if (!el) return;
  if (editMode) el.textContent = 'EDITING';
  else if (!getState().publishedAt) el.textContent = 'LOCAL DRAFT';
  else if (hasUnpublished()) el.textContent = 'UNPUBLISHED';
  else el.textContent = 'DRAFT SAVED';
}

function togglePreview() {
  if (!document.body.classList.contains('studio-unlocked')) return;
  previewMode = !previewMode;
  if (previewMode && editMode) toggleEdit(false);
  document.body.classList.toggle('studio-preview', previewMode);
  qs('[data-studio="preview"]')?.classList.toggle('active', previewMode);
  toast(previewMode ? 'Previewing as a visitor. Private entries are hidden.' : 'Studio view restored.', { duration: 2000 });
}

function doPublish() {
  publish();
  updateDockState();
  setIndicator('PUBLISHED');
  toast('Published locally. The archive is up to date on this device.', { tone: 'rose', duration: 3200 });
}

function doExit() {
  lock();
  editMode = false;
  previewMode = false;
  document.body.classList.remove('edit-mode', 'studio-preview');
  qs('.edit-mode-banner')?.remove();
  closeDrawer();
  syncStudioChrome();
  toast('Studio locked. The archive is public again.', { duration: 2200 });
}

function doExport() {
  download('mykel-mizuno-studio.json', exportState());
  toast('Studio state exported.', { tone: 'rose' });
}

function openDrawer(kind) {
  const drawer = qs('#studio-drawer');
  const title = qs('#drawer-title');
  const body = qs('#drawer-body');
  if (!drawer || !body) return;
  if (title) title.textContent = kind === 'theme' ? 'Theme & vibe' : 'Sections & copy';
  body.innerHTML = kind === 'theme' ? themeHTML() : contentHTML();
  drawer.hidden = false;
  requestAnimationFrame(() => drawer.classList.add('open'));
  bindDrawer(kind);
  document.body.classList.add('no-scroll');
}

function closeDrawer() {
  const drawer = qs('#studio-drawer');
  if (!drawer) return;
  drawer.classList.remove('open');
  setTimeout(() => { drawer.hidden = true; }, 450);
  document.body.classList.remove('no-scroll');
}

function themeHTML() {
  const s = getState();
  const p = s.palette;
  return `
    <div class="studio-group">
      <h3>Saved moods</h3>
      <div class="preset-grid">
        ${Object.entries(presets).map(([key, preset]) => `<button class="preset-btn" type="button" data-preset="${key}">
          <span class="swatches"><i style="background:${preset.palette.bg}"></i><i style="background:${preset.palette.rose}"></i><i style="background:${preset.palette.lilac}"></i></span>
          ${preset.label}
        </button>`).join('')}
      </div>
    </div>
    <div class="studio-group">
      <h3>Palette</h3>
      ${[
        ['bg', 'Background'], ['bgSoft', 'Paper'], ['surface', 'Surface'],
        ['rose', 'Euphoria rose'], ['lilac', 'Lilac glow'], ['ink', 'Ink']
      ].map(([key, label]) => `<div class="studio-row">
        <label>${label}</label>
        <input type="color" data-palette="${key}" value="${p[key]}">
      </div>`).join('')}
    </div>
    <div class="studio-group">
      <h3>Atmosphere</h3>
      <div class="studio-row"><label>Petals</label><input type="range" min="0" max="60" step="1" data-atmo="petals" value="${s.atmosphere.petals}"><output>${s.atmosphere.petals}</output></div>
      <div class="studio-row"><label>Drift speed</label><input type="range" min="0.3" max="2.4" step="0.1" data-atmo="speed" value="${s.atmosphere.speed}"><output>${s.atmosphere.speed}×</output></div>
      <div class="studio-row"><label>Film grain</label><input type="range" min="0" max="0.12" step="0.005" data-atmo="grain" value="${s.atmosphere.grain}"><output>${Math.round(s.atmosphere.grain * 100)}%</output></div>
      <div class="studio-row"><label>Light leak</label><input type="range" min="0" max="1" step="0.05" data-atmo="leak" value="${s.atmosphere.leak}"><output>${Math.round(s.atmosphere.leak * 100)}%</output></div>
    </div>
    <div class="studio-group">
      <h3>Typography</h3>
      <div class="studio-row"><label>Reading size</label><input type="range" min="16" max="23" step="1" data-type-size value="${s.typography.base}"><output>${s.typography.base}px</output></div>
      <p class="studio-note">Display: Cormorant Garamond. Metadata: IBM Plex Mono. The pairing is fixed in this prototype.</p>
    </div>
    <div class="studio-group">
      <h3>Section visibility</h3>
      ${[
        ['works', 'Selected works'], ['review', 'The Review'], ['ideas', 'Idea vault'],
        ['about', 'About teaser'], ['desk', 'Currently on the desk']
      ].map(([key, label]) => `<div class="studio-row"><label>${label}</label><button type="button" class="toggle ${s.sections[key] ? 'on' : ''}" data-section="${key}" aria-label="Toggle ${label}"></button></div>`).join('')}
    </div>
    <div class="studio-group">
      <h3>Publishing</h3>
      <button class="studio-action primary" type="button" data-drawer-action="publish">Publish snapshot</button>
      <button class="studio-action" type="button" data-drawer-action="export">Export state JSON</button>
      <button class="studio-action danger" type="button" data-drawer-action="reset-copy">Reset all copy</button>
      <button class="studio-action danger" type="button" data-drawer-action="reset-all">Reset the entire studio</button>
      <p class="studio-note" style="margin-top:12px">State key: euphoria.studio.v1<br>Everything is local to this browser.</p>
    </div>`;
}

function contentHTML() {
  const s = getState();
  return `
    <div class="studio-group">
      <h3>Sections</h3>
      ${[
        ['works', 'Selected works'], ['review', 'The Review'], ['ideas', 'Idea vault'],
        ['about', 'About teaser'], ['desk', 'Currently on the desk']
      ].map(([key, label]) => `<div class="studio-row"><label>${label}</label><button type="button" class="toggle ${s.sections[key] ? 'on' : ''}" data-section="${key}" aria-label="Toggle ${label}"></button></div>`).join('')}
    </div>
    <div class="studio-group">
      <h3>Live copy</h3>
      <p class="studio-note">Turn on edit mode, then click any dashed text on the live page. Changes save to this browser automatically.</p>
      <button class="studio-action primary" type="button" data-drawer-action="edit">Toggle edit mode</button>
    </div>
    <div class="studio-group">
      <h3>Danger zone</h3>
      <button class="studio-action danger" type="button" data-drawer-action="reset-copy">Reset all copy overrides</button>
      <button class="studio-action danger" type="button" data-drawer-action="reset-all">Reset palette, atmosphere &amp; copy</button>
    </div>`;
}

function bindDrawer(kind) {
  const body = qs('#drawer-body');
  if (!body) return;

  body.querySelectorAll('[data-preset]').forEach(btn => {
    btn.addEventListener('click', () => {
      applyPreset(btn.dataset.preset);
      body.innerHTML = themeHTML();
      bindDrawer('theme');
      toast(`${presets[btn.dataset.preset].label} applied.`, { tone: 'rose', duration: 1600 });
    });
  });

  body.querySelectorAll('[data-palette]').forEach(input => {
    input.addEventListener('input', () => setPalette(input.dataset.palette, input.value));
  });

  body.querySelectorAll('[data-atmo]').forEach(input => {
    input.addEventListener('input', () => {
      const key = input.dataset.atmo;
      const value = Number(input.value);
      setAtmosphere({ [key]: value });
      const out = input.parentElement.querySelector('output');
      if (out) out.textContent = key === 'grain' || key === 'leak' ? `${Math.round(value * 100)}%` : key === 'speed' ? `${value}×` : String(value);
      window.dispatchEvent(new CustomEvent('studio:atmosphere'));
    });
  });

  body.querySelector('[data-type-size]')?.addEventListener('input', e => {
    setTypeSize(Number(e.target.value));
    const out = e.target.parentElement.querySelector('output');
    if (out) out.textContent = `${e.target.value}px`;
  });

  body.querySelectorAll('[data-section]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.section;
      const next = !getState().sections[key];
      setSection(key, next);
      btn.classList.toggle('on', next);
      window.dispatchEvent(new CustomEvent('studio:rerender'));
    });
  });

  body.querySelectorAll('[data-drawer-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.drawerAction;
      if (name === 'publish') { doPublish(); }
      if (name === 'export') { doExport(); }
      if (name === 'edit') { closeDrawer(); toggleEdit(true); }
      if (name === 'reset-copy') {
        resetCopy();
        toast('Copy overrides cleared. Re-rendering.', { tone: 'rose' });
        window.dispatchEvent(new CustomEvent('studio:rerender'));
      }
      if (name === 'reset-all') {
        resetAll();
        closeDrawer();
        toast('Studio reset. The archive is back to its first cut.', { tone: 'rose' });
        window.dispatchEvent(new CustomEvent('studio:rerender'));
      }
    });
  });
}
