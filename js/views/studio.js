/* ============================================================
   MYKEL — the control room
   A blank archive. Everything is authored here.
   ============================================================ */

import {
  isUnlocked, unlock, getState, hasUnpublished, addManuscript, deleteManuscript,
  publish, exportState, lock, addCustomWork, updateCustomWork, deleteWork,
  addIdea, updateIdea, deleteIdea, addArticle, updateArticle, deleteArticle,
  setProfile
} from '../store.js';
import {
  allWorks, allIdeas, allArticles, getManuscripts, getTodayManuscript, getProfile,
  manuscriptLabel, formatScheduleDate, formatCountdown, localDate, slugify
} from '../content.js';
import {
  putMedia, makeMediaId, humanFileSize, deleteMedia,
  imageToDataURL, fileToText, loadScript
} from '../media.js';
import { openManuscript } from '../manuscripts.js';
import { textToPdfBlob } from '../pdf.js';
import { esc, toast } from '../utils.js';

let editingWork = null;
let editingIdea = null;
let editingArticle = null;
const TAB_KEY = '__mykelStudioTab';
const getActiveTab = () => window[TAB_KEY] || 'works';
const setActiveTab = name => { window[TAB_KEY] = name; };

/* ------------------------------------------------------------
   Render
   ------------------------------------------------------------ */

export function renderStudio() {
  if (!isUnlocked()) return renderGate();

  editingWork = null;
  editingIdea = null;
  editingArticle = null;

  const state = getState();
  const manuscripts = getManuscripts({ includePrivate: true });
  const works = allWorks();
  const ideas = allIdeas();
  const articles = allArticles();
  const profile = getProfile();
  const today = manuscripts[0] || getTodayManuscript();
  const scheduled = works.filter(w => w.releaseAt).sort((a, b) => new Date(a.releaseAt) - new Date(b.releaseAt));

  return `<div class="page studio-room">
    <header class="page-hero">
      <div class="page-inner">
        <div class="page-hero-grid">
          <div>
            <span class="eyebrow">Studio / Unlocked</span>
            <h1 class="h1">The <em>Control Room</em>.</h1>
            <p class="lede">The archive starts blank. Add a work, a manuscript, an idea, an essay, or the portrait. Nothing is assumed.</p>
          </div>
          <aside class="page-hero-aside">
            <p>Every entry is stored in this browser. Publish writes a local snapshot; the public site reads the same draft on this device.</p>
            <span class="tiny">STATE / ${hasUnpublished() ? 'UNPUBLISHED CHANGES' : 'PUBLISHED'}</span>
          </aside>
        </div>
        <div class="page-hero-meta">
          <span><b>${String(works.length).padStart(2, '0')}</b> works</span>
          <span><b>${String(manuscripts.length).padStart(2, '0')}</b> manuscripts</span>
          <span><b>${String(ideas.length).padStart(2, '0')}</b> ideas</span>
          <span><b>${String(articles.length).padStart(2, '0')}</b> essays</span>
          <span><b>${String(scheduled.length).padStart(2, '0')}</b> dated releases</span>
        </div>
      </div>
    </header>

    <section class="section" style="padding-top:0">
      <div class="page-inner">
        <div class="studio-tabs" role="tablist" aria-label="Control room sections">
          <button class="studio-tab active" type="button" data-studio-tab="works">Works</button>
          <button class="studio-tab" type="button" data-studio-tab="manuscripts">Manuscripts</button>
          <button class="studio-tab" type="button" data-studio-tab="ideas">Ideas</button>
          <button class="studio-tab" type="button" data-studio-tab="articles">Articles</button>
          <button class="studio-tab" type="button" data-studio-tab="about">About</button>
          <button class="studio-tab" type="button" data-studio-tab="keys">Keys</button>
        </div>

        <div class="studio-tab-panel active" data-studio-panel="works">
          <div class="studio-panel-card">
            <div class="studio-panel-head">
              <span class="eyebrow">01 / Works</span>
              <h2 class="h2">Add a <em>work</em>.</h2>
              <p>Title, genre, status, release date, cover, gallery, and the dossier text. Leave anything blank that you have not decided yet.</p>
            </div>
            ${renderWorkForm()}
          </div>
          <div class="studio-panel-card">
            <div class="studio-panel-head">
              <span class="eyebrow">Work archive</span>
              <h2 class="h2">Everything <em>catalogued</em>.</h2>
            </div>
            ${renderWorkList(works)}
          </div>
        </div>

        <div class="studio-tab-panel" data-studio-panel="manuscripts" hidden>
          <div class="studio-room-grid">
            <div class="studio-panel-card">
              <div class="studio-panel-head">
                <span class="eyebrow">02 / The desk</span>
                <h2 class="h2">Upload the <em>pages</em>.</h2>
                <p>Text, Markdown, DOCX, and RTF are converted to a readable PDF. PDFs pass through. The newest upload becomes “Today’s pages” on the home page.</p>
              </div>
              ${renderManuscriptForm(works)}
            </div>
            <aside class="studio-panel-card studio-panel-today">
              <span class="eyebrow">Today’s manuscript</span>
              ${today ? `<div class="studio-today-card">
                <span class="studio-today-date">${esc(manuscriptLabel(today))}</span>
                <h3>${esc(today.title)}</h3>
                <p>${esc(today.note || 'A page from the working manuscript.')}</p>
                <div class="studio-today-meta">
                  <span>${esc(today.workTitle || 'Unassigned')}</span>
                  <span>${esc(today.fileName || 'Manuscript')}</span>
                  <span>${esc(humanFileSize(today.size))}</span>
                  <span>${today.converted ? 'Converted to PDF' : 'Original format'}</span>
                </div>
                <button class="btn" type="button" data-open-manuscript="${esc(today.id)}">Open the pages <span class="arrow">→</span></button>
              </div>` : `<div class="studio-empty">
                <span class="se-mark">▤</span>
                <h3>The desk is empty.</h3>
                <p>Upload the first manuscript and it will appear here and on the home page.</p>
              </div>`}
            </aside>
          </div>
          <div class="studio-panel-card">
            <div class="studio-panel-head">
              <span class="eyebrow">Manuscript archive</span>
              <h2 class="h2">Everything on the <em>desk</em>.</h2>
            </div>
            ${renderManuscriptList(manuscripts)}
          </div>
        </div>

        <div class="studio-tab-panel" data-studio-panel="ideas" hidden>
          <div class="studio-panel-card">
            <div class="studio-panel-head">
              <span class="eyebrow">03 / The Idea Vault</span>
              <h2 class="h2">Add an <em>idea</em>.</h2>
              <p>Fragments, scenes, characters, dreams, visual motifs. A spark can be one line. It can also be a room.</p>
            </div>
            ${renderIdeaForm()}
          </div>
          <div class="studio-panel-card">
            <div class="studio-panel-head">
              <span class="eyebrow">Vault archive</span>
              <h2 class="h2">Everything <em>unbuilt</em>.</h2>
            </div>
            ${renderIdeaList(ideas)}
          </div>
        </div>

        <div class="studio-tab-panel" data-studio-panel="articles" hidden>
          <div class="studio-panel-card">
            <div class="studio-panel-head">
              <span class="eyebrow">04 / The Review</span>
              <h2 class="h2">Write an <em>essay</em>.</h2>
              <p>The body is plain text. Separate paragraphs with a blank line. Start a line with <code>## </code> for a heading, <code>### </code> for a subheading, or <code>&gt; </code> for a quote.</p>
            </div>
            ${renderArticleForm()}
          </div>
          <div class="studio-panel-card">
            <div class="studio-panel-head">
              <span class="eyebrow">Editorial archive</span>
              <h2 class="h2">Everything <em>filed</em>.</h2>
            </div>
            ${renderArticleList(articles)}
          </div>
        </div>

        <div class="studio-tab-panel" data-studio-panel="about" hidden>
          <div class="studio-panel-card">
            <div class="studio-panel-head">
              <span class="eyebrow">05 / The Portrait</span>
              <h2 class="h2">Write the <em>about</em>.</h2>
              <p>Name, role, location, manifesto, director’s note, influences, and the desk. Leave anything blank that is not yours yet.</p>
            </div>
            ${renderAboutForm(profile)}
          </div>
        </div>

        <div class="studio-tab-panel" data-studio-panel="keys" hidden>
          <div class="studio-room-grid">
            <div class="studio-panel-card">
              <div class="studio-panel-head">
                <span class="eyebrow">06 / Studio keys</span>
                <h2 class="h2">Shape the <em>room</em>.</h2>
              </div>
              <div class="studio-action-grid">
                <button class="studio-action primary" type="button" data-studio-action="edit">Toggle live editing</button>
                <button class="studio-action" type="button" data-studio-action="theme">Theme &amp; atmosphere</button>
                <button class="studio-action" type="button" data-studio-action="preview">Preview as visitor</button>
                <button class="studio-action" type="button" data-studio-action="publish">Publish local snapshot</button>
                <button class="studio-action" type="button" data-studio-action="export">Export studio JSON</button>
                <button class="studio-action danger" type="button" data-studio-action="exit">Lock the studio</button>
              </div>
            </div>
            <div class="studio-panel-card">
              <div class="studio-panel-head">
                <span class="eyebrow">Release calendar</span>
                <h2 class="h2">Dated <em>releases</em>.</h2>
              </div>
              ${renderScheduleList(scheduled)}
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>`;
}

function renderGate() {
  return `<div class="page">
    <section class="studio-page">
      <div class="page-inner">
        <div class="studio-gate">
          <span class="eyebrow">A door behind the archive</span>
          <h1 class="h2">The <em class="red">Control Room</em>.</h1>
          <p>This is the private side of MYKEL: manuscript uploads, works, ideas, essays, covers, release dates, and the live editor.</p>
          <form id="studio-gate-form">
            <label for="studio-pass">Private key</label>
            <input id="studio-pass" name="pass" type="password" autocomplete="current-password" placeholder="••••••••" autofocus>
            <div class="studio-error" id="studio-error" role="alert"></div>
            <button class="btn solid" type="submit">Unlock the control room <span class="arrow">→</span></button>
          </form>
          <p class="studio-hint">A private key is required. The key is not printed on this page.<br>Your studio state is stored in this browser.</p>
          <div class="gate-actions">
            <a href="#/">Return to the archive</a>
            <a href="#/works">Browse works</a>
          </div>
        </div>
      </div>
    </section>
  </div>`;
}

function renderWorkForm() {
  return `<form id="work-form" class="studio-form">
    <div class="studio-form-grid">
      <label>Title<input name="title" type="text" required placeholder="Untitled work"></label>
      <label>Subtitle<input name="subtitle" type="text" placeholder="A line beneath the title"></label>
      <label>Medium<input name="medium" type="text" placeholder="Novel / Film / Series"></label>
      <label>Genre<input name="genre" type="text" placeholder="Genre, movement, or shelf"></label>
      <label>Status<input name="status" type="text" placeholder="Draft / In development / Published"></label>
      <label>Release date &amp; time<input name="releaseAt" type="datetime-local"></label>
      <label>Visibility<select name="visibility">
        <option value="published">Published</option>
        <option value="scheduled">Scheduled (hidden until release)</option>
        <option value="draft">Draft (studio only)</option>
      </select></label>
      <label>Cover code<input name="coverCode" type="text" placeholder="ARCH-001"></label>
    </div>
    <label>Logline<textarea name="logline" rows="2" placeholder="One sentence. The door of the work."></textarea></label>
    <label>Description<textarea name="description" rows="5" placeholder="Separate paragraphs with a blank line."></textarea></label>
    <div class="studio-form-grid">
      <label class="studio-file-field">Cover image<input name="cover" type="file" accept="image/*"></label>
      <label class="studio-file-field">Gallery images<input name="gallery" type="file" accept="image/*" multiple></label>
    </div>
    <div class="studio-image-preview" id="work-cover-preview"></div>
    <div class="studio-image-preview" id="work-gallery-preview"></div>
    <div class="studio-form-foot">
      <span class="studio-note">Cover and gallery images are compressed and stored in this browser.</span>
      <div class="studio-form-buttons">
        <button class="studio-mini" type="button" data-work-reset>New work</button>
        <button class="btn solid" type="submit">Save work <span class="arrow">→</span></button>
      </div>
    </div>
  </form>`;
}

function renderWorkList(works) {
  if (!works.length) return `<p class="studio-empty-line">No works yet. Add the first one above.</p>`;
  return `<div class="studio-work-list">
    ${works.map(w => `<div class="studio-work-row">
      <div>
        <span class="sw-medium">${esc([w.medium, w.genre, w.status].filter(Boolean).join(' / ') || 'Work')}</span>
        <b>${esc(w.title)}</b>
        <span class="sw-sub">${w.releaseAt ? `${esc(formatScheduleDate(w.releaseAt))} / ${esc(formatCountdown(w.releaseAt))}` : 'No release date'} / ${esc(w.visibility)}</span>
      </div>
      <div class="smr-actions">
        <button type="button" class="studio-mini" data-edit-work="${esc(w.slug)}">Edit</button>
        <button type="button" class="studio-mini danger" data-delete-work="${esc(w.slug)}">Delete</button>
      </div>
    </div>`).join('')}
  </div>`;
}

function renderManuscriptForm(works) {
  const options = works.map(w => `<option value="${esc(w.slug)}">${esc(w.title)}</option>`).join('');
  return `<form id="manuscript-form" class="studio-form">
    <div class="studio-form-grid">
      <label>Title<input name="title" type="text" required placeholder="Working title"></label>
      <label>Work<select name="workSlug"><option value="">Unassigned</option>${options}</select></label>
      <label>Date<input name="date" type="date" value="${localDate()}" required></label>
      <label>Visibility<select name="visibility"><option value="public">Public</option><option value="private">Private</option></select></label>
    </div>
    <label>Note<textarea name="note" rows="3" placeholder="A line for the reader, or a note to yourself."></textarea></label>
    <label class="studio-file-field">Manuscript file<input name="file" type="file" accept=".txt,.md,.markdown,.pdf,.doc,.docx,.rtf,.csv,image/*" required></label>
    <div class="studio-form-foot">
      <span class="studio-note">Text / Markdown / DOCX / RTF become a PDF. Up to 80 MB.</span>
      <button class="btn solid" type="submit">Upload &amp; convert <span class="arrow">→</span></button>
    </div>
  </form>`;
}

function renderManuscriptList(manuscripts) {
  if (!manuscripts.length) return `<p class="studio-empty-line">No manuscripts yet. The first page is the hardest.</p>`;
  return `<div class="studio-manuscript-list">
    ${manuscripts.map(m => `<div class="studio-manuscript-row">
      <div class="smr-date">${esc(manuscriptLabel(m))}</div>
      <div class="smr-copy">
        <h3>${esc(m.title)}</h3>
        <p>${esc(m.workTitle || 'Unassigned')} / ${esc(m.fileName || 'Manuscript')} / ${esc(humanFileSize(m.size))} / ${esc(m.visibility === 'private' ? 'Private' : 'Public')}${m.converted ? ' / PDF' : ''}</p>
      </div>
      <div class="smr-actions">
        <button type="button" class="studio-mini" data-open-manuscript="${esc(m.id)}">Open</button>
        <button type="button" class="studio-mini danger" data-delete-manuscript="${esc(m.id)}">Delete</button>
      </div>
    </div>`).join('')}
  </div>`;
}

function renderIdeaForm() {
  return `<form id="idea-form" class="studio-form">
    <div class="studio-form-grid">
      <label>Type<input name="type" type="text" placeholder="Film concept / Novel seed / Dream log"></label>
      <label>Title<input name="title" type="text" required placeholder="Untitled fragment"></label>
      <label>Maturity<select name="maturity"><option value="1">1 / spark</option><option value="2">2 / forming</option><option value="3">3 / building</option><option value="4">4 / ready</option></select></label>
      <label>Visibility<select name="visibility"><option value="public">Public</option><option value="teaser">Teaser</option><option value="private">Private</option></select></label>
      <label>Schedule<input name="scheduledAt" type="datetime-local"></label>
      <label>Tags<input name="tags" type="text" placeholder="comma, separated"></label>
    </div>
    <label>Spark<textarea name="spark" rows="4" placeholder="One line, or a room. No summary needed."></textarea></label>
    <div class="studio-form-foot">
      <span class="studio-note">Private ideas appear only when the studio is unlocked.</span>
      <div class="studio-form-buttons">
        <button class="studio-mini" type="button" data-idea-reset>New idea</button>
        <button class="btn solid" type="submit">Save idea <span class="arrow">→</span></button>
      </div>
    </div>
  </form>`;
}

function renderIdeaList(ideas) {
  if (!ideas.length) return `<p class="studio-empty-line">No ideas yet. Add the first fragment above.</p>`;
  return `<div class="studio-work-list">
    ${ideas.map(i => `<div class="studio-work-row">
      <div>
        <span class="sw-medium">${esc(i.type || 'Idea')} / ${esc(i.id)} / ${esc(i.visibility)}</span>
        <b>${esc(i.title)}</b>
        <span class="sw-sub">${esc(i.spark)}${i.scheduledAt ? ` / ${esc(formatScheduleDate(i.scheduledAt))}` : ''}</span>
      </div>
      <div class="smr-actions">
        <button type="button" class="studio-mini" data-edit-idea="${esc(i.id)}">Edit</button>
        <button type="button" class="studio-mini danger" data-delete-idea="${esc(i.id)}">Delete</button>
      </div>
    </div>`).join('')}
  </div>`;
}

function renderArticleForm() {
  return `<form id="article-form" class="studio-form">
    <div class="studio-form-grid">
      <label>Title<input name="title" type="text" required placeholder="Untitled essay"></label>
      <label>Category<input name="category" type="text" placeholder="Film study / Pamphlet archive"></label>
      <label>Series<input name="series" type="text" placeholder="A series, if any"></label>
      <label>Issue<input name="issue" type="text" placeholder="ESSAY NO. 01"></label>
      <label>Date<input name="date" type="text" placeholder="October 2026"></label>
      <label>Read time<input name="read" type="text" placeholder="12 min read"></label>
      <label>Visibility<select name="visibility"><option value="published">Published</option><option value="scheduled">Scheduled</option><option value="draft">Draft</option></select></label>
      <label>Publish at<input name="publishAt" type="datetime-local"></label>
    </div>
    <label class="studio-check"><input name="featured" type="checkbox"> Feature this essay on the cover</label>
    <label>Deck<textarea name="deck" rows="2" placeholder="The sentence that opens the door."></textarea></label>
    <label>Body<textarea name="body" rows="12" placeholder="Plain text. Blank line = new paragraph. ## heading. > quote."></textarea></label>
    <div class="studio-form-foot">
      <span class="studio-note">The body is stored as safe text blocks.</span>
      <div class="studio-form-buttons">
        <button class="studio-mini" type="button" data-article-reset>New essay</button>
        <button class="btn solid" type="submit">Save essay <span class="arrow">→</span></button>
      </div>
    </div>
  </form>`;
}

function renderArticleList(articles) {
  if (!articles.length) return `<p class="studio-empty-line">No essays yet. Write the first one above.</p>`;
  return `<div class="studio-work-list">
    ${articles.map(a => `<div class="studio-work-row">
      <div>
        <span class="sw-medium">${esc(a.category || 'Essay')} / ${esc(a.visibility)}${a.featured ? ' / Featured' : ''}</span>
        <b>${esc(a.title)}</b>
        <span class="sw-sub">${esc(a.date || 'No date')} / ${esc(a.read || 'No read time')}</span>
      </div>
      <div class="smr-actions">
        <button type="button" class="studio-mini" data-edit-article="${esc(a.slug)}">Edit</button>
        <button type="button" class="studio-mini danger" data-delete-article="${esc(a.slug)}">Delete</button>
      </div>
    </div>`).join('')}
  </div>`;
}

function renderAboutForm(profile) {
  const influenceLines = pillar => (profile.influences?.[pillar] || [])
    .map(i => [i.name, i.note, i.works].filter(Boolean).join(' | ')).join('\n');
  const deskLines = (profile.desk || []).map(d => [d.label, d.title, d.note].filter(Boolean).join(' | ')).join('\n');
  return `<form id="about-form" class="studio-form">
    <div class="studio-form-grid">
      <label>Role<input name="role" type="text" value="${esc(profile.role)}" placeholder="Writer / filmmaker / archivist"></label>
      <label>Location<input name="location" type="text" value="${esc(profile.location)}" placeholder="City / region"></label>
      <label>Status<input name="status" type="text" value="${esc(profile.status)}" placeholder="Listening / drafting / away"></label>
      <label>Email<input name="email" type="text" value="${esc(profile.email || '')}" placeholder="hello@example.com"></label>
      <label>Elsewhere<input name="elsewhere" type="text" value="${esc(profile.elsewhere || '')}" placeholder="Instagram / Letterboxd / ..."></label>
    </div>
    <label>Manifesto<textarea name="manifesto" rows="3" placeholder="The sentence the archive is built around.">${esc(profile.manifesto)}</textarea></label>
    <label>Director’s note<textarea name="note" rows="7" placeholder="Separate paragraphs with a blank line.">${esc((profile.note || []).join('\n\n'))}</textarea></label>
    <div class="studio-form-grid">
      <label>Cinema influences<textarea name="influencesCinema" rows="4" placeholder="Name | note | works (one per line)">${esc(influenceLines('cinema'))}</textarea></label>
      <label>Manga &amp; literature<textarea name="influencesManga" rows="4" placeholder="Name | note | works (one per line)">${esc(influenceLines('manga'))}</textarea></label>
      <label>Sound<textarea name="influencesSound" rows="4" placeholder="Name | note | works (one per line)">${esc(influenceLines('sound'))}</textarea></label>
      <label>Objects &amp; media<textarea name="influencesObjects" rows="4" placeholder="Name | note | works (one per line)">${esc(influenceLines('objects'))}</textarea></label>
    </div>
    <label>On the desk<textarea name="desk" rows="4" placeholder="Label | title | note (one per line)">${esc(deskLines)}</textarea></label>
    <div class="studio-form-foot">
      <span class="studio-note">Only fill what is true. The site stays blank until you do.</span>
      <button class="btn solid" type="submit">Save the portrait <span class="arrow">→</span></button>
    </div>
  </form>`;
}

function renderScheduleList(items) {
  if (!items.length) return `<p class="studio-empty-line">No release dates yet. Add one to a work above.</p>`;
  return `<div class="studio-work-list">
    ${items.map(w => `<div class="studio-work-row">
      <div>
        <span class="sw-medium">${esc(formatScheduleDate(w.releaseAt))} / ${esc(formatCountdown(w.releaseAt))}</span>
        <b>${esc(w.title)}</b>
        <span class="sw-sub">${esc(w.status || 'Scheduled')}</span>
      </div>
      <span class="sw-date">${esc(w.visibility)}</span>
    </div>`).join('')}
  </div>`;
}

/* ------------------------------------------------------------
   Mount
   ------------------------------------------------------------ */

export function mountStudio() {
  const gate = document.querySelector('#studio-gate-form');
  if (gate) {
    gate.addEventListener('submit', async e => {
      e.preventDefault();
      const input = gate.querySelector('[name="pass"]');
      const error = document.querySelector('#studio-error');
      const button = gate.querySelector('button[type="submit"]');
      if (button) button.disabled = true;
      const ok = await unlock(input.value);
      if (button) button.disabled = false;
      if (ok) {
        window.dispatchEvent(new CustomEvent('studio:change'));
        window.dispatchEvent(new CustomEvent('studio:rerender'));
        toast('Control room unlocked.', { tone: 'rose' });
      } else {
        error.textContent = 'That is not the private key. The rose is still closed.';
        input.select();
      }
    });
    return;
  }

  bindTabs();
  bindStudioActions();
  bindManuscripts();
  bindWorks();
  bindIdeas();
  bindArticles();
  bindAbout();
}

function bindTabs() {
  const tabs = [...document.querySelectorAll('[data-studio-tab]')];
  const panels = [...document.querySelectorAll('[data-studio-panel]')];
  const show = name => {
    tabs.forEach(t => t.classList.toggle('active', t.dataset.studioTab === name));
    panels.forEach(p => {
      const active = p.dataset.studioPanel === name;
      p.classList.toggle('active', active);
      p.hidden = !active;
    });
  };
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      setActiveTab(tab.dataset.studioTab);
      show(getActiveTab());
    });
  });
  show(getActiveTab());
}

function bindStudioActions() {
  document.querySelectorAll('[data-studio-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      window.dispatchEvent(new CustomEvent('studio:action', { detail: btn.dataset.studioAction }));
    });
  });
}

function bindManuscripts() {
  document.querySelectorAll('[data-open-manuscript]').forEach(btn => {
    btn.addEventListener('click', () => openManuscript(btn.dataset.openManuscript));
  });

  document.querySelectorAll('[data-delete-manuscript]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.deleteManuscript;
      if (!confirm('Delete this manuscript from the local vault?')) return;
      try { await deleteMedia(id); } catch {}
      deleteManuscript(id);
      toast('Manuscript removed.', { tone: 'rose' });
      window.dispatchEvent(new CustomEvent('studio:rerender'));
    });
  });

  const form = document.querySelector('#manuscript-form');
  form?.addEventListener('submit', async e => {
    e.preventDefault();
    const data = new FormData(form);
    const file = data.get('file');
    const title = String(data.get('title') || '').trim();
    const workSlug = String(data.get('workSlug') || '');
    const date = String(data.get('date') || localDate());
    const note = String(data.get('note') || '').trim();
    const visibility = String(data.get('visibility') || 'public');
    if (!file || !file.size) { toast('Choose a manuscript file first.', { tone: 'rose' }); return; }
    if (file.size > 80 * 1024 * 1024) { toast('That file is larger than 80 MB.', { tone: 'rose' }); return; }

    const button = form.querySelector('button[type="submit"]');
    if (button) button.disabled = true;
    try {
      const work = allWorks().find(w => w.slug === workSlug);
      const converted = await convertManuscript(file, title || file.name.replace(/\.[^.]+$/, ''));
      const id = makeMediaId();
      await putMedia({
        id,
        name: converted.fileName,
        type: converted.mime,
        size: converted.blob.size,
        blob: converted.blob,
        originalBlob: file,
        originalName: file.name,
        originalType: file.type,
        originalSize: file.size,
        createdAt: new Date().toISOString()
      });
      addManuscript({
        id,
        title: title || file.name.replace(/\.[^.]+$/, ''),
        workSlug,
        workTitle: work?.title || '',
        date,
        note,
        visibility,
        fileName: converted.fileName,
        mime: converted.mime,
        size: converted.blob.size,
        originalFileName: file.name,
        originalMime: file.type,
        originalSize: file.size,
        converted: converted.converted,
        createdAt: new Date().toISOString()
      });
      toast(converted.converted ? 'Manuscript converted to PDF and placed on the desk.' : 'Manuscript uploaded to the desk.', { tone: 'rose', duration: 3600 });
      window.dispatchEvent(new CustomEvent('studio:rerender'));
    } catch (err) {
      toast('Could not save or convert that file in this browser.', { tone: 'rose' });
    } finally {
      if (button) button.disabled = false;
    }
  });
}

function bindWorks() {
  const form = document.querySelector('#work-form');
  if (!form) return;
  const coverPreview = document.querySelector('#work-cover-preview');
  const galleryPreview = document.querySelector('#work-gallery-preview');
  const coverInput = form.querySelector('[name="cover"]');
  const galleryInput = form.querySelector('[name="gallery"]');

  const drawPreviews = () => {
    const cover = editingWork?.coverImage || '';
    renderImagePreview(coverPreview, cover ? [cover] : []);
    renderImagePreview(galleryPreview, editingWork?.galleryImages || []);
  };
  drawPreviews();

  coverInput?.addEventListener('change', () => {
    const file = coverInput.files?.[0];
    if (!file) return drawPreviews();
    const url = URL.createObjectURL(file);
    renderImagePreview(coverPreview, [url], true);
  });
  galleryInput?.addEventListener('change', () => {
    const files = [...(galleryInput.files || [])];
    if (!files.length) return drawPreviews();
    renderImagePreview(galleryPreview, files.map(f => URL.createObjectURL(f)), true);
  });

  form.querySelector('[data-work-reset]')?.addEventListener('click', () => {
    editingWork = null;
    form.reset();
    form.querySelector('[name="visibility"]').value = 'published';
    drawPreviews();
  });

  document.querySelectorAll('[data-edit-work]').forEach(btn => {
    btn.addEventListener('click', () => {
      const work = allWorks().find(w => w.slug === btn.dataset.editWork);
      if (!work) return;
      editingWork = work;
      form.elements.title.value = work.title || '';
      form.elements.subtitle.value = work.subtitle || '';
      form.elements.medium.value = work.medium || '';
      form.elements.genre.value = work.genre || '';
      form.elements.status.value = work.status || '';
      form.elements.releaseAt.value = toLocalInput(work.releaseAt);
      form.elements.visibility.value = work.visibility || 'published';
      form.elements.coverCode.value = work.coverCode || '';
      form.elements.logline.value = work.logline || '';
      form.elements.description.value = (work.description || []).filter(Boolean).join('\n\n');
      drawPreviews();
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  document.querySelectorAll('[data-delete-work]').forEach(btn => {
    btn.addEventListener('click', () => {
      const slug = btn.dataset.deleteWork;
      if (!confirm('Delete this work from the local archive?')) return;
      deleteWork(slug);
      if (editingWork?.slug === slug) {
        editingWork = null;
        form.reset();
        drawPreviews();
      }
      toast('Work removed.', { tone: 'rose' });
      window.dispatchEvent(new CustomEvent('studio:rerender'));
    });
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const data = new FormData(form);
    const title = String(data.get('title') || '').trim();
    if (!title) { toast('Give the work a title first.', { tone: 'rose' }); return; }
    const button = form.querySelector('button[type="submit"]');
    if (button) button.disabled = true;
    try {
      const coverFile = data.get('cover');
      const galleryFiles = data.getAll('gallery').filter(f => f && f.size);
      const coverImage = coverFile?.size
        ? await imageToDataURL(coverFile, { maxWidth: 1100, quality: .8 })
        : editingWork?.coverImage || '';
      const galleryImages = galleryFiles.length
        ? await Promise.all(galleryFiles.map(f => imageToDataURL(f, { maxWidth: 900, quality: .78 })))
        : editingWork?.galleryImages || [];

      let slug = editingWork?.slug || slugify(title);
      if (!editingWork && allWorks().some(w => w.slug === slug)) slug = `${slug}-${Date.now().toString(36).slice(-4)}`;

      const payload = {
        slug,
        title,
        displayTitle: title,
        subtitle: String(data.get('subtitle') || '').trim(),
        medium: String(data.get('medium') || '').trim(),
        genre: String(data.get('genre') || '').trim(),
        status: String(data.get('status') || '').trim(),
        releaseAt: String(data.get('releaseAt') || ''),
        visibility: String(data.get('visibility') || 'published'),
        coverCode: String(data.get('coverCode') || '').trim(),
        logline: String(data.get('logline') || '').trim(),
        description: String(data.get('description') || '').split(/\n{2,}/).map(s => s.trim()).filter(Boolean),
        coverImage,
        galleryImages
      };

      if (editingWork) updateCustomWork(editingWork.slug, payload);
      else addCustomWork(payload);
      editingWork = null;
      form.reset();
      form.querySelector('[name="visibility"]').value = 'published';
      drawPreviews();
      toast('Work saved. It is now in the archive.', { tone: 'rose' });
      window.dispatchEvent(new CustomEvent('studio:rerender'));
    } catch (err) {
      toast('Could not save the work. Try a smaller image.', { tone: 'rose' });
    } finally {
      if (button) button.disabled = false;
    }
  });
}

function bindIdeas() {
  const form = document.querySelector('#idea-form');
  if (!form) return;

  form.querySelector('[data-idea-reset]')?.addEventListener('click', () => {
    editingIdea = null;
    form.reset();
    form.querySelector('[name="maturity"]').value = '1';
    form.querySelector('[name="visibility"]').value = 'public';
  });

  document.querySelectorAll('[data-edit-idea]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idea = allIdeas().find(i => i.id === btn.dataset.editIdea);
      if (!idea) return;
      editingIdea = idea;
      form.elements.type.value = idea.type || '';
      form.elements.title.value = idea.title || '';
      form.elements.maturity.value = String(idea.maturity || 1);
      form.elements.visibility.value = idea.visibility || 'public';
      form.elements.scheduledAt.value = toLocalInput(idea.scheduledAt);
      form.elements.tags.value = (idea.tags || []).join(', ');
      form.elements.spark.value = idea.spark || '';
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  document.querySelectorAll('[data-delete-idea]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.deleteIdea;
      if (!confirm('Delete this idea from the local vault?')) return;
      deleteIdea(id);
      if (editingIdea?.id === id) {
        editingIdea = null;
        form.reset();
      }
      toast('Idea removed.', { tone: 'rose' });
      window.dispatchEvent(new CustomEvent('studio:rerender'));
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = new FormData(form);
    const title = String(data.get('title') || '').trim();
    if (!title) { toast('Give the idea a title first.', { tone: 'rose' }); return; }
    const payload = {
      id: editingIdea?.id || `IDEA-${Date.now().toString(36).slice(-5).toUpperCase()}`,
      type: String(data.get('type') || '').trim(),
      title,
      spark: String(data.get('spark') || '').trim(),
      maturity: Number(data.get('maturity') || 1),
      visibility: String(data.get('visibility') || 'public'),
      scheduledAt: String(data.get('scheduledAt') || ''),
      tags: String(data.get('tags') || '').split(',').map(s => s.trim()).filter(Boolean)
    };
    if (editingIdea) updateIdea(editingIdea.id, payload);
    else addIdea(payload);
    editingIdea = null;
    form.reset();
    form.querySelector('[name="maturity"]').value = '1';
    form.querySelector('[name="visibility"]').value = 'public';
    toast('Idea saved to the vault.', { tone: 'rose' });
    window.dispatchEvent(new CustomEvent('studio:rerender'));
  });
}

function bindArticles() {
  const form = document.querySelector('#article-form');
  if (!form) return;

  form.querySelector('[data-article-reset]')?.addEventListener('click', () => {
    editingArticle = null;
    form.reset();
    form.querySelector('[name="visibility"]').value = 'published';
  });

  document.querySelectorAll('[data-edit-article]').forEach(btn => {
    btn.addEventListener('click', () => {
      const article = allArticles().find(a => a.slug === btn.dataset.editArticle);
      if (!article) return;
      editingArticle = article;
      form.elements.title.value = article.title || '';
      form.elements.category.value = article.category || '';
      form.elements.series.value = article.series || '';
      form.elements.issue.value = article.issue || '';
      form.elements.date.value = article.date || '';
      form.elements.read.value = article.read || '';
      form.elements.visibility.value = article.visibility || 'published';
      form.elements.publishAt.value = toLocalInput(article.publishAt);
      form.elements.featured.checked = !!article.featured;
      form.elements.deck.value = article.deck || '';
      form.elements.body.value = article.body.map(block => blockToText(block)).join('\n\n');
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  document.querySelectorAll('[data-delete-article]').forEach(btn => {
    btn.addEventListener('click', () => {
      const slug = btn.dataset.deleteArticle;
      if (!confirm('Delete this essay from the local review?')) return;
      deleteArticle(slug);
      if (editingArticle?.slug === slug) {
        editingArticle = null;
        form.reset();
      }
      toast('Essay removed.', { tone: 'rose' });
      window.dispatchEvent(new CustomEvent('studio:rerender'));
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = new FormData(form);
    const title = String(data.get('title') || '').trim();
    if (!title) { toast('Give the essay a title first.', { tone: 'rose' }); return; }
    let slug = editingArticle?.slug || slugify(title);
    if (!editingArticle && allArticles().some(a => a.slug === slug)) slug = `${slug}-${Date.now().toString(36).slice(-4)}`;
    const payload = {
      slug,
      title,
      displayTitle: title,
      category: String(data.get('category') || '').trim(),
      series: String(data.get('series') || '').trim(),
      issue: String(data.get('issue') || '').trim(),
      date: String(data.get('date') || '').trim(),
      read: String(data.get('read') || '').trim(),
      deck: String(data.get('deck') || '').trim(),
      body: parseBody(String(data.get('body') || '')),
      featured: data.get('featured') === 'on',
      visibility: String(data.get('visibility') || 'published'),
      publishAt: String(data.get('publishAt') || '')
    };
    if (editingArticle) updateArticle(editingArticle.slug, payload);
    else addArticle(payload);
    editingArticle = null;
    form.reset();
    form.querySelector('[name="visibility"]').value = 'published';
    toast('Essay filed in the review.', { tone: 'rose' });
    window.dispatchEvent(new CustomEvent('studio:rerender'));
  });
}

function bindAbout() {
  const form = document.querySelector('#about-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = new FormData(form);
    setProfile({
      role: String(data.get('role') || '').trim(),
      location: String(data.get('location') || '').trim(),
      status: String(data.get('status') || '').trim(),
      email: String(data.get('email') || '').trim(),
      elsewhere: String(data.get('elsewhere') || '').trim(),
      manifesto: String(data.get('manifesto') || '').trim(),
      note: String(data.get('note') || '').split(/\n{2,}/).map(s => s.trim()).filter(Boolean),
      influences: {
        cinema: parsePipeLines(String(data.get('influencesCinema') || '')),
        manga: parsePipeLines(String(data.get('influencesManga') || '')),
        sound: parsePipeLines(String(data.get('influencesSound') || '')),
        objects: parsePipeLines(String(data.get('influencesObjects') || ''))
      },
      desk: parsePipeLines(String(data.get('desk') || ''), ['label', 'title', 'note'])
    });
    toast('The portrait is saved.', { tone: 'rose' });
    window.dispatchEvent(new CustomEvent('studio:rerender'));
  });
}

/* ------------------------------------------------------------
   Helpers
   ------------------------------------------------------------ */

async function convertManuscript(file, title) {
  const name = String(file.name || '').toLowerCase();
  const type = String(file.type || '').toLowerCase();
  const pdfName = `${slugify(title || file.name.replace(/\.[^.]+$/, ''))}.pdf`;

  if (type === 'application/pdf' || name.endsWith('.pdf')) {
    return { blob: file, mime: 'application/pdf', fileName: file.name, converted: false };
  }

  if (type.startsWith('text/') || /\.(txt|md|markdown|csv)$/i.test(name)) {
    const text = await fileToText(file);
    return { blob: textToPdfBlob({ title, text }), mime: 'application/pdf', fileName: pdfName, converted: true };
  }

  if (name.endsWith('.docx')) {
    try {
      await loadScript('https://cdn.jsdelivr.net/npm/mammoth@1.8.0/mammoth.browser.min.js');
      const result = await window.mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
      return { blob: textToPdfBlob({ title, text: result.value || '' }), mime: 'application/pdf', fileName: pdfName, converted: true };
    } catch {
      return { blob: file, mime: file.type || 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', fileName: file.name, converted: false };
    }
  }

  if (name.endsWith('.rtf')) {
    const raw = await fileToText(file);
    const text = raw
      .replace(/\\par[d]?/gi, '\n')
      .replace(/\\[a-z]+-?\d* ?/gi, '')
      .replace(/[{}]/g, '');
    return { blob: textToPdfBlob({ title, text }), mime: 'application/pdf', fileName: pdfName, converted: true };
  }

  return { blob: file, mime: file.type || 'application/octet-stream', fileName: file.name, converted: false };
}

function parseBody(text) {
  return String(text || '')
    .split(/\n{2,}/)
    .map(block => block.trim())
    .filter(Boolean)
    .map(block => {
      if (block.startsWith('### ')) return { type: 'h3', html: esc(block.slice(4)) };
      if (block.startsWith('## ')) return { type: 'h2', html: esc(block.slice(3)) };
      if (block.startsWith('> ')) return { type: 'quote', html: esc(block.slice(2).replace(/\n/g, ' ')) };
      return { type: 'p', html: esc(block).replace(/\n/g, '<br>') };
    });
}

function blockToText(block) {
  if (!block) return '';
  if (block.type === 'h2') return `## ${stripTags(block.html)}`;
  if (block.type === 'h3') return `### ${stripTags(block.html)}`;
  if (block.type === 'quote') return `> ${stripTags(block.html)}`;
  return stripTags(block.html).replace(/<br\s*\/?>/gi, '\n');
}

function stripTags(html) {
  const div = document.createElement('div');
  div.innerHTML = String(html || '');
  return div.textContent || '';
}

function parsePipeLines(text, keys = ['name', 'note', 'works']) {
  return String(text || '')
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean)
    .map(line => {
      const parts = line.split('|').map(s => s.trim());
      const item = {};
      keys.forEach((key, i) => { item[key] = parts[i] || ''; });
      return item;
    })
    .filter(item => Object.values(item).some(Boolean));
}

function toLocalInput(value) {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  const pad = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function renderImagePreview(container, images, objectUrls = false) {
  if (!container) return;
  if (!images.length) {
    container.innerHTML = '';
    container.hidden = true;
    return;
  }
  container.hidden = false;
  container.innerHTML = images.map((src, i) => `<img src="${esc(src)}" alt="Image ${i + 1}"${objectUrls ? ' data-object-url' : ''}>`).join('');
}
