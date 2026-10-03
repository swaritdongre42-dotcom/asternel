const light = import.meta.glob('../assets/projects/*/logo.{svg,png,webp}', { eager: true, query: '?url', import: 'default' });
const dark = import.meta.glob('../assets/projects/*/logo-dark.{svg,png,webp}', { eager: true, query: '?url', import: 'default' });
const bySlug = (m) => Object.fromEntries(Object.entries(m).map(([k, v]) => [k.split('/').at(-2), v]));
const LIGHT = bySlug(light);
const DARK = bySlug(dark);

function initials(name) {
  const w = name.split(/[^A-Za-z0-9]+/).filter(Boolean);
  return (w.length > 1 ? w.map((x) => x[0]).join('') : w[0] || '').slice(0, 2).toUpperCase();
}

// Shows the project's real logo from src/assets/projects/<slug>/. Decorative: the name is always rendered beside it.
export default function ProjectLogo({ slug, name, size = 'md' }) {
  const src = LIGHT[slug];
  const darkSrc = DARK[slug];
  return (
    <span className={`logo logo-${size}${src ? '' : ' logo-empty'}`} aria-hidden="true">
      {src ? (
        <>
          <img className="logo-img logo-light" src={src} alt="" loading="lazy" decoding="async" />
          {darkSrc && <img className="logo-img logo-dark" src={darkSrc} alt="" loading="lazy" decoding="async" />}
        </>
      ) : <span className="logo-fallback">{initials(name)}</span>}
    </span>
  );
}
