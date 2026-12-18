import apps from '../data/apps.json';
import games from '../data/games.json';
import tools from '../data/tools.json';
import updates from '../data/updates.json';
import legal from '../data/legal.json';
import pages from '../data/pages.json';
import faq from '../data/faq.json';
import releases from '../data/releases.json';
import site from '../config/site.json';

const newestFirst = (a, b) => b.date.localeCompare(a.date);

// Release schema (src/data/releases.json):
// { project: slug, version, date: 'YYYY-MM-DD', channel?, notes: [string], downloads: [{ label, url, platform? }] }
// A project's version and downloads come only from its newest release, so nothing can be listed without a real release.
export const releasesFor = (slug) => releases.filter((r) => r.project === slug).sort(newestFirst);
const enrich = (p) => {
  const latest = releasesFor(p.slug)[0];
  // Only https links are ever exposed. A project becomes 'available' automatically once its newest release has one.
  const downloads = (latest?.downloads || []).filter((d) => /^https:\/\//.test(d.url));
  return { ...p, version: latest?.version || p.preparingVersion || null, downloads, status: downloads.length ? 'available' : p.status };
};
const directories = Object.fromEntries(
  Object.entries({ apps, games, tools }).map(([c, d]) => [c, { ...d, items: d.items.map(enrich) }])
);

export const getDirectory = (c) => directories[c];
export const getProject = (c, slug) => directories[c]?.items.find((p) => p.slug === slug) || null;
export const getPage = (key) => pages[key];
export const getFaq = () => faq;
export const getLegal = () => legal;
export const getLegalDoc = (slug) => legal.documents.find((d) => d.slug === slug) || null;
export const getUpdates = () => [...updates].sort(newestFirst);
export const latestUpdates = (n) => getUpdates().slice(0, n);
export const updatesFor = (slug) => getUpdates().filter((u) => u.projects?.includes(slug));

export function registry() {
  const rows = Object.entries(directories).flatMap(([c, d]) =>
    d.items.map((p) => ({ slug: p.slug, name: p.name, area: d.title, path: `/${c}/${p.slug}`, status: p.status, version: p.version }))
  );
  const os = pages.os.registry;
  return [...rows, { slug: 'os', name: os.name, area: 'OS', path: '/os', status: os.status, version: releasesFor('os')[0]?.version || null }];
}

export const getRelated = (keys = []) => keys.map((k) => ({ key: k, ...site.relatedCatalog[k] })).filter((r) => r.to);

export function projectRef(slug) {
  if (slug === 'os') return { slug, name: pages.os.registry.name, path: '/os' };
  for (const [c, d] of Object.entries(directories)) {
    const p = d.items.find((i) => i.slug === slug);
    if (p) return { slug, name: p.name, path: `/${c}/${p.slug}` };
  }
  return null;
}
