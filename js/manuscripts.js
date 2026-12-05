/* ============================================================
   MYKEL — manuscript reader helpers
   ============================================================ */

import { getManuscript, manuscriptLabel } from './content.js';
import { getMedia, getMediaURL, getMediaText, humanFileSize } from './media.js';
import { esc, openModal, toast } from './utils.js';

function isText(meta) {
  const type = String(meta.mime || '').toLowerCase();
  const name = String(meta.fileName || '').toLowerCase();
  return type.startsWith('text/') || /\.(txt|md|markdown|rtf|csv)$/i.test(name);
}
function isPdf(meta) {
  const type = String(meta.mime || '').toLowerCase();
  const name = String(meta.fileName || '').toLowerCase();
  return type === 'application/pdf' || name.endsWith('.pdf');
}
function isImage(meta) {
  return String(meta.mime || '').startsWith('image/');
}

export async function openManuscript(id) {
  const meta = getManuscript(id);
  if (!meta) { toast('That manuscript is no longer in the archive.', { tone: 'rose' }); return; }
  try {
    const record = await getMedia(id);
    if (!record?.blob) { toast('The file is missing from this browser’s media vault.', { tone: 'rose' }); return; }

    let preview = '';
    if (isText(meta)) {
      const text = await getMediaText(id);
      preview = `<pre class="manuscript-text">${esc(text)}</pre>`;
    } else if (isPdf(meta)) {
      const url = await getMediaURL(id);
      preview = `<iframe class="manuscript-frame" src="${url}" title="${esc(meta.title)}"></iframe>`;
    } else if (isImage(meta)) {
      const url = await getMediaURL(id);
      preview = `<img class="manuscript-image" src="${url}" alt="${esc(meta.title)}">`;
    } else {
      preview = `<div class="manuscript-filecard">
        <span class="mf-icon">▤</span>
        <h3>${esc(meta.fileName)}</h3>
        <p>This format cannot be previewed in the browser. Download the file to read it in its native room.</p>
      </div>`;
    }

    const url = await getMediaURL(id);
    openModal(`<div class="manuscript-modal-inner">
      <span class="eyebrow">From the desk / ${esc(manuscriptLabel(meta))}</span>
      <h2 class="h2">${esc(meta.title)}</h2>
      <p class="manuscript-note">${esc(meta.note || 'A page from the working manuscript.')}</p>
      <div class="manuscript-meta-row">
        <span>${esc(meta.fileName || 'Manuscript')}</span>
        <span>${esc(humanFileSize(meta.size))}</span>
        <span>${esc(meta.workTitle || meta.workSlug || 'Unassigned')}</span>
      </div>
      ${preview}
      <div class="manuscript-actions">
        <a class="btn solid" href="${url}" download="${esc(meta.fileName || 'manuscript')}">Download the file <span class="arrow">↓</span></a>
        <button class="btn ghost" type="button" data-modal-close>Close</button>
      </div>
    </div>`, { wide: true, className: 'manuscript-modal' });

    document.querySelector('[data-modal-close]')?.addEventListener('click', () => {
      document.querySelector('.modal-close')?.click();
    });
  } catch (err) {
    toast('Could not open that manuscript in this browser.', { tone: 'rose' });
  }
}

export async function downloadManuscript(id) {
  const meta = getManuscript(id);
  if (!meta) return;
  try {
    const url = await getMediaURL(id);
    const a = document.createElement('a');
    a.href = url;
    a.download = meta.fileName || 'manuscript';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2500);
  } catch {
    toast('Could not download that manuscript.', { tone: 'rose' });
  }
}
