/* ============================================================
   MYKEL — the master dossier
   ============================================================ */

import { getWork, getArticle, formatScheduleDate, formatCountdown } from '../content.js';
import { cover, metaRows } from './components.js';
import { esc, openModal } from '../utils.js';

export function renderWork(slug) {
  const work = getWork(slug);
  if (!work) return null;

  const related = (work.related || []).map(getArticle).filter(Boolean);

  return `<div class="page">
    <header class="dossier-hero">
      <div class="page-inner">
        <a class="link-arrow" href="#/works" style="margin-bottom:34px">All works</a>
        <div class="dossier-hero-grid">
          <div class="dossier-cover reveal">
            ${cover(work, { large: true })}
            <span class="cover-note">${esc(work.coverCode)} / ${esc(work.medium)} / ${esc(work.yearSpan)}</span>
          </div>
          <div class="dossier-info reveal">
            <span class="eyebrow">${esc(work.mediumLabel)}</span>
            <h1 class="h1" data-edit="work.${work.slug}.title">${work.displayTitle || esc(work.title)}</h1>
            <div class="dossier-badges">
              ${work.badges.map(b => `<span class="badge ${b === work.status ? 'rose' : ''}">${esc(b)}</span>`).join('')}
              ${work.releaseAt ? `<span class="badge rose">${new Date(work.releaseAt) > new Date() ? 'Scheduled' : 'Released'} / ${esc(formatScheduleDate(work.releaseAt))}</span>` : ''}
            </div>
            ${work.releaseAt ? `<div class="work-release-detail" data-release="${esc(work.releaseAt)}">
              <span class="wrd-label">${new Date(work.releaseAt) > new Date() ? 'Releases in' : 'Released'}</span>
              <span class="wrd-count" data-countdown>${esc(formatCountdown(work.releaseAt))}</span>
              <span class="wrd-date">${esc(formatScheduleDate(work.releaseAt))}</span>
            </div>` : ''}
            <p class="dossier-logline" data-edit="work.${work.slug}.logline">${esc(work.logline)}</p>
            <div class="dossier-actions">
              <button class="btn solid" type="button" data-excerpt>Read excerpt <span class="arrow">→</span></button>
              ${work.slug === 'lolas-dream' || work.slug === 'pamphlet-no-07' ? '<button class="btn" type="button" data-pamphlet>View pamphlet</button>' : ''}
              <a class="btn ghost" href="#soundtrack">Soundtrack <span class="arrow">↓</span></a>
            </div>
          </div>
        </div>
        ${metaRows(work.meta)}
      </div>
    </header>

    <section class="section" style="padding-top:0">
      <div class="page-inner">
        ${work.description.some(p => String(p || '').trim()) ? `<div class="dossier-section reveal">
          <div class="label">
            <span class="eyebrow">01 / Premise</span>
            <h3>The narrative <em class="red">architecture</em></h3>
            <p>${esc(work.subtitle)}</p>
          </div>
          <div class="prose">
            ${work.description.filter(p => String(p || '').trim()).map((p, i) => `<p data-edit="work.${work.slug}.description.${i}">${esc(p)}</p>`).join('')}
          </div>
        </div>` : ''}

        ${work.acts.length ? `<div class="dossier-section reveal">
          <div class="label">
            <span class="eyebrow">02 / Structure</span>
            <h3>Acts &amp; <em class="red">movements</em></h3>
            <p>Open a movement. The veil is optional; the spoilers are not.</p>
          </div>
          <div>
            <div class="act-list">
              ${work.acts.map((act, i) => `<div class="act-item ${i === 0 ? 'open' : ''}">
                <button class="act-trigger" type="button" aria-expanded="${i === 0}">
                  <span class="no">${String(i + 1).padStart(2, '0')}</span>
                  <span class="title">${esc(act.title)}</span>
                  <span class="plus">+</span>
                </button>
                <div class="act-body"><div><p>${esc(act.body)}</p></div></div>
              </div>`).join('')}
            </div>
          </div>
        </div>` : ''}

        ${work.characters.length ? `<div class="dossier-section reveal">
          <div class="label">
            <span class="eyebrow">03 / Dossiers</span>
            <h3>The <em class="red">people</em> in the room</h3>
            <p>Portraits, contradictions, and the objects that follow them.</p>
          </div>
          <div class="character-grid">
            ${work.characters.map((c, i) => `<button class="character-card" type="button" data-character="${i}">
              <span class="ch-portrait" aria-hidden="true"></span>
              <span class="ch-role">${esc(c.role)}</span>
              <h4>${esc(c.name)}</h4>
              <p>${esc(c.core)}</p>
              <span class="ch-open">Open dossier →</span>
            </button>`).join('')}
          </div>
        </div>` : ''}

        ${work.inspirations.length ? `<div class="dossier-section reveal">
          <div class="label">
            <span class="eyebrow">04 / DNA &amp; Lineage</span>
            <h3>The <em class="red">inheritance</em></h3>
            <p>Not a list. A set of rooms this work walked through on the way here.</p>
          </div>
          <div class="inspiration-grid">
            ${work.inspirations.map(ins => `<div class="inspiration-tile">
              <div class="insp-art" aria-hidden="true"></div>
              <div>
                <span class="insp-creator">${esc(ins.creator)}</span>
                <h4>${esc(ins.title)}</h4>
                <p>${esc(ins.note)}</p>
              </div>
            </div>`).join('')}
          </div>
        </div>` : ''}

        ${work.soundtrack.length ? `<div class="dossier-section reveal" id="soundtrack">
          <div class="label">
            <span class="eyebrow">05 / Sonic World</span>
            <h3>The <em class="red">sound</em> of the room</h3>
            <p>A tracklist for the narrative movements. Best heard with the lights low.</p>
          </div>
          <div>
            <div class="tracklist">
              ${work.soundtrack.map(t => `<div class="track-row">
                <span class="tr-no">${esc(t.no)}</span>
                <span class="tr-title">${esc(t.title)}<span class="tr-note">${esc(t.note)}</span></span>
                <span class="tr-time">${esc(t.time)}</span>
              </div>`).join('')}
            </div>
            <p class="tiny" style="margin-top:16px">A full score is in development. The list above is the emotional order, not the final cue sheet.</p>
          </div>
        </div>` : ''}

        <div class="dossier-section reveal">
          <div class="label">
            <span class="eyebrow">06 / Moodboard</span>
            <h3>Stills &amp; <em class="red">surfaces</em></h3>
            <p>Cover iterations, light studies, and the colors that survived the edit.</p>
          </div>
          <div class="mood-grid">
            ${work.gallery.map((g, i) => `<button class="mood-tile ${work.galleryImages[i] ? 'has-image' : ''}" type="button" data-mood="${i}" aria-label="Open ${esc(g)}">
              ${work.galleryImages[i] ? `<img src="${esc(work.galleryImages[i])}" alt="">` : ''}
              <span>${esc(g)}</span>
            </button>`).join('')}
          </div>
        </div>

        ${work.log.length ? `<div class="dossier-section reveal">
          <div class="label">
            <span class="eyebrow">07 / Production Log</span>
            <h3>Notes from the <em class="red">desk</em></h3>
            <p>Dated entries. The record is not a memory; it is a room that has learned to repeat one.</p>
          </div>
          <div class="production-log">
            ${work.log.map(entry => `<div class="log-row">
              <time>${esc(entry.date)}</time>
              <p><b>${esc(entry.title)}</b>${esc(entry.body)}</p>
            </div>`).join('')}
          </div>
        </div>` : ''}

        ${related.length ? `<div class="dossier-section reveal">
          <div class="label">
            <span class="eyebrow">08 / Echoes</span>
            <h3>Further <em class="red">reading</em></h3>
          </div>
          <div class="echo-links">
            ${related.map(a => `<a href="#/articles/${a.slug}">${esc(a.title)} →</a>`).join('')}
          </div>
        </div>` : ''}
      </div>
    </section>
  </div>`;
}

export function mountWork(slug) {
  const work = getWork(slug);
  if (!work) return;

  document.querySelectorAll('.act-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.act-item');
      const open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  document.querySelector('[data-excerpt]')?.addEventListener('click', () => {
    openModal(`<div class="character-modal">
      <span class="cm-role">${esc(work.mediumLabel)} / Excerpt</span>
      <h2 class="h2">${work.displayTitle || esc(work.title)}</h2>
      <div class="prose" style="margin-top:20px">${work.excerpt.map(p => `<p>${esc(p)}</p>`).join('')}</div>
      <p class="tiny" style="margin-top:24px">From the unpublished manuscript / all rights reserved</p>
    </div>`);
  });

  document.querySelector('[data-pamphlet]')?.addEventListener('click', () => {
    openModal(`<div>
      <span class="eyebrow">Digital B5 pamphlet</span>
      <h2 class="h2" style="margin:14px 0 18px">A programme for a film that has not been released.</h2>
      <div class="pamphlet-plate" style="margin-top:0">
        <div class="pp-head"><span>Pamphlet No. 07 / 28 pages</span><span>EDITION 025 / 250</span></div>
        <div class="pamphlet-pages">
          <div class="pamphlet-page"></div>
          <div class="pamphlet-page"></div>
        </div>
        <p class="pp-caption">The digital edition includes the page removed from the print run.</p>
      </div>
      <p class="tiny">A full page-flip reader is in development. For now, the programme is a room you can hold.</p>
    </div>`, { wide: true });
  });

  document.querySelectorAll('[data-character]').forEach(card => {
    card.addEventListener('click', () => {
      const c = work.characters[Number(card.dataset.character)];
      if (!c) return;
      openModal(`<div class="character-modal">
        <span class="cm-role">${esc(c.role)}</span>
        <h2 class="h2">${esc(c.name)}</h2>
        <p>${esc(c.core)}</p>
        <blockquote class="cm-quote">“${esc(c.quote)}”</blockquote>
        <div class="cm-grid">
          <div><h4>Psychological contradiction</h4><p>${esc(c.contradiction)}</p></div>
          <div><h4>Visual motif</h4><p>${esc(c.motif)}</p></div>
        </div>
      </div>`);
    });
  });

  document.querySelectorAll('[data-mood]').forEach(tile => {
    tile.addEventListener('click', () => {
      const idx = Number(tile.dataset.mood);
      const caption = work.gallery[idx] || 'Mood study';
      const image = work.galleryImages[idx];
      openModal(`<div>
        <span class="eyebrow">Moodboard / ${esc(work.title)}</span>
        ${image ? `<img class="manuscript-image" src="${esc(image)}" alt="${esc(caption)}" style="margin:18px auto 14px">` : `<div class="lightbox-art" style="margin:18px 0 14px"></div>`}
        <p class="tiny">${esc(caption)} / ${esc(work.coverCode)}</p>
      </div>`, { wide: true, className: 'lightbox-modal' });
    });
  });
}
