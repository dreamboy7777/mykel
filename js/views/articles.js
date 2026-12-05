/* ============================================================
   MYKEL — the editorial wing
   ============================================================ */

import { articles } from '../data.js';
import { articleCard } from './components.js';
import { esc } from '../utils.js';

const categories = ['All', 'Film study', 'Pamphlet archive', 'Character autopsy'];

export function renderArticles() {
  const featured = articles.find(a => a.featured) || articles[0];
  const rest = articles.filter(a => a.slug !== featured.slug);

  return `<div class="page">
    <header class="page-hero">
      <div class="page-inner">
        <div class="page-hero-grid">
          <div>
            <span class="eyebrow">The Editorial Wing</span>
            <h1 class="h1" data-edit="articles.title">The <em>Review</em></h1>
            <p class="lede" data-edit="articles.lede">Essays, film studies, and pamphlet dissections. Criticism as a permanent record, written from inside the room.</p>
          </div>
          <aside class="page-hero-aside">
            <p>Published irregularly. Filed under the films, objects, and psychological architectures that keep returning.</p>
            <span class="tiny">04 ESSAYS / 01 COVER STORY / 02 SERIES</span>
          </aside>
        </div>
      </div>
    </header>

    <section class="section" style="padding-top:0">
      <div class="page-inner">
        <a class="editorial-feature reveal" href="#/articles/${featured.slug}" data-cursor="READ">
          <div class="ef-art">
            <span class="ef-art-label">${esc(featured.issue)} / Cover story</span>
          </div>
          <div class="ef-copy">
            <span class="eyebrow" style="color:var(--gold)">${esc(featured.series)}</span>
            <h2>${featured.displayTitle || esc(featured.title)}</h2>
            <p>${esc(featured.deck)}</p>
            <div class="ef-meta"><span>${esc(featured.date)}</span><span>${esc(featured.read)}</span><span>${esc(featured.category)}</span></div>
            <span class="btn">Read the essay <span class="arrow">→</span></span>
          </div>
        </a>

        <div class="filter-bar" style="margin-top:44px">
          ${categories.map((c, i) => `<button class="filter-pill ${i === 0 ? 'active' : ''}" type="button" data-category-filter="${esc(c)}">${esc(c)}</button>`).join('')}
        </div>

        <div class="article-grid" id="article-grid">
          <div class="article-stack">
            ${articleCard(rest[0])}
            ${articleCard(rest[1])}
          </div>
          <div>
            ${articleCard(rest[2], { variant: 'tall' })}
          </div>
        </div>
      </div>
    </section>
  </div>`;
}

export function mountArticles() {
  const pills = [...document.querySelectorAll('[data-category-filter]')];
  const cards = [...document.querySelectorAll('#article-grid .article-card')];
  const feature = document.querySelector('.editorial-feature');
  for (const pill of pills) {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.toggle('active', p === pill));
      const value = pill.dataset.categoryFilter;
      if (feature) feature.hidden = value !== 'All' && value !== 'Film study';
      for (const card of cards) {
        card.hidden = value !== 'All' && card.dataset.category !== value;
      }
    });
  }
}
