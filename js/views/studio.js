/* ============================================================
   MYKEL — the control room
   ============================================================ */

import {
  isUnlocked, unlock, getState, hasUnpublished, addManuscript,
  deleteManuscript, publish, exportState, lock
} from '../store.js';
import {
  allWorks, getManuscripts, getTodayManuscript, manuscriptLabel,
  formatScheduleDate, localDate
} from '../content.js';
import { putMedia, makeMediaId, humanFileSize, deleteMedia } from '../media.js';
import { openManuscript } from '../manuscripts.js';
import { esc, toast } from '../utils.js';

export function renderStudio() {
  if (!isUnlocked()) {
    return `<div class="page">
      <section class="studio-page">
        <div class="page-inner">
          <div class="studio-gate">
            <span class="eyebrow">A door behind the archive</span>
            <h1 class="h2">The <em class="red">Control Room</em>.</h1>
            <p>This is the private side of MYKEL: manuscript uploads, the live editor, palette presets, atmosphere controls, and the keys to the vault.</p>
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

  const state = getState();
  const manuscripts = getManuscripts({ includePrivate: true });
  const today = manuscripts[0] || getTodayManuscript();
  const works = allWorks();
  const scheduled = works.filter(w => w.releaseAt).sort((a, b) => new Date(a.releaseAt) - new Date(b.releaseAt));
  const workOptions = works.map(w => `<option value="${esc(w.slug)}">${esc(w.title)}</option>`).join('');

  return `<div class="page studio-room">
    <header class="page-hero">
      <div class="page-inner">
        <div class="page-hero-grid">
          <div>
            <span class="eyebrow">Studio / Unlocked</span>
            <h1 class="h1">The <em>Control Room</em>.</h1>
            <p class="lede">Upload the manuscript of the day, see what is scheduled, and reshape the archive in place. Every change is saved to this browser.</p>
          </div>
          <aside class="page-hero-aside">
            <p>This is a self-contained studio. The public site reads the local draft on this device. Publish writes a local snapshot.</p>
            <span class="tiny">STATE / ${hasUnpublished() ? 'UNPUBLISHED CHANGES' : 'PUBLISHED'}</span>
          </aside>
        </div>
        <div class="page-hero-meta">
          <span><b>${String(works.length).padStart(2, '0')}</b> works</span>
          <span><b>${String(manuscripts.length).padStart(2, '0')}</b> manuscripts</span>
          <span><b>${String(scheduled.length).padStart(2, '0')}</b> scheduled</span>
          <span><b>${state.updatedAt ? new Date(state.updatedAt).toLocaleDateString() : '—'}</b> last saved</span>
        </div>
      </div>
    </header>

    <section class="section" style="padding-top:0">
      <div class="page-inner">
        <div class="studio-room-grid">
          <div class="studio-panel-card studio-panel-upload">
            <div class="studio-panel-head">
              <span class="eyebrow">01 / The desk</span>
              <h2 class="h2">Upload the <em>pages</em> of the day.</h2>
              <p>The newest upload becomes “Today’s pages” on the home page. Text, Markdown, PDF, DOCX, RTF, EPUB, and images are accepted.</p>
            </div>
            <form id="manuscript-form" class="studio-form">
              <div class="studio-form-grid">
                <label>Title<input name="title" type="text" required placeholder="Working title"></label>
                <label>Work<select name="workSlug"><option value="">Unassigned</option>${workOptions}</select></label>
                <label>Date<input name="date" type="date" value="${localDate()}" required></label>
                <label>Visibility<select name="visibility"><option value="public">Public</option><option value="private">Private</option></select></label>
              </div>
              <label>Note<textarea name="note" rows="3" placeholder="A line for the reader, or a note to yourself."></textarea></label>
              <label class="studio-file-field">Manuscript file<input name="file" type="file" accept=".txt,.md,.markdown,.pdf,.doc,.docx,.rtf,.epub,.csv,image/*" required></label>
              <div class="studio-form-foot">
                <span class="studio-note">Files are stored in this browser’s IndexedDB vault. Up to 80 MB per file.</span>
                <button class="btn solid" type="submit">Upload manuscript <span class="arrow">→</span></button>
              </div>
            </form>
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
            <span class="eyebrow">02 / Manuscript archive</span>
            <h2 class="h2">Everything on the <em>desk</em>.</h2>
          </div>
          ${manuscripts.length ? `<div class="studio-manuscript-list">
            ${manuscripts.map(m => `<div class="studio-manuscript-row">
              <div class="smr-date">${esc(manuscriptLabel(m))}</div>
              <div class="smr-copy">
                <h3>${esc(m.title)}</h3>
                <p>${esc(m.workTitle || 'Unassigned')} / ${esc(m.fileName || 'Manuscript')} / ${esc(humanFileSize(m.size))} / ${esc(m.visibility === 'private' ? 'Private' : 'Public')}</p>
              </div>
              <div class="smr-actions">
                <button type="button" class="studio-mini" data-open-manuscript="${esc(m.id)}">Open</button>
                <button type="button" class="studio-mini danger" data-delete-manuscript="${esc(m.id)}">Delete</button>
              </div>
            </div>`).join('')}
          </div>` : `<p class="studio-empty-line">No manuscripts yet. The first page is the hardest.</p>`}
        </div>

        <div class="studio-room-grid">
          <div class="studio-panel-card">
            <div class="studio-panel-head">
              <span class="eyebrow">03 / Works &amp; releases</span>
              <h2 class="h2">The <em>calendar</em>.</h2>
            </div>
            <div class="studio-work-list">
              ${works.map(w => `<div class="studio-work-row">
                <div>
                  <span class="sw-medium">${esc(w.medium)} / ${esc(w.status)}</span>
                  <b>${esc(w.title)}</b>
                </div>
                <span class="sw-date">${w.releaseAt ? esc(formatScheduleDate(w.releaseAt)) : 'No date set'}</span>
              </div>`).join('')}
            </div>
            <p class="studio-note" style="margin-top:14px">Set release dates in the full work editor in the next pass. For now, the studio shows every date already in the archive.</p>
          </div>

          <div class="studio-panel-card">
            <div class="studio-panel-head">
              <span class="eyebrow">04 / Studio keys</span>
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
            <p class="studio-note" style="margin-top:16px">The site is public. The studio is protected by a client-side key. For true server-side privacy, the site would need a backend.</p>
          </div>
        </div>
      </div>
    </section>
  </div>`;
}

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

  document.querySelectorAll('[data-studio-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      window.dispatchEvent(new CustomEvent('studio:action', { detail: btn.dataset.studioAction }));
    });
  });

  document.querySelectorAll('[data-open-manuscript]').forEach(btn => {
    btn.addEventListener('click', () => openManuscript(btn.dataset.openManuscript));
  });

  document.querySelectorAll('[data-delete-manuscript]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.deleteManuscript;
      if (!confirm('Delete this manuscript from the local vault?')) return;
      try {
        await deleteMedia(id);
      } catch {}
      deleteManuscript(id);
      toast('Manuscript removed.', { tone: 'rose' });
      window.dispatchEvent(new CustomEvent('studio:rerender'));
    });
  });

  document.querySelector('#manuscript-form')?.addEventListener('submit', async e => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const file = data.get('file');
    const title = String(data.get('title') || '').trim();
    const workSlug = String(data.get('workSlug') || '');
    const date = String(data.get('date') || localDate());
    const note = String(data.get('note') || '').trim();
    const visibility = String(data.get('visibility') || 'public');
    if (!file || !file.size) { toast('Choose a manuscript file first.', { tone: 'rose' }); return; }
    if (file.size > 80 * 1024 * 1024) { toast('That file is larger than 80 MB.', { tone: 'rose' }); return; }
    const work = allWorks().find(w => w.slug === workSlug);
    const id = makeMediaId();
    try {
      await putMedia({ id, name: file.name, type: file.type, size: file.size, blob: file, createdAt: new Date().toISOString() });
      addManuscript({
        id,
        title: title || file.name.replace(/\.[^.]+$/, ''),
        workSlug,
        workTitle: work?.title || '',
        date,
        note,
        visibility,
        fileName: file.name,
        mime: file.type,
        size: file.size,
        createdAt: new Date().toISOString()
      });
      toast('Manuscript uploaded. Today’s pages are live on the home page.', { tone: 'rose', duration: 3600 });
      window.dispatchEvent(new CustomEvent('studio:rerender'));
    } catch (err) {
      toast('Could not save the file in this browser.', { tone: 'rose' });
    }
  });
}
