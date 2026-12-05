/* ============================================================
   MYKEL — IndexedDB media vault
   Manuscript files are stored as blobs in this browser.
   ============================================================ */

const DB_NAME = 'mykel.studio.media';
const STORE = 'files';
const VERSION = 1;

let dbPromise = null;

function openDB() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) { reject(new Error('IndexedDB unavailable')); return; }
    const req = indexedDB.open(DB_NAME, VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'id' });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('Could not open media vault'));
  });
  return dbPromise;
}

function tx(mode) {
  return openDB().then(db => db.transaction(STORE, mode).objectStore(STORE));
}

export async function putMedia(record) {
  const store = await tx('readwrite');
  return new Promise((resolve, reject) => {
    const req = store.put(record);
    req.onsuccess = () => resolve(record);
    req.onerror = () => reject(req.error || new Error('Could not save media'));
  });
}

export async function getMedia(id) {
  const store = await tx('readonly');
  return new Promise((resolve, reject) => {
    const req = store.get(id);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error || new Error('Could not read media'));
  });
}

export async function deleteMedia(id) {
  const store = await tx('readwrite');
  return new Promise((resolve, reject) => {
    const req = store.delete(id);
    req.onsuccess = () => resolve(true);
    req.onerror = () => reject(req.error || new Error('Could not delete media'));
  });
}

export async function getMediaText(id) {
  const record = await getMedia(id);
  if (!record?.blob) return '';
  return new Response(record.blob).text();
}

export async function getMediaURL(id) {
  const record = await getMedia(id);
  if (!record?.blob) return '';
  return URL.createObjectURL(record.blob);
}

export function makeMediaId() {
  return `ms_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

export function humanFileSize(bytes) {
  if (!bytes) return '0 KB';
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
