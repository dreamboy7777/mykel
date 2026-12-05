/* ============================================================
   MYKEL — the works pavilion
   ============================================================ */

import { visibleWorks } from '../content.js';
import { cover, workCard } from './components.js';
import { esc } from '../utils.js';

const filters = [
  ['all', 'All'],
  ['novel', 'Novels'],
  ['film', 'Films'],
  ['series', 'Series'],
  ['pamphlet', 'Pamphlets'],
  ['development', 'In development']
];

function filterKey(work) {
  return `${work.medium} ${work.status}`.toLowerCase();
}

export function renderWorks() {
  const works = visibleWorks();
  const inMotion = works.filter(w => /production|development|draft|scheduled/i.test(w.status)).length;
  const published = works.filter(w => /published|released|out now/i.test(w.status)).length;
  return `<div class="page">
    <header class="page-hero">
      <div class="page-inner">
        <div class="page-hero-grid">
          <div>
            <span class="eyebrow">The Works Pavilion</span>
            <h1 class="h1" data-edit="works.title">Films, novels &amp; <em>serialized worlds</em>.</h1>
            <p class="lede" data-edit="works.lede">A museum-grade shelf for the finished, the in-production, and the worlds still learning how to breathe.</p>
          </div>
          <aside class="page-hero-aside">
            <p>Every project is a dossier: premise, characters, lineage, sound, stills, and the production log. Open one and stay a while.</p>
            <span class="tiny">${String(works.length).padStart(2, '0')} ENTRIES / ${String(inMotion).padStart(2, '0')} WORLDS IN MOTION</span>
          </aside>
        </div>
        <div class="page-hero-meta">
          <span><b>${works.length}</b> catalogued works</span>
          <span><b>${String(inMotion).padStart(2, '0')}</b> in motion</span>
          <span><b>${String(published).padStart(2, '0')}</b> published</span>
          <span><b>2025—2027</b> active span</span>
        </div>
      </div>
    </header>

    <section class="section" style="padding-top:0">
      <div class="page-inner">
        <div class="filter-bar">
          ${filters.map(([key, label], i) => `<button class="filter-pill ${i === 0 ? 'active' : ''}" data-filter="${key}" type="button">${label}</button>`).join('')}
          <div class="view-toggle" aria-label="Layout">
            <button type="button" class="active" data-view="gallery" aria-label="Gallery view">▦</button>
            <button type="button" data-view="list" aria-label="Index list view">☷</button>
          </div>
        </div>

        ${works.length ? `<div class="works-grid" id="works-gallery">
          ${works.map(w => `<div data-work data-filter="${esc(filterKey(w))}">${workCard(w)}</div>`).join('')}
        </div>

        <div class="works-list" id="works-list">
          ${works.map((w, i) => `<a class="works-list-row" href="#/works/${w.slug}" data-work data-filter="${esc(filterKey(w))}" data-cursor="ENTER">
            <span class="wl-no">${String(i + 1).padStart(2, '0')}</span>
            <span class="wl-medium">${esc(w.medium)}</span>
            <span class="wl-title">${w.displayTitle || esc(w.title)}</span>
            <span class="wl-motif">${esc(w.motif)}</span>
            <span class="wl-status">${esc(w.status)}</span>
            <span class="wl-arrow">↗</span>
          </a>`).join('')}
        </div>` : `<div class="empty-state reveal">
          <span class="empty-mark">◇</span>
          <h3>No works catalogued yet.</h3>
          <p>The pavilion is empty. Add a work, its genre, cover, and release date in the Control Room.</p>
          <a class="btn" href="#/studio" data-open-studio-tab="works">Add the first work <span class="arrow">→</span></a>
        </div>`}
      </div>
    </section>
  </div>`;
}

export function mountWorks() {
  const pills = [...document.querySelectorAll('.filter-pill[data-filter]')];
  const items = [...document.querySelectorAll('[data-work]')];
  const gallery = document.querySelector('#works-gallery');
  const list = document.querySelector('#works-list');
  const viewButtons = [...document.querySelectorAll('[data-view]')];

  const applyFilter = key => {
    for (const item of items) {
      const match = key === 'all' || item.dataset.filter.includes(key);
      item.hidden = !match;
    }
  };

  for (const pill of pills) {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.toggle('active', p === pill));
      applyFilter(pill.dataset.filter);
    });
  }

  for (const btn of viewButtons) {
    btn.addEventListener('click', () => {
      viewButtons.forEach(b => b.classList.toggle('active', b === btn));
      const isList = btn.dataset.view === 'list';
      gallery?.classList.toggle('hidden', isList);
      list?.classList.toggle('active', isList);
    });
  }
}
