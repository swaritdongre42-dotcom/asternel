import { readFileSync, writeFileSync } from 'node:fs';

const rd = (p) => JSON.parse(readFileSync(new URL(p, import.meta.url), 'utf8'));
const site = rd('../src/config/site.json');
const legal = rd('../src/data/legal.json');
const apps = rd('../src/data/apps.json');
const games = rd('../src/data/games.json');
const tools = rd('../src/data/tools.json');
const base = site.domain.startsWith('http://') || site.domain.startsWith('https://')
  ? site.domain.replace(/\/$/, '')
  : `https://${site.domain.replace(/\/$/, '')}`;

const directories = { apps, games, tools };
const projectPaths = Object.entries(directories).flatMap(([category, directory]) =>
  directory.items.map((item) => `/${category}/${item.slug}`)
);
const paths = [
  '/', '/downloads', '/os', '/community', '/developers', '/support', '/careers',
  '/about', '/account', '/security', '/updates', '/legal', '/legal/cookie-preferences',
  ...legal.documents.map((document) => `/legal/${document.slug}`),
  ...Object.keys(directories).map((category) => `/${category}`),
  ...projectPaths
];

const xml = (value) => String(value)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&apos;');

const imageEntries = tools.items
  .filter((item) => item.media?.screenshots?.length)
  .map((item) => ({
    path: `/tools/${item.slug}`,
    images: [
      ...(item.shareImage ? [{
        url: base + item.shareImage,
        title: item.name + " promotional preview",
        caption: item.shareImageAlt || item.name
      }] : []),
      ...item.media.screenshots.map((shot) => ({
        url: base + item.media.dir + shot.file,
        title: shot.caption || item.name,
        caption: shot.alt || shot.caption || item.name
      }))
    ]
  }));
const imagesByPath = new Map(imageEntries.map((entry) => [entry.path, entry.images]));

const urlEntries = paths.map((path) => {
  const images = (imagesByPath.get(path) || []).map((image) =>
    `    <image:image><image:loc>${xml(image.url)}</image:loc><image:title>${xml(image.title)}</image:title><image:caption>${xml(image.caption)}</image:caption></image:image>`
  );
  return [
    '  <url>',
    `    <loc>${xml(base + path)}</loc>`,
    ...images,
    '  </url>'
  ].join('\n');
});

writeFileSync(
  new URL('../public/sitemap.xml', import.meta.url),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urlEntries.join('\n')}\n</urlset>\n`
);
writeFileSync(
  new URL('../public/robots.txt', import.meta.url),
  `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`
);
