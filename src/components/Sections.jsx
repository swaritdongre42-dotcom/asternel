import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge.jsx';

const slug = (t) => `s-${t.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

export default function Sections({ sections = [] }) {
  return sections.map((s) => (
    <section key={s.heading} className="block" aria-labelledby={slug(s.heading)}>
      <h2 id={slug(s.heading)}>{s.heading}</h2>
      {s.body?.map((p, i) => <p key={i}>{p}</p>)}
      {s.items?.length > 0 && (
        <ul className="rows">
          {s.items.map((i) => (
            <li key={i.name}>
              <span className="row-name">{i.name}</span>
              {i.status && <StatusBadge status={i.status} />}
              {i.note && <span className="row-note">{i.note}</span>}
            </li>
          ))}
        </ul>
      )}
      {s.links?.length > 0 && <p className="links">{s.links.map((l) => <Link key={l.to} to={l.to}>{l.label}</Link>)}</p>}
    </section>
  ));
}
