/* ============================================================
   MYKEL — boot
   ============================================================ */

import './store.js';
import { initUI } from './ui.js';
import { initStudio } from './studio.js';
import { initRouter } from './router.js';
import { PetalEngine } from './petals.js';
import { qs } from './utils.js';

const CURTAIN_KEY = 'euphoria.entered.v1';

function boot() {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const curtain = qs('#curtain');
  const entered = (() => {
    try { return sessionStorage.getItem(CURTAIN_KEY) === 'true'; } catch { return false; }
  })();

  if (curtain) {
    if (entered) {
      curtain.classList.add('gone');
    } else {
      setTimeout(() => {
        curtain.classList.add('gone');
        try { sessionStorage.setItem(CURTAIN_KEY, 'true'); } catch {}
      }, 2150);
    }
  }

  initStudio();
  initUI();
  initRouter({ petals: { PetalEngine } });

  window.addEventListener('pageshow', () => {
    // A bfcache restore can leave the curtain in a half state.
    if (entered) qs('#curtain')?.classList.add('gone');
  });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
