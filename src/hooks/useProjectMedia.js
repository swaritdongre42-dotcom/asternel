import { useEffect, useState } from 'react';

// Screenshots are declared in the project's data (media.dir + media.screenshots) and served from public/.
// Only files that actually exist are shown, so a missing screenshot never renders a broken image.
// A HEAD request is enough to check: when a file is missing the host answers with the HTML app shell, not an image.
async function isImage(src) {
  try {
    const res = await fetch(src, { method: 'HEAD' });
    return res.ok && (res.headers.get('content-type') || '').startsWith('image/');
  } catch {
    return false;
  }
}

export default function useProjectMedia(media) {
  const shots = (media?.screenshots || []).map((s) => ({ ...s, src: `${media.dir}${s.file}` }));
  const key = shots.map((s) => s.src).join('|');
  const [found, setFound] = useState(null);

  useEffect(() => {
    if (!key) return undefined;
    let alive = true;
    Promise.all(shots.map((s) => isImage(s.src))).then((flags) => {
      if (alive) setFound(new Set(shots.filter((_, i) => flags[i]).map((s) => s.src)));
    });
    return () => { alive = false; };
  }, [key]);

  const live = found ? shots.filter((s) => found.has(s.src)) : [];
  return { featured: live.find((s) => s.featured) || null, gallery: live.filter((s) => !s.featured) };
}
