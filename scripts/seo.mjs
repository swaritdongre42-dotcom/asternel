import { readFileSync, writeFileSync } from 'node:fs';
const rd = (p) => JSON.parse(readFileSync(new URL(p, import.meta.url), 'utf8'));
const site = rd('../src/config/site.json');
const legal = rd('../src/data/legal.json');
const base = /^https?:\/\//.test(site.domain)
  ? site.domain.replace(/\/$/, '')
  : site.domain && !site.domain.includes('[ASTERNEL_DOMAIN]')
    ? `https://${site.domain.replace(/\/$/, '')}`
    : null;
if (!base) { console.warn('[seo] "domain" in src/config/site.json is still a placeholder; sitemap not generated.'); process.exit(0); }
const dirs = ['apps', 'games', 'tools'].flatMap((c) => [`/${c}`, ...rd(`../src/data/${c}.json`).items.map((i) => `/${c}/${i.slug}`)]);
const paths = ['/', '/downloads', '/os', '/community', '/developers', '/support', '/careers', '/about', '/account', '/security', '/updates', '/legal', '/legal/cookie-preferences', ...legal.documents.map((d) => `/legal/${d.slug}`), ...dirs];
writeFileSync(new URL('../public/sitemap.xml', import.meta.url), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${base}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(new URL('../public/robots.txt', import.meta.url), `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`);
