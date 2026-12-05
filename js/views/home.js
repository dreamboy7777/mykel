/* ============================================================
   MYKEL — home / the euphoric threshold
   ============================================================ */

import {
  visibleWorks, visibleArticles, publicIdeas, getProfile, getSite,
  getTodayManuscript, getSchedule, formatScheduleDate, formatScheduleTime, formatCountdown,
  manuscriptLabel
} from '../content.js';
import { getState } from '../store.js';
import { workCard, articleCard, ideaCard, sectionHead } from './components.js';
import { esc } from '../utils.js';
import { openManuscript } from '../manuscripts.js';

export function renderHome() {
  const state = getState();
  const sections = state.sections || {};
  const works = visibleWorks();
  const articles = visibleArticles();
  const ideas = publicIdeas();
  const profile = getProfile();
  const site = getSite();

  const featuredWorks = works.slice(0, 3);
  const featureArticle = articles.find(a => a.featured) || articles[0];
  const reviewItems = articles.filter(a => a.slug !== featureArticle?.slug).slice(0, 3);
  const ideaPreview = ideas.slice(0, 3);
  const manuscript = getTodayManuscript();
  const upcoming = getSchedule().slice(0, 4);
  const nextRelease = upcoming[0];

  return `<div class="page">
    <section class="hero" aria-label="Opening">
      <canvas id="petal-canvas" aria-hidden="true"></canvas>
      <div class="hero-watermark" aria-hidden="true">M</div>
      <div class="hero-frame" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
      <div class="hero-rails" aria-hidden="true">
        <span>REEL 01 / 24 FPS</span>
        <span>35MM / 1.85:1</span>
      </div>

      <div class="hero-topline">
        <span class="hero-stamp">${esc(site.stamp)}</span>
        <span class="right"><span>A living monograph</span><i></i><span class="hero-clock" id="hero-clock">00:00:00:00</span></span>
      </div>

      <div class="hero-center">
        <span class="hero-kicker" data-edit="home.kicker">Cinema / Literature / Archive</span>
        <h1 class="hero-name hero-name-single" aria-label="MYKEL">
          <span class="first" data-edit="home.hero.first">MYKEL</span>
        </h1>
        <p class="hero-epigraph" data-edit="home.hero.epigraph">${esc(site.epigraph)}${site.epigraphCite ? `<cite>${esc(site.epigraphCite)}</cite>` : ''}</p>

        <div class="portals">
          <a class="portal" href="#/works" data-cursor="ENTER">
            <span class="p-no">01</span>
            <span class="p-name">Works</span>
            <span class="p-desc">Films, novels &amp; worlds</span>
            <span class="p-arrow">↗</span>
          </a>
          <a class="portal" href="#/articles" data-cursor="READ">
            <span class="p-no">02</span>
            <span class="p-name">Articles</span>
            <span class="p-desc">Essays &amp; film studies</span>
            <span class="p-arrow">↗</span>
          </a>
          <a class="portal" href="#/ideas" data-cursor="ENTER">
            <span class="p-no">03</span>
            <span class="p-name">Ideas</span>
            <span class="p-desc">The unbuilt vault</span>
            <span class="p-arrow">↗</span>
          </a>
        </div>

        <div class="hero-marquee" aria-hidden="true">
          <span class="hm-label">${nextRelease ? 'NEXT FROM THE ARCHIVE' : 'ARCHIVE / OPEN'}</span>
          <i></i>
          <span>${nextRelease ? `${esc(nextRelease.title)} / ${esc(formatScheduleDate(nextRelease.date))}` : 'AWAITING THE FIRST ENTRY'}</span>
          <i></i>
          <span>${esc(site.title)}</span>
        </div>
      </div>

      <div class="hero-foot">
        <div class="hero-foot-col">
          <span>LOCATION</span>
          <b>${esc(profile.location)}</b>
        </div>
        <a class="scroll-cue" href="#threshold" aria-label="Descend into the archive">
          <span class="stem"></span>
          <span class="bud"></span>
          <span>Descend</span>
        </a>
        <div class="hero-foot-col right">
          <span>STATUS</span>
          <b>${esc(profile.status)}</b>
        </div>
      </div>
    </section>

    <div id="threshold" class="section section-tint">
      <div class="page-inner">
        <div class="manifesto reveal">
          <div>
            <span class="eyebrow">A working manifesto</span>
            <h2 class="h2" data-edit="home.manifesto.title">The <em>manifesto</em>.</h2>
          </div>
          <div class="manifesto-side">
            <span class="manifesto-mark" aria-hidden="true">“</span>
            <p class="prose" data-edit="home.manifesto.copy"></p>
            <span class="tiny">MYKEL / THE ARCHIVE</span>
          </div>
        </div>
      </div>
    </div>

    ${sections.manuscripts === false ? '' : manuscript ? `<section class="section manuscript-section" aria-labelledby="manuscript-title">
      <div class="page-inner">
        <div class="section-head reveal">
          <div>
            <span class="eyebrow">From the desk / today</span>
            <h2 class="h2" id="manuscript-title">The <em>pages</em> of the day.</h2>
          </div>
          <p>Every day a new manuscript can be laid on the desk. Today’s pages are open. The room is listening.</p>
        </div>
        <div class="manuscript-feature reveal">
          <div class="ms-copy">
            <span class="eyebrow">${esc(manuscriptLabel(manuscript))} / ${esc(manuscript.workTitle || manuscript.workSlug || 'Working manuscript')}</span>
            <h3>${esc(manuscript.title)}</h3>
            <p class="prose">${esc(manuscript.note || 'A page from the working manuscript, left open for the day.')}</p>
            <div class="ms-meta">
              <span>${esc(manuscript.fileName || 'Manuscript')}</span>
              <span>${esc(manuscript.workTitle || 'Unassigned')}</span>
              <span>${esc(manuscript.visibility === 'private' ? 'Private pages' : 'Public pages')}</span>
            </div>
            <div class="ms-actions">
              <button class="btn solid" type="button" data-manuscript-open="${esc(manuscript.id)}">Read the pages <span class="arrow">→</span></button>
              <a class="btn ghost" href="#/studio">Upload another</a>
            </div>
          </div>
          <button class="ms-paper" type="button" data-manuscript-open="${esc(manuscript.id)}" aria-label="Open ${esc(manuscript.title)}">
            <span class="ms-paper-stamp">MANUSCRIPT / ${esc(manuscriptLabel(manuscript))}</span>
            <span class="ms-paper-title">${esc(manuscript.title)}</span>
            <span class="ms-paper-lines" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>
            <span class="ms-paper-foot">MYKEL / WORKING PAGES</span>
          </button>
        </div>
      </div>
    </section>` : `<section class="section manuscript-section" aria-labelledby="manuscript-title">
      <div class="page-inner">
        <div class="section-head reveal">
          <div>
            <span class="eyebrow">From the desk / today</span>
            <h2 class="h2" id="manuscript-title">The <em>pages</em> of the day.</h2>
          </div>
          <p>Every day a new manuscript can be laid on the desk. The first page is waiting.</p>
        </div>
        <div class="empty-state reveal">
          <span class="empty-mark">▤</span>
          <h3>No manuscript on the desk yet.</h3>
          <p>Upload a manuscript in the Control Room. Text and Markdown are turned into a PDF you can open and read here.</p>
          <a class="btn" href="#/studio" data-open-studio-tab="manuscripts">Upload the first pages <span class="arrow">→</span></a>
        </div>
      </div>
    </section>`}

    ${sections.works === false ? '' : `<section class="section" aria-labelledby="works-title">
      <div class="page-inner">
        ${sectionHead({
          eyebrow: 'The Works Pavilion',
          title: 'Selected <em>worlds</em>',
          copy: 'Novels, films and serialized rooms. Each dossier opens into its own weather.',
          link: '#/works',
          linkLabel: 'Enter the pavilion'
        })}
        ${featuredWorks.length ? `<div class="works-feature">
          <div>${workCard(featuredWorks[0])}</div>
          <div class="works-stack">${featuredWorks.slice(1).map(workCard).join('')}</div>
        </div>` : `<div class="empty-state reveal">
          <span class="empty-mark">◇</span>
          <h3>No works catalogued yet.</h3>
          <p>The pavilion is empty. Add a work, its genre, its cover, and its release date in the Control Room.</p>
          <a class="btn" href="#/studio" data-open-studio-tab="works">Add the first work <span class="arrow">→</span></a>
        </div>`}
      </div>
    </section>`}

    ${sections.review === false ? '' : `<section class="section section-tint" aria-labelledby="review-title">
      <div class="page-inner">
        ${sectionHead({
          eyebrow: 'The Editorial Wing',
          title: 'The <em>Review</em>',
          copy: 'Essays, film studies, pamphlet dissections. Criticism as a permanent record.',
          link: '#/articles',
          linkLabel: 'Read the review'
        })}
        ${featureArticle ? `<div class="review-grid">
          <a class="review-feature reveal" href="#/articles/${featureArticle.slug}" data-cursor="READ">
            <div class="art">
              <span class="art-title">${featureArticle.displayTitle || esc(featureArticle.title)}</span>
              <span class="art-label">${esc(featureArticle.issue)} / Cover story</span>
            </div>
            <div class="review-copy">
              <h3>${featureArticle.displayTitle || esc(featureArticle.title)}</h3>
              <p>${esc(featureArticle.deck)}</p>
              <span class="tiny" style="display:inline-block;margin-top:14px">${esc(featureArticle.read)} / ${esc(featureArticle.date)}</span>
            </div>
          </a>
          <div class="review-list reveal">
            ${reviewItems.map(a => `<a class="review-item" href="#/articles/${a.slug}">
              <span class="ri-no">${esc(a.issue.replace('ESSAY ', ''))}</span>
              <div><h4>${a.displayTitle || esc(a.title)}</h4><p>${esc(a.category)} / ${esc(a.read)}</p></div>
              <span class="ri-arrow">↗</span>
            </a>`).join('')}
            <a class="link-arrow" href="#/articles" style="margin-top:24px;align-self:flex-start">All essays</a>
          </div>
        </div>` : `<div class="empty-state reveal">
          <span class="empty-mark">✎</span>
          <h3>No essays filed yet.</h3>
          <p>The review is empty. Add the first article, its category, and its body in the Control Room.</p>
          <a class="btn" href="#/studio" data-open-studio-tab="articles">Write the first essay <span class="arrow">→</span></a>
        </div>`}
      </div>
    </section>`}

    ${upcoming.length ? `<section class="section release-section" aria-labelledby="release-title">
      <div class="page-inner">
        <div class="section-head reveal">
          <div>
            <span class="eyebrow">The Release Calendar</span>
            <h2 class="h2" id="release-title">What comes <em>next</em>.</h2>
          </div>
          <p>Release dates, manuscript drops, and scheduled transmissions from the archive.</p>
        </div>
        <div class="release-list reveal">
          ${upcoming.map(item => `<div class="release-row">
            <time>${esc(formatScheduleDate(item.date))}<span>${esc(formatScheduleTime(item.date))}</span><span class="release-count" data-release="${esc(item.date)}" data-countdown>${esc(formatCountdown(item.date))}</span></time>
            <div class="release-copy">
              <span>${esc(item.type || 'Release')}</span>
              ${item.workSlug ? `<a href="#/works/${esc(item.workSlug)}"><h4>${esc(item.title)}</h4></a>` : `<h4>${esc(item.title)}</h4>`}
              ${item.note ? `<p>${esc(item.note)}</p>` : ''}
            </div>
            <span class="release-dot" aria-hidden="true"></span>
          </div>`).join('')}
        </div>
      </div>
    </section>` : ''}

    ${sections.ideas === false ? '' : `<section class="section section-dark" aria-labelledby="ideas-title">
      <div class="page-inner">
        ${sectionHead({
          eyebrow: 'The Idea Vault',
          title: 'Fragments from the <em>unbuilt</em>',
          copy: 'Dream logs, scene fragments, visual motifs. Some doors are still closed.',
          link: '#/ideas',
          linkLabel: 'Open the vault'
        })}
        ${ideaPreview.length ? `<div class="vault-preview">
          ${ideaPreview.map(i => `<a class="vault-tease reveal" href="#/ideas" data-cursor="ENTER">
            <span class="vt-type">${esc(i.type)} / ${esc(i.id)}</span>
            <h3>${esc(i.title)}</h3>
            <p>${esc(i.spark)}</p>
            <span class="vt-foot"><span>${'●'.repeat(i.maturity)}${'○'.repeat(4 - i.maturity)}</span><span>${esc(i.visibility)}</span></span>
          </a>`).join('')}
        </div>` : `<div class="empty-state empty-state-dark reveal">
          <span class="empty-mark">✦</span>
          <h3>The vault is empty.</h3>
          <p>Add the first fragment, scene, character, or dream in the Control Room.</p>
          <a class="btn" href="#/studio" data-open-studio-tab="ideas">Add the first idea <span class="arrow">→</span></a>
        </div>`}
      </div>
    </section>`}

    ${sections.about === false ? '' : `<section class="section" aria-labelledby="about-title">
      <div class="page-inner">
        <div class="about-tease">
          <div class="about-portrait reveal" aria-hidden="true">
            <span class="ap-stamp">Portrait study / 2026</span>
          </div>
          <div class="about-copy reveal">
            <span class="eyebrow">The Auteur Portrait</span>
            <h2 class="h2" id="about-title" data-edit="home.about.title">The <em>portrait</em>.</h2>
            <p class="prose" data-edit="home.about.copy">${esc(profile.manifesto)}</p>
            <a class="btn" href="#/about">Read the director’s note <span class="arrow">→</span></a>
          </div>
        </div>
      </div>
    </section>`}
  </div>`;
}

export function mountHome(ctx) {
  ctx.petals?.destroy?.();
  const canvas = document.querySelector('#petal-canvas');
  if (canvas) {
    const { PetalEngine } = ctx.modules.petals;
    ctx.petals = new PetalEngine(canvas);
    ctx.petalHandler = () => ctx.petals?.refresh();
    window.addEventListener('studio:change', ctx.petalHandler);
    window.addEventListener('studio:atmosphere', ctx.petalHandler);
  }

  document.querySelectorAll('[data-manuscript-open]').forEach(btn => {
    btn.addEventListener('click', () => openManuscript(btn.dataset.manuscriptOpen));
  });

  const clock = document.querySelector('#hero-clock');
  const hero = document.querySelector('.hero');
  let clockTimer = null;
  let pointerHandler = null;
  if (clock) {
    const tick = () => {
      const d = new Date();
      const pad = n => String(n).padStart(2, '0');
      clock.textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}:${pad(Math.floor(d.getMilliseconds() / 40))}`;
    };
    tick();
    clockTimer = setInterval(tick, 40);
  }
  if (hero && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    pointerHandler = e => {
      const r = hero.getBoundingClientRect();
      const mx = ((e.clientX - r.left) / r.width - .5) * 2;
      const my = ((e.clientY - r.top) / r.height - .5) * 2;
      hero.style.setProperty('--mx', mx.toFixed(3));
      hero.style.setProperty('--my', my.toFixed(3));
    };
    hero.addEventListener('pointermove', pointerHandler);
    hero.addEventListener('pointerleave', () => {
      hero.style.setProperty('--mx', '0');
      hero.style.setProperty('--my', '0');
    });
  }
  ctx.heroCleanup = () => {
    if (clockTimer) clearInterval(clockTimer);
    if (hero && pointerHandler) hero.removeEventListener('pointermove', pointerHandler);
  };
}
