import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';

export default function RelatedLinks({ items, heading = 'Related', headingId = 'related-h', as: H = 'h2' }) {
  if (!items?.length) return null;
  return (
    <section className="related" aria-labelledby={headingId}>
      <H id={headingId} className="related-h">{heading}</H>
      <ul>
        {items.map((r) => (
          <li key={r.key}>
            <Link to={r.to}>
              <Icon name={r.icon} />
              <span><strong>{r.label}</strong><small>{r.note}</small></span>
              <Icon name="arrow-right" className="icon-end" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
