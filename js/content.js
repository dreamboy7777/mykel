/* ============================================================
   MYKEL — merged public content
   Seed content + local studio edits + scheduled visibility.
   ============================================================ */

import {
  works as seedWorks,
  articles as seedArticles,
  ideas as seedIdeas,
  profile as seedProfile,
  site as seedSite
} from './data.js';
import { getState, isUnlocked } from './store.js';

function merge(base, extra) {
  if (!extra || typeof extra !== 'object') return base;
  const out = Array.isArray(base) ? [...base] : { ...base };
  for (const [k, v] of Object.entries(extra)) {
    if (v && typeof v === 'object' && !Array.isArray(v) && base?.[k] && typeof base[k] === 'object') out[k] = merge(base[k], v);
    else out[k] = v;
  }
  return out;
}

function now() { return new Date(); }
function isFuture(value) {
  if (!value) return false;
  const d = new Date(value);
  return !Number.isNaN(d.getTime()) && d > now();
}
function localDate(date = new Date()) {
  const pad = n => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
function localDateTime(date = new Date()) {
  const pad = n => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function slugify(value) {
  return String(value || 'untitled')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64) || 'untitled';
}

export function normalizeWork(work) {
  const year = String(work.year || new Date().getFullYear());
  const medium = work.medium || 'Work';
  const status = work.status || 'In development';
  return {
    slug: work.slug || slugify(work.title),
    title: work.title || 'Untitled work',
    displayTitle: work.displayTitle || work.title || 'Untitled work',
    subtitle: work.subtitle || '',
    medium,
    mediumLabel: work.mediumLabel || medium,
    year,
    yearSpan: work.yearSpan || year,
    status,
    motif: work.motif || '',
    cover: work.cover || 'cover-house',
    coverCode: work.coverCode || 'ARCH-NEW',
    logline: work.logline || '',
    description: Array.isArray(work.description) && work.description.length ? work.description : [''],
    badges: Array.isArray(work.badges) && work.badges.length ? work.badges : [medium, status],
    meta: Array.isArray(work.meta) && work.meta.length ? work.meta : [['FORMAT', medium], ['STATUS', status]],
    excerpt: Array.isArray(work.excerpt) && work.excerpt.length ? work.excerpt : [''],
    acts: Array.isArray(work.acts) ? work.acts : [],
    characters: Array.isArray(work.characters) ? work.characters : [],
    inspirations: Array.isArray(work.inspirations) ? work.inspirations : [],
    soundtrack: Array.isArray(work.soundtrack) ? work.soundtrack : [],
    gallery: Array.isArray(work.gallery) && work.gallery.length ? work.gallery : ['Mood study'],
    log: Array.isArray(work.log) ? work.log : [],
    related: Array.isArray(work.related) ? work.related : [],
    releaseAt: work.releaseAt || '',
    visibility: work.visibility || 'published'
  };
}

export function allWorks() {
  const s = getState();
  const seed = seedWorks.map(w => normalizeWork(merge(w, s.workOverrides?.[w.slug] || {})));
  const custom = (s.customWorks || []).map(w => normalizeWork(merge(w, s.workOverrides?.[w.slug] || {})));
  return [...seed, ...custom];
}

export function isPublicWork(work) {
  if (work.visibility === 'draft') return false;
  if (work.visibility === 'scheduled' || work.releaseAt) {
    if (isFuture(work.releaseAt)) return false;
  }
  return true;
}

export function visibleWorks() {
  const all = allWorks();
  if (isUnlocked()) return all;
  return all.filter(isPublicWork);
}

export function getWork(slug) {
  const all = allWorks();
  const work = all.find(w => w.slug === slug);
  if (!work) return null;
  if (!isUnlocked() && !isPublicWork(work)) return null;
  return work;
}

export function visibleArticles() {
  return seedArticles;
}

export function getArticle(slug) {
  return seedArticles.find(a => a.slug === slug) || null;
}

export function allIdeas() {
  const s = getState();
  const seed = seedIdeas.map(i => merge(i, s.ideaOverrides?.[i.id] || {}));
  const custom = (s.customIdeas || []).map(i => merge(i, s.ideaOverrides?.[i.id] || {}));
  return [...seed, ...custom];
}

export function isPublicIdea(idea) {
  if (idea.visibility === 'private') return false;
  if (isFuture(idea.scheduledAt)) return false;
  return true;
}

export function visibleIdeas() {
  const all = allIdeas();
  if (isUnlocked()) return all;
  return all.filter(isPublicIdea);
}

export function publicIdeas() {
  return visibleIdeas().filter(i => i.visibility === 'public');
}

export function getProfile() {
  return merge(seedProfile, getState().profile || {});
}

export function getSite() {
  return merge(seedSite, getState().site || {});
}

export function getManuscripts({ includePrivate = false } = {}) {
  const list = [...(getState().manuscripts || [])].filter(m => includePrivate || isUnlocked() || m.visibility !== 'private');
  return list.sort((a, b) => {
    const da = new Date(a.date || a.createdAt || 0).getTime();
    const db = new Date(b.date || b.createdAt || 0).getTime();
    return db - da;
  });
}

export function getTodayManuscript() {
  const list = getManuscripts();
  if (!list.length) return null;
  const today = localDate();
  return list.find(m => m.date === today) || list[0];
}

export function getManuscript(id) {
  return getManuscripts({ includePrivate: true }).find(m => m.id === id) || null;
}

export function getSchedule({ includePast = false } = {}) {
  const s = getState();
  const today = localDate();
  const items = [];

  for (const item of s.schedule || []) {
    items.push({ ...item, source: 'schedule' });
  }

  for (const work of allWorks()) {
    if (!work.releaseAt) continue;
    items.push({
      id: `work-release-${work.slug}`,
      title: work.title,
      type: 'Work release',
      date: work.releaseAt,
      workSlug: work.slug,
      note: work.status,
      source: 'work'
    });
  }

  for (const idea of allIdeas()) {
    if (!idea.scheduledAt) continue;
    items.push({
      id: `idea-release-${idea.id}`,
      title: idea.title,
      type: 'Idea',
      date: idea.scheduledAt,
      note: idea.type,
      source: 'idea'
    });
  }

  return items
    .filter(item => includePast || !item.date || localDate(new Date(item.date)) >= today)
    .sort((a, b) => new Date(a.date || 0) - new Date(b.date || 0));
}

export function getNextRelease() {
  return getSchedule()[0] || null;
}

export function formatScheduleDate(value) {
  if (!value) return 'Unscheduled';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatScheduleTime(value) {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
}

export function manuscriptLabel(meta) {
  if (!meta) return '';
  const d = new Date(meta.date || meta.createdAt || Date.now());
  return Number.isNaN(d.getTime()) ? meta.date : d.toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' });
}

export function searchIndex() {
  const out = [];
  for (const w of visibleWorks()) {
    out.push({ title: w.title, meta: `${w.medium} / ${w.year}`, href: `#/works/${w.slug}`, kind: 'work' });
    for (const c of w.characters || []) out.push({ title: c.name, meta: `Character / ${w.title}`, href: `#/works/${w.slug}`, kind: 'character' });
  }
  for (const a of visibleArticles()) out.push({ title: a.title, meta: `${a.category} / ${a.read}`, href: `#/articles/${a.slug}`, kind: 'article' });
  for (const i of visibleIdeas()) if (i.visibility !== 'private') out.push({ title: i.title, meta: `${i.type} / ${i.id}`, href: '#/ideas', kind: 'idea' });
  for (const m of getManuscripts()) out.push({ title: m.title, meta: `Manuscript / ${manuscriptLabel(m)}`, href: '#/studio', kind: 'manuscript' });
  out.push({ title: 'About MYKEL', meta: 'Portrait / manifesto', href: '#/about', kind: 'page' });
  out.push({ title: 'The Studio', meta: 'Private editing', href: '#/studio', kind: 'page' });
  return out;
}

export { localDate, localDateTime };
