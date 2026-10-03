import { Link } from 'react-router-dom';
import site from '../config/site.json';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-cols">
          {site.footerGroups.map((g) => (
            <nav key={g.title} aria-label={g.title}>
              <h2 className="foot-h">{g.title}</h2>
              <ul>{g.links.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}</ul>
            </nav>
          ))}
        </div>
        <p className="fine">&copy; {new Date().getFullYear()} {site.name}. {site.entity}</p>
      </div>
    </footer>
  );
}
