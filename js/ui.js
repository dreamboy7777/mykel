/* ============================================================
   MYKEL — global interface behaviour
   ============================================================ */

import { searchIndex, formatCountdown } from './content.js';
import { getState, setTone, getCopy } from './store.js';
import { toggleAmbient } from './audio.js';
import { qs, qsa, toast, debounce, isTouch } from './utils.js';

let paletteOpen = false;
let paletteIndex = 0;
let paletteResults = [];
let lastY = 0;
let secretTimer = null;
let secretCount = 0;

export function applyCopy(root = document) {
  qsa('[data-edit]', root).forEach(el => {
    const saved = getCopy(el.dataset.edit, null);
    if (saved != null) el.innerHTML = saved;
  });
}

export function initUI() {
  initHeader();
  initTone();
  initAmbience();
  initCursor();
  initPalette();
  initSecret();
  initRose();
  initCountdowns();
  initStudioTabLinks();
  syncStudioChrome();
  window.addEventListener('studio:change', syncStudioChrome);
}

function initStudioTabLinks() {
  document.addEventListener('click', e => {
    const link = e.target.closest('[data-open-studio-tab]');
    if (link) window.__mykelStudioTab = link.dataset.openStudioTab;
  });
}

function initCountdowns() {
  const update = () => {
    document.querySelectorAll('[data-countdown][data-release]').forEach(el => {
      el.textContent = formatCountdown(el.dataset.release);
    });
  };
  update();
  setInterval(update, 1000);
}

function initHeader() {
  const header = qs('#site-header');
  const menuBtn = qs('#menu-btn');
  const nav = qs('#primary-nav');
  if (!header) return;

  const onScroll = debounce(() => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 28);
    if (y > 520 && y > lastY + 12 && !document.body.classList.contains('edit-mode')) header.classList.add('hidden');
    else if (y < lastY - 8 || y < 240) header.classList.remove('hidden');
    lastY = y;
  }, 16);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  menuBtn?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    menuBtn?.setAttribute('aria-expanded', 'false');
  }));
}

function initTone() {
  const btn = qs('#tone-btn');
  if (!btn) return;
  const label = btn.querySelector('.tool-label');
  const sync = () => {
    const tone = getState().tone;
    if (label) label.textContent = tone === 'nocturne' ? 'Nocturne' : 'Daylight';
    btn.setAttribute('aria-label', tone === 'nocturne' ? 'Switch to daylight tone' : 'Switch to nocturne tone');
  };
  sync();
  btn.addEventListener('click', () => {
    setTone(getState().tone === 'nocturne' ? 'euphoria' : 'nocturne');
    sync();
    toast(getState().tone === 'nocturne' ? 'Nocturne. The room dims.' : 'Daylight. The room opens.', { tone: 'rose' });
  });
  window.addEventListener('studio:change', sync);
}

function initAmbience() {
  const btn = qs('#ambience-btn');
  if (!btn) return;
  const label = btn.querySelector('.tool-label');
  btn.addEventListener('click', async () => {
    try {
      const on = await toggleAmbient();
      btn.setAttribute('aria-pressed', String(on));
      if (label) label.textContent = on ? 'Ambience on' : 'Ambience';
      toast(on ? 'Ambience on. A low room tone.' : 'Ambience off.', { duration: 1800 });
    } catch {
      toast('This browser cannot open the audio room.', { tone: 'rose' });
    }
  });
}

function initCursor() {
  const halo = qs('#cursor-halo');
  const label = qs('#cursor-label');
  if (!halo || isTouch()) return;
  let shown = false;
  const move = e => {
    halo.style.setProperty('--cx', `${e.clientX}px`);
    halo.style.setProperty('--cy', `${e.clientY}px`);
    if (!shown) { halo.classList.add('visible'); shown = true; }
  };
  window.addEventListener('pointermove', move, { passive: true });
  window.addEventListener('pointerover', e => {
    const target = e.target.closest('[data-cursor], a, button');
    if (!target) {
      halo.classList.remove('pill');
      if (label) label.textContent = '';
      return;
    }
    const text = target.getAttribute('data-cursor');
    if (text) {
      halo.classList.add('pill');
      if (label) label.textContent = text;
    } else if (target.matches('a, button') && !target.matches('.tool-btn, .menu-btn, .modal-close')) {
      halo.classList.remove('pill');
      if (label) label.textContent = '';
    }
  });
}

function initPalette() {
  const palette = qs('#palette');
  const input = qs('#palette-input');
  const results = qs('#palette-results');
  const searchBtn = qs('#search-btn');
  if (!palette || !input || !results) return;

  const all = searchIndex();

  const render = query => {
    const q = query.trim().toLowerCase();
    paletteResults = (q ? all.filter(item => `${item.title} ${item.meta}`.toLowerCase().includes(q)) : all).slice(0, 18);
    paletteIndex = 0;
    if (!paletteResults.length) {
      results.innerHTML = '<div class="palette-empty">No room by that name. Try a title, a character, or an essay.</div>';
      return;
    }
    results.innerHTML = paletteResults.map((item, i) => `<button class="palette-result ${i === 0 ? 'active' : ''}" type="button" data-index="${i}">
      <b>${item.title}</b><span>${item.meta}</span>
    </button>`).join('');
    results.querySelectorAll('.palette-result').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = paletteResults[Number(btn.dataset.index)];
        close();
        location.hash = item.href;
      });
    });
  };

  const open = () => {
    paletteOpen = true;
    palette.hidden = false;
    document.body.classList.add('no-scroll');
    input.value = '';
    render('');
    setTimeout(() => input.focus(), 40);
  };
  const close = () => {
    paletteOpen = false;
    palette.hidden = true;
    document.body.classList.remove('no-scroll');
  };

  searchBtn?.addEventListener('click', open);
  palette.addEventListener('click', e => { if (e.target === palette) close(); });
  input.addEventListener('input', () => render(input.value));
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!paletteResults.length) return;
      paletteIndex = (paletteIndex + (e.key === 'ArrowDown' ? 1 : -1) + paletteResults.length) % paletteResults.length;
      results.querySelectorAll('.palette-result').forEach((el, i) => el.classList.toggle('active', i === paletteIndex));
      results.querySelector(`[data-index="${paletteIndex}"]`)?.scrollIntoView({ block: 'nearest' });
    }
    if (e.key === 'Enter') {
      const item = paletteResults[paletteIndex];
      if (item) { close(); location.hash = item.href; }
    }
    if (e.key === 'Escape') close();
  });

  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      paletteOpen ? close() : open();
    }
    if (e.key === 'Escape' && paletteOpen) close();
  });
}

function initSecret() {
  document.addEventListener('keydown', e => {
    if (e.key.toLowerCase() !== 'm' || !e.shiftKey) return;
    secretCount += 1;
    clearTimeout(secretTimer);
    secretTimer = setTimeout(() => { secretCount = 0; }, 800);
    if (secretCount >= 2) {
      secretCount = 0;
      location.hash = '#/studio';
    }
  });
}

function initRose() {
  qs('#rose-mark')?.addEventListener('click', () => {
    if (document.body.classList.contains('studio-unlocked')) {
      window.dispatchEvent(new CustomEvent('studio:action', { detail: 'theme' }));
    } else {
      location.hash = '#/studio';
    }
  });
}

export function syncStudioChrome() {
  const unlocked = document.body.classList.contains('studio-unlocked');
  const pill = qs('#studio-pill');
  const dock = qs('#studio-dock');
  if (pill) pill.hidden = !unlocked;
  if (dock) dock.hidden = !unlocked;
}

export function setActiveNav(view) {
  qsa('#primary-nav a').forEach(a => {
    const key = a.dataset.nav;
    a.classList.toggle('active', key === view || (view === 'work' && key === 'works') || (view === 'article' && key === 'articles'));
  });
}
