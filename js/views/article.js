/* ============================================================
   MYKEL — the essay reader
   ============================================================ */

import { getArticle, getWork } from '../content.js';
import { renderArticleBody } from './components.js';
import { esc, throttle } from '../utils.js';

let scrollHandler = null;

export function renderArticle(slug) {
  const article = getArticle(slug);
  if (!article) return null;
  const related = (article.relatedWorks || []).map(getWork).filter(Boolean);

  return `<div class="page">
    <div class="article-progress" id="article-progress"></div>
    <header class="article-header">
      <div class="reading">
        <span class="eyebrow red">${esc(article.issue)} / ${esc(article.series)}</span>
        <h1 class="h1" data-edit="article.${article.slug}.title">${article.displayTitle || esc(article.title)}</h1>
        <p class="lede" data-edit="article.${article.slug}.deck">${esc(article.deck)}</p>
        <div class="article-byline">
          <span>By MYKEL</span>
          <span>${esc(article.date)}</span>
          <span>${esc(article.read)}</span>
          <span>${esc(article.category)}</span>
        </div>
      </div>
    </header>

    <div class="article-cover reveal">
      <span class="cover-caption">${esc(article.issue)} / ${esc(article.series)} / 35mm study</span>
    </div>

    <article class="article-body">
      <div class="reading prose" data-edit="article.${article.slug}.body">
        ${article.body.length ? renderArticleBody(article.body) : `<p class="empty-state-line">This essay has no body yet. Add it in the Control Room.</p>`}
      </div>
      <div class="reading article-end">
        <h3>Echoes in my work</h3>
        <div class="echo-links">
          ${related.map(w => `<a href="#/works/${w.slug}">${esc(w.title)} →</a>`).join('')}
          <a href="#/articles">All essays →</a>
        </div>
      </div>
    </article>
  </div>`;
}

export function mountArticle() {
  if (scrollHandler) window.removeEventListener('scroll', scrollHandler);
  const bar = document.querySelector('#article-progress');
  const update = () => {
    if (!bar) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
    bar.style.width = `${pct}%`;
  };
  scrollHandler = throttle(update, 24);
  window.addEventListener('scroll', scrollHandler, { passive: true });
  update();

  let tip = null;
  const hide = () => {
    tip?.remove();
    tip = null;
  };
  document.querySelectorAll('.footnote-ref').forEach(ref => {
    ref.addEventListener('mouseenter', () => {
      hide();
      tip = document.createElement('div');
      tip.className = 'footnote-tip';
      tip.textContent = ref.dataset.note || '';
      document.body.appendChild(tip);
      const r = ref.getBoundingClientRect();
      const width = Math.min(300, window.innerWidth - 32);
      tip.style.width = `${width}px`;
      tip.style.left = `${Math.min(window.innerWidth - width - 16, Math.max(16, r.left - width / 2))}px`;
      tip.style.top = `${Math.min(window.innerHeight - 100, r.bottom + 10)}px`;
    });
    ref.addEventListener('mouseleave', hide);
    ref.addEventListener('click', e => {
      e.preventDefault();
      if (tip) hide();
      else ref.dispatchEvent(new MouseEvent('mouseenter'));
    });
  });
}
