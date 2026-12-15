import { useEffect } from 'react';
import site from '../config/site.json';

const setMeta = (attr, name, content) => {
  let el = document.head.querySelector(`meta[${attr}="${name}"]`);
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, name); document.head.appendChild(el); }
  el.setAttribute('content', content);
};

export default function usePageMeta({ title, description = '', path = null, noIndex = false }) {
  useEffect(() => {
    const full = title ? `${title} | ${site.name}` : `${site.name}: ${site.tagline}`;
    document.title = full;
    setMeta('name', 'description', description);
    if (noIndex) setMeta('name', 'robots', 'noindex, follow');
    else document.head.querySelector('meta[name="robots"]')?.remove();
    setMeta('property', 'og:title', full);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', site.name);
    setMeta('property', 'og:image', 'https://asternel.vercel.app/og-image.png');
    setMeta('property', 'og:image:alt', 'Asternel logo and wordmark on a black background');
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:image', 'https://asternel.vercel.app/og-image.png');
    const base = /^https?:\/\//.test(site.domain)
      ? site.domain.replace(/\/$/, '')
      : site.domain && !site.domain.includes('[ASTERNEL_DOMAIN]')
        ? `https://${site.domain.replace(/\/$/, '')}`
        : null;
    let link = document.head.querySelector('link[rel="canonical"]');
    if (base && path !== null) {
      if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link); }
      link.href = base + path;
      setMeta('property', 'og:url', base + path);
    } else link?.remove();
  }, [title, description, path, noIndex]);
}
