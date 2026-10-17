function Shot({ s, eager = false }) {
  return (
    <figure className="shot">
      <a className="shot-frame" href={s.src} target="_blank" rel="noopener noreferrer">
        <img src={s.src} alt={s.alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
        <span className="sr-only"> (opens the full-size image in a new tab)</span>
      </a>
      <figcaption>{s.caption}</figcaption>
    </figure>
  );
}

export function ProjectPreview({ shot }) {
  if (!shot) return null;
  return (
    <section className="wrap preview" aria-labelledby="preview-h">
      <h2 id="preview-h" className="sr-only">Product preview</h2>
      <Shot s={shot} eager />
    </section>
  );
}

export function ProjectGallery({ shots }) {
  if (!shots.length) return null;
  return (
    <section className="block" aria-labelledby="gallery-h">
      <h2 id="gallery-h">Screenshots</h2>
      <ul className="shots">{shots.map((s) => <li key={s.file}><Shot s={s} /></li>)}</ul>
    </section>
  );
}
