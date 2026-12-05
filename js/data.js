/* ============================================================
   MYKEL — blank archive data
   The public archive starts empty. Everything is authored in
   the Control Room and stored in this browser.
   ============================================================ */

export const site = {
  name: 'MYKEL',
  title: 'Cinema / Literature / Archive',
  epigraph: '',
  epigraphCite: '',
  stamp: 'EST. 2026 // ARCHIVE'
};

export const works = [];
export const articles = [];
export const ideas = [];

export const profile = {
  name: 'MYKEL',
  role: '',
  location: '',
  status: '',
  manifesto: '',
  note: [],
  influences: {
    cinema: [],
    manga: [],
    sound: [],
    objects: []
  },
  desk: []
};

export const navItems = [
  { label: 'Works', href: '#/works', key: 'works' },
  { label: 'Articles', href: '#/articles', key: 'articles' },
  { label: 'Ideas', href: '#/ideas', key: 'ideas' },
  { label: 'About', href: '#/about', key: 'about' }
];

export const getWork = slug => works.find(w => w.slug === slug);
export const getArticle = slug => articles.find(a => a.slug === slug);

export function searchIndex() {
  return [
    { title: 'Works', meta: 'The archive', href: '#/works', kind: 'page' },
    { title: 'Articles', meta: 'The review', href: '#/articles', kind: 'page' },
    { title: 'Ideas', meta: 'The vault', href: '#/ideas', kind: 'page' },
    { title: 'About MYKEL', meta: 'Portrait / manifesto', href: '#/about', kind: 'page' },
    { title: 'The Control Room', meta: 'Private studio', href: '#/studio', kind: 'page' }
  ];
}
