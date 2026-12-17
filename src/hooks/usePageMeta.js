import { useEffect } from 'react';
import site from '../config/site.json';

const setMeta = (attr, name, content) => {
  let el = document.head.querySelector(`meta[${attr}="${name}"]`);
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, name); document.head.appendChild(el); }
  el.setAttribute('content', content);
};

const domain = site.domain.startsWith('http://') || site.domain.startsWith('https://')
  ? site.domain
  : 'https://' + site.domain;
const base = domain.replace(/\/$/, '');

const absoluteImageUrl = (image) => {
  if (image.startsWith('http://') || image.startsWith('https://')) return image;
  return base + (image.startsWith('/') ? '' : '/') + image;
};

export default function usePageMeta({
  title,
  description = '',
  path = null,
  noIndex = false,
  image = '/og-image.png',
  imageAlt = 'Asternel logo and wordmark on a black background'
}) {
  useEffect(() => {
    const full = title ? (title.toLowerCase().includes(site.name.toLowerCase()) ? title : `${title} | ${site.name}`) : `${site.name}: ${site.tagline}`;
    const imageUrl = absoluteImageUrl(image);
    document.title = full;
    setMeta('name', 'description', description);
    if (noIndex) setMeta('name', 'robots', 'noindex, follow');
    else document.head.querySelector('meta[name="robots"]')?.remove();
    setMeta('property', 'og:title', full);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', site.name);
    setMeta('property', 'og:image', imageUrl);
    setMeta('property', 'og:image:alt', imageAlt);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', full);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', imageUrl);
    setMeta('name', 'twitter:image:alt', imageAlt);
    let link = document.head.querySelector('link[rel="canonical"]');
    if (path !== null) {
      if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link); }
      link.href = base + path;
      setMeta('property', 'og:url', base + path);
    } else {
      link?.remove();
      document.head.querySelector('meta[property="og:url"]')?.remove();
    }
  }, [title, description, path, noIndex, image, imageAlt]);
}
