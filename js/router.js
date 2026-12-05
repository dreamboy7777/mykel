/* ============================================================
   MYKEL — hash router
   ============================================================ */

import { renderHome, mountHome } from './views/home.js';
import { renderWorks, mountWorks } from './views/works.js';
import { renderWork, mountWork } from './views/work.js';
import { renderArticles, mountArticles } from './views/articles.js';
import { renderArticle, mountArticle } from './views/article.js';
import { renderIdeas, mountIdeas } from './views/ideas.js';
import { renderAbout, mountAbout } from './views/about.js';
import { renderStudio, mountStudio } from './views/studio.js';
import { renderNotFound } from './views/notFound.js';
import { getWork, getArticle } from './content.js';
import { applyCopy, setActiveNav } from './ui.js';
import { refreshEditable } from './studio.js';
import { reveal, qs, closeModal } from './utils.js';

const ctx = {
  petals: null,
  modules: { petals: null }
};

let currentKey = '';

export function initRouter(modules) {
  ctx.modules = modules;
  window.addEventListener('hashchange', () => navigate());
  window.addEventListener('studio:rerender', () => navigate({ preserveScroll: true, force: true }));
  if (!location.hash) {
    navigate({ initial: true });
  } else {
    navigate({ initial: true });
  }
}

function parse() {
  const raw = location.hash.replace(/^#\/?/, '').split('?')[0];
  const parts = raw.split('/').filter(Boolean);
  if (!parts.length) return { view: 'home', key: 'home' };
  if (parts[0] === 'works') {
    if (parts[1]) return { view: 'work', slug: parts[1], key: `work:${parts[1]}` };
    return { view: 'works', key: 'works' };
  }
  if (parts[0] === 'articles') {
    if (parts[1]) return { view: 'article', slug: parts[1], key: `article:${parts[1]}` };
    return { view: 'articles', key: 'articles' };
  }
  if (parts[0] === 'ideas') return { view: 'ideas', key: 'ideas' };
  if (parts[0] === 'about') return { view: 'about', key: 'about' };
  if (parts[0] === 'studio') return { view: 'studio', key: 'studio' };
  return { view: 'notfound', key: `notfound:${raw}` };
}

function navigate({ initial = false, preserveScroll = false, force = false } = {}) {
  const route = parse();
  if (!force && route.key === currentKey && !initial) return;
  currentKey = route.key;

  closeModal();
  ctx.heroCleanup?.();
  ctx.heroCleanup = null;
  ctx.petals?.destroy?.();
  ctx.petals = null;
  if (ctx.petalHandler) {
    window.removeEventListener('studio:change', ctx.petalHandler);
    window.removeEventListener('studio:atmosphere', ctx.petalHandler);
    ctx.petalHandler = null;
  }
  document.body.classList.remove('nav-open');

  const main = qs('#main');
  if (!main) return;

  let html = '';
  let mount = null;

  switch (route.view) {
    case 'home':
      html = renderHome();
      mount = () => mountHome(ctx);
      break;
    case 'works':
      html = renderWorks();
      mount = mountWorks;
      break;
    case 'work': {
      html = renderWork(route.slug);
      if (!html) { html = renderNotFound(); route.view = 'notfound'; }
      else mount = () => mountWork(route.slug);
      break;
    }
    case 'articles':
      html = renderArticles();
      mount = mountArticles;
      break;
    case 'article': {
      html = renderArticle(route.slug);
      if (!html) { html = renderNotFound(); route.view = 'notfound'; }
      else mount = mountArticle;
      break;
    }
    case 'ideas':
      html = renderIdeas();
      mount = mountIdeas;
      break;
    case 'about':
      html = renderAbout();
      mount = mountAbout;
      break;
    case 'studio':
      html = renderStudio();
      mount = mountStudio;
      break;
    default:
      html = renderNotFound();
      route.view = 'notfound';
  }

  document.body.dataset.view = route.view;
  setActiveNav(route.view);
  updateTitle(route);
  main.innerHTML = html;
  applyCopy(main);
  reveal(main);
  mount?.();
  refreshEditable();

  if (!preserveScroll) window.scrollTo({ top: 0, behavior: 'auto' });
  if (!initial) main.classList.add('route-enter');
  setTimeout(() => main.classList.remove('route-enter'), 600);
}

function updateTitle(route) {
  const titles = {
    home: 'MYKEL — Cinema / Literature / Archive',
    works: 'Works — MYKEL',
    articles: 'The Review — MYKEL',
    ideas: 'The Idea Vault — MYKEL',
    about: 'About — MYKEL',
    studio: 'The Control Room — MYKEL',
    notfound: 'Room not found — MYKEL'
  };
  let title = titles[route.view] || titles.home;
  if (route.view === 'work') {
    const work = getWork(route.slug);
    if (work) title = `${work.title} — MYKEL`;
  }
  if (route.view === 'article') {
    const article = getArticle(route.slug);
    if (article) title = `${article.title} — MYKEL`;
  }
  document.title = title;
}
