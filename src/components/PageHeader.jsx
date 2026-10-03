import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge.jsx';
import ProjectLogo from './ProjectLogo.jsx';

export default function PageHeader({ title, intro, status, type, crumbs, mark }) {
  const head = (
    <div>
      <h1>{title}</h1>
      {(type || status) && <p className="meta">{type && <span className="mono">{type}</span>}{status && <StatusBadge status={status} />}</p>}
    </div>
  );
  return (
    <div className="page-head">
      <div className="wrap">
        {crumbs && (
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol>{crumbs.map((c) => <li key={c.label}>{c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>)}</ol>
          </nav>
        )}
        {mark ? <div className="identity"><ProjectLogo slug={mark.slug} name={mark.name} size="lg" />{head}</div> : head}
        {intro && <p className="lede">{intro}</p>}
      </div>
    </div>
  );
}
