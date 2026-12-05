/* ============================================================
   MYKEL — the auteur portrait
   ============================================================ */

import { getProfile } from '../content.js';
import { getState } from '../store.js';
import { esc, openModal, toast } from '../utils.js';

const pillarLabels = {
  cinema: 'Cinema',
  manga: 'Manga & literature',
  sound: 'Sound',
  objects: 'Objects & media'
};

export function renderAbout() {
  const state = getState();
  const profile = getProfile();
  return `<div class="page">
    <header class="about-hero">
      <div class="page-inner">
        <div class="about-hero-grid">
          <div>
            <span class="eyebrow">The Auteur Portrait</span>
            <h1 class="h1" data-edit="about.title">MYKEL</h1>
            <p class="lede" data-edit="about.lede">${esc(profile.manifesto)}</p>
            <div class="page-hero-meta">
              <span><b>${esc(profile.role)}</b></span>
              <span><b>${esc(profile.location)}</b></span>
              <span><b>Status:</b> ${esc(profile.status)}</span>
              <span><b>Archive:</b> Open</span>
            </div>
          </div>
          <div class="about-portrait-large reveal" aria-hidden="true">
            <span class="ap-stamp">Portrait study / Portland / 2026</span>
          </div>
        </div>
      </div>
    </header>

    <section class="section" style="padding-top:0">
      <div class="page-inner">
        <div class="about-body reveal">
          <div>
            <span class="eyebrow" style="margin-bottom:18px">Director’s note</span>
            ${profile.note.map((p, i) => `<p class="prose" data-edit="about.note.${i}">${p}</p>`).join('')}
          </div>
          <aside class="about-aside">
            <div class="aside-block">
              <h3>Currently</h3>
              <p><b>Writing:</b> Concubine, Act II<br><b>Editing:</b> Lola’s Dream<br><b>Reading:</b> The World of Kanako pamphlet</p>
            </div>
            <div class="aside-block">
              <h3>Correspondence</h3>
              <p>For letters, commissions, or a package with no return address:</p>
              <p><b>hello@mykel.studio</b></p>
            </div>
            <div class="aside-block">
              <h3>Elsewhere</h3>
              <p>Instagram / Letterboxd / Amazon Author / Proton</p>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <section class="section section-tint">
      <div class="page-inner">
        <div class="section-head reveal">
          <div>
            <span class="eyebrow">The Influences Constellation</span>
            <h2 class="h2">Rooms I keep <em>returning</em> to.</h2>
          </div>
          <p>Click a name. Each one opens a short note on why it shaped the eye.</p>
        </div>
        <div class="influence-grid reveal">
          ${Object.entries(profile.influences).map(([pillar, items]) => `<div class="influence-col">
            <h3>${esc(pillarLabels[pillar])}</h3>
            ${items.map((item, i) => `<button class="influence-item" type="button" data-pillar="${pillar}" data-index="${i}">
              ${esc(item.name)}<span>${esc(item.works)}</span>
            </button>`).join('')}
          </div>`).join('')}
        </div>
      </div>
    </section>

    ${state.sections.desk === false ? '' : `<section class="section">
      <div class="page-inner">
        <div class="section-head reveal">
          <div>
            <span class="eyebrow">The Physical Archive</span>
            <h2 class="h2">Currently on the <em>desk</em>.</h2>
          </div>
          <p>Four objects in rotation. The shelf changes; the habit does not.</p>
        </div>
        <div class="desk-grid reveal">
          ${profile.desk.map(d => `<div class="desk-card">
            <span class="dc-label">${esc(d.label)}</span>
            <h4>${esc(d.title)}</h4>
            <p>${esc(d.note)}</p>
          </div>`).join('')}
        </div>
      </div>
    </section>`}

    <section class="section" style="padding-top:0">
      <div class="page-inner">
        <div class="stationery reveal">
          <div>
            <span class="eyebrow">Correspondence</span>
            <h2 class="h2">Send a <em>letter</em>.</h2>
            <p class="prose">Not a contact form. A piece of stationery. Tell me what you are working on, what you cannot stop thinking about, or which room you cannot leave.</p>
            <p class="tiny" style="margin-top:20px">REPLIES WITHIN 3–5 DAYS / NO NEWSLETTER / NO FUNNEL</p>
          </div>
          <form class="letter-form" id="letter-form">
            <label for="letter-name">Your name</label>
            <input id="letter-name" name="name" type="text" autocomplete="name" required>
            <label for="letter-subject">Subject</label>
            <input id="letter-subject" name="subject" type="text" required>
            <label for="letter-message">Message</label>
            <textarea id="letter-message" name="message" required></textarea>
            <button class="btn solid" type="submit">Send the letter <span class="arrow">→</span></button>
            <span class="tiny">This prototype stores nothing. The letter is a gesture.</span>
          </form>
        </div>
      </div>
    </section>
  </div>`;
}

export function mountAbout() {
  const profile = getProfile();
  document.querySelectorAll('[data-pillar]').forEach(btn => {
    btn.addEventListener('click', () => {
      const pillar = btn.dataset.pillar;
      const item = profile.influences[pillar]?.[Number(btn.dataset.index)];
      if (!item) return;
      openModal(`<div class="influence-modal">
        <span class="im-pillar">${esc(pillarLabels[pillar])} / Influence</span>
        <h2 class="h2">${esc(item.name)}</h2>
        <p>${esc(item.note)}</p>
        <p class="tiny" style="margin-top:24px">TOUCHSTONE / ${esc(item.works)}</p>
      </div>`);
    });
  });

  document.querySelector('#letter-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = form.querySelector('[name="name"]')?.value?.trim() || 'A friend';
    toast(`Letter received, ${name}. The desk is listening.`, { tone: 'rose', duration: 3400 });
    form.reset();
  });
}
