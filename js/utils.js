/* ============================================================
   MYKEL — utilities
   ============================================================ */

export const qs = (sel, root = document) => root.querySelector(sel);
export const qsa = (sel, root = document) => [...root.querySelectorAll(sel)];

export const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));

export const pad = (n, len = 2) => String(n).padStart(len, '0');

export function debounce(fn, ms = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

export function throttle(fn, ms = 16) {
  let last = 0;
  let timer;
  return (...args) => {
    const now = performance.now();
    if (now - last >= ms) {
      last = now;
      fn(...args);
    } else {
      clearTimeout(timer);
      timer = setTimeout(() => { last = performance.now(); fn(...args); }, ms - (now - last));
    }
  };
}

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isTouch() {
  return window.matchMedia('(pointer: coarse)').matches;
}

export function toast(message, { tone = '', duration = 2800 } = {}) {
  const root = qs('#toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = `toast ${tone}`.trim();
  el.textContent = message;
  root.appendChild(el);
  setTimeout(() => {
    el.classList.add('out');
    setTimeout(() => el.remove(), 320);
  }, duration);
}

let modalCleanup = null;

export function openModal(html, { wide = false, className = '' } = {}) {
  closeModal();
  const root = qs('#modal-root');
  if (!root) return;
  root.innerHTML = `<div class="modal-backdrop" data-modal-backdrop>
    <div class="modal-panel ${wide ? 'wide' : ''} ${className}" role="dialog" aria-modal="true">
      <button class="modal-close" type="button" aria-label="Close">×</button>
      ${html}
    </div>
  </div>`;
  document.body.classList.add('no-scroll');
  const backdrop = qs('[data-modal-backdrop]', root);
  const close = () => closeModal();
  backdrop.addEventListener('click', e => { if (e.target === backdrop) close(); });
  qs('.modal-close', root)?.addEventListener('click', close);
  const onKey = e => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', onKey);
  modalCleanup = () => {
    document.removeEventListener('keydown', onKey);
    root.innerHTML = '';
    document.body.classList.remove('no-scroll');
    modalCleanup = null;
  };
}

export function closeModal() {
  modalCleanup?.();
}

export function reveal(root = document) {
  const items = qsa('.reveal', root);
  if (!items.length) return;
  if (prefersReducedMotion()) {
    items.forEach(el => el.classList.add('in'));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach(el => observer.observe(el));
  return observer;
}

export function splitWords(text) {
  return String(text).split(/(\s+)/);
}

export function download(filename, text, type = 'application/json') {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
