/* ============================================================
   MYKEL — the editorial wing
   ============================================================ */

import { visibleArticles } from '../content.js';
import { articleCard } from './components.js';
import { esc } from '../utils.js';

export function renderArticles() {
  const articles = visibleArticles();
  const featured = articles.find(a => a.featured) || articles[0];
  const rest = articles.filter(a => a.slug !== featured?.slug);
  const categories = ['All', ...new Set(articles.map(a => a.category).filter(Boolean))];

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
            <span class="tiny">${String(articles.length).padStart(2, '0')} ESSAYS / ${String(articles.filter(a => a.featured).length).padStart(2, '0')} COVER STORIES</span>
          </aside>
        </div>
      </div>
    </header>

    <section class="section" style="padding-top:0">
      <div class="page-inner">
        ${featured ? `<a class="editorial-feature reveal" href="#/articles/${featured.slug}" data-category="${esc(featured.category)}" data-cursor="READ">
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
          ${rest.length ? `<div class="article-stack">
            ${rest.slice(0, 2).map(a => articleCard(a)).join('')}
          </div>
          <div>
            ${rest[2] ? articleCard(rest[2], { variant: 'tall' }) : ''}
          </div>` : `<div class="empty-state reveal">
            <span class="empty-mark">✎</span>
            <h3>No other essays filed yet.</h3>
            <p>The cover story is the whole review for now. Add more in the Control Room.</p>
            <a class="btn" href="#/studio" data-open-studio-tab="articles">Write another essay <span class="arrow">→</span></a>
          </div>`}
        </div>` : `<div class="empty-state reveal">
          <span class="empty-mark">✎</span>
          <h3>No essays filed yet.</h3>
          <p>The review is empty. Add the first article, its category, and its body in the Control Room.</p>
          <a class="btn" href="#/studio" data-open-studio-tab="articles">Write the first essay <span class="arrow">→</span></a>
        </div>`}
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
      if (feature) feature.hidden = value !== 'All' && feature.dataset.category !== value;
      for (const card of cards) card.hidden = value !== 'All' && card.dataset.category !== value;
    });
  }
}
