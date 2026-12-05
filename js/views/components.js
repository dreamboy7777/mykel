/* ============================================================
   MYKEL — shared view fragments
   ============================================================ */

import { esc } from '../utils.js';
import { formatCountdown, formatScheduleDate } from '../content.js';

export function cover(work, { large = false } = {}) {
  if (work.coverImage) {
    return `<div class="cover-art cover-photo${large ? ' large' : ''}" aria-hidden="true">
      <img class="cover-img" src="${esc(work.coverImage)}" alt="">
      <span class="cover-frame"></span>
      <span class="cover-code">${esc(work.coverCode || 'ARCH')}</span>
      <span class="cover-vertical">MYKEL</span>
    </div>`;
  }
  return `<div class="cover-art ${work.cover}${large ? ' large' : ''}" aria-hidden="true">
    <span class="cover-frame"></span>
    <span class="cover-code">${esc(work.coverCode || 'ARCH')}</span>
    <span class="cover-vertical">MYKEL</span>
    <span class="cover-title">${work.displayTitle || esc(work.title)}</span>
    <span class="cover-author">${esc(work.medium)} / ${esc(work.year)}</span>
  </div>`;
}

export function releaseLine(work) {
  if (!work.releaseAt) return '';
  return `<div class="work-release" data-release="${esc(work.releaseAt)}">
    <span class="wr-date">${esc(formatScheduleDate(work.releaseAt))}</span>
    <span class="wr-count" data-countdown>${esc(formatCountdown(work.releaseAt))}</span>
  </div>`;
}

export function workCard(work) {
  return `<a class="work-card reveal" href="#/works/${work.slug}" data-cursor="ENTER">
    ${cover(work)}
    <div class="work-meta"><span>${esc([work.medium, work.genre, work.year].filter(Boolean).join(' / '))}</span><span class="status">${esc(work.status)}</span></div>
    <h3>${work.displayTitle || esc(work.title)}</h3>
    <p>${esc(work.logline)}</p>
    ${releaseLine(work)}
    <span class="card-cta">Open dossier</span>
  </a>`;
}

export function articleCard(article, { variant = '' } = {}) {
  return `<a class="article-card reveal ${variant}" href="#/articles/${article.slug}" data-category="${esc(article.category)}" data-cursor="READ">
    <div class="ac-art">
      <span class="ac-stamp">${esc(article.issue)} / ${esc(article.category)}</span>
    </div>
    <div class="ac-copy">
      <div class="ac-cat"><span>${esc(article.category)}</span><span>${esc(article.date)}</span></div>
      <h3>${article.displayTitle || esc(article.title)}</h3>
      <p>${esc(article.deck)}</p>
      <div class="ac-foot"><span>${esc(article.read)}</span><span>${esc(article.series)}</span></div>
    </div>
  </a>`;
}

export function ideaCard(idea, { preview = false } = {}) {
  const maturity = Array.from({ length: 4 }, (_, i) => `<i class="${i < idea.maturity ? 'on' : ''}"></i>`).join('');
  const body = `<div class="ic-body">
    <p>${esc(idea.spark)}</p>
    ${idea.media ? '<div class="ic-media" aria-hidden="true"></div>' : ''}
    <div class="ic-tags">${(idea.tags || []).map(t => `<span>${esc(t)}</span>`).join('')}</div>
  </div>`;
  return `<article class="idea-card ${idea.visibility === 'teaser' ? 'teaser' : ''} ${idea.visibility === 'private' ? 'private' : ''} reveal" data-type="${esc(idea.type)}">
    <div class="ic-top"><span>${esc(idea.type)}</span><span>${esc(idea.id)}</span></div>
    <h3>${esc(idea.title)}</h3>
    ${body}
    <div class="ic-foot">
      <span class="maturity" title="Maturity">${maturity}</span>
      <span>${idea.visibility === 'teaser' ? 'Teaser' : idea.visibility === 'private' ? 'Private vault' : 'Public'}</span>
    </div>
  </article>`;
}

export function sectionHead({ eyebrow, title, copy, link, linkLabel = 'View all' }) {
  return `<div class="section-head reveal">
    <div>
      <span class="eyebrow">${esc(eyebrow)}</span>
      <h2 class="h2">${title}</h2>
    </div>
    <div>
      ${copy ? `<p>${esc(copy)}</p>` : ''}
      ${link ? `<a class="link-arrow" href="${link}" style="margin-top:14px">${esc(linkLabel)}</a>` : ''}
    </div>
  </div>`;
}

export function renderArticleBody(body) {
  return body.map(block => {
    switch (block.type) {
      case 'p':
        return `<p>${block.html}</p>`;
      case 'h2':
        return `<h2>${block.html}</h2>`;
      case 'h3':
        return `<h3>${block.html}</h3>`;
      case 'quote':
        return `<blockquote>${block.html}${block.cite ? `<cite>${block.cite}</cite>` : ''}</blockquote>`;
      case 'stills':
        return `<figure class="still-grid ${block.frames?.length === 3 ? 'three' : ''}">
          ${(block.frames || []).map((f, i) => `<div class="still-frame"><figcaption>${esc(f)}</figcaption></div>`).join('')}
          ${block.caption ? `<figcaption class="tiny" style="grid-column:1/-1;margin-top:4px">${esc(block.caption)}</figcaption>` : ''}
        </figure>`;
      case 'pamphlet':
        return `<div class="pamphlet-plate">
          <div class="pp-head"><span>${esc(block.title || 'Pamphlet plate')}</span><span>B5 / ARCHIVE</span></div>
          <div class="pamphlet-pages">
            <div class="pamphlet-page"></div>
            <div class="pamphlet-page"></div>
          </div>
          ${block.caption ? `<p class="pp-caption">${esc(block.caption)}</p>` : ''}
        </div>`;
      default:
        return '';
    }
  }).join('');
}

export function metaRows(rows) {
  return `<div class="dossier-meta">
    ${rows.map(([label, value]) => `<div><span>${esc(label)}</span><b>${esc(value)}</b></div>`).join('')}
  </div>`;
}
