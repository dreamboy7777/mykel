/* ============================================================
   MYKEL — the idea vault
   ============================================================ */

import { visibleIdeas } from '../content.js';
import { ideaCard } from './components.js';
import { esc } from '../utils.js';

const baseTypes = ['All', 'Film concept', 'Novel seed', 'Scene fragment', 'Character', 'Visual motif', 'Dialogue', 'Dream log'];

export function renderIdeas() {
  const ideas = visibleIdeas();
  const publicCount = ideas.filter(i => i.visibility === 'public').length;
  const privateCount = ideas.filter(i => i.visibility === 'private').length;
  const teaserCount = ideas.filter(i => i.visibility === 'teaser').length;
  const types = [...new Set([...baseTypes, ...ideas.map(i => i.type).filter(Boolean)])];
  return `<div class="page ideas-page">
    <header class="ideas-hero">
      <div class="page-inner">
        <div class="page-hero-grid">
          <div>
            <span class="eyebrow" style="color:var(--gold)">The Idea Vault</span>
            <h1 class="h1" data-edit="ideas.title">The <em>unbuilt</em> vault.</h1>
            <p class="lede" data-edit="ideas.lede">Fragments, dream logs, and worlds that have not yet decided what they are. Some are public. Some are still behind the curtain.</p>
          </div>
          <aside class="page-hero-aside" style="border-color:rgba(247,242,236,.16);color:rgba(247,242,236,.6)">
            <p>An auteur’s leather notebook, opened on the desk. The catalog numbers are real. The maturity meters are honest.</p>
            <span class="tiny" style="color:rgba(247,242,236,.38)">${String(ideas.length).padStart(2, '0')} FRAGMENTS / ${String(publicCount).padStart(2, '0')} PUBLIC</span>
          </aside>
        </div>
        <div class="page-hero-meta" style="border-color:rgba(247,242,236,.16);color:rgba(247,242,236,.4)">
          <span><b style="color:var(--cream)">${ideas.length}</b> catalogued</span>
          <span><b style="color:var(--cream)">${String(teaserCount).padStart(2, '0')}</b> teasers</span>
          <span><b style="color:var(--cream)">${String(privateCount).padStart(2, '0')}</b> private</span>
          <span><b style="color:var(--cream)">SPARK → BUILD</b> maturity</span>
        </div>
      </div>
    </header>

    <section class="section" style="padding-top:0">
      <div class="page-inner">
        <div class="idea-filters">
          ${types.map((t, i) => `<button class="filter-pill ${i === 0 ? 'active' : ''}" type="button" data-idea-filter="${esc(t)}">${esc(t)}</button>`).join('')}
        </div>
        <div class="idea-masonry" id="idea-masonry">
          ${ideas.map(i => ideaCard(i)).join('')}
        </div>
        <div class="reveal" style="margin-top:44px;padding-top:22px;border-top:1px solid rgba(247,242,236,.14);display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap">
          <span class="tiny" style="color:rgba(247,242,236,.4)">THE VAULT IS A LIVING DOCUMENT / PRIVATE ENTRIES APPEAR ONLY IN STUDIO MODE</span>
          <a class="link-arrow" href="#/about" style="border-color:rgba(247,242,236,.24);color:rgba(247,242,236,.55)">About the archive</a>
        </div>
      </div>
    </section>
  </div>`;
}

export function mountIdeas() {
  const pills = [...document.querySelectorAll('[data-idea-filter]')];
  const cards = [...document.querySelectorAll('#idea-masonry .idea-card')];
  for (const pill of pills) {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.toggle('active', p === pill));
      const value = pill.dataset.ideaFilter;
      for (const card of cards) card.hidden = value !== 'All' && card.dataset.type !== value;
    });
  }
}
