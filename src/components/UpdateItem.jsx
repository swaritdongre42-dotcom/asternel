import { Link } from 'react-router-dom';
import site from '../config/site.json';
import { projectRef } from '../services/content.js';
import { formatDate } from '../utils/format.js';

export default function UpdateItem({ u }) {
  const refs = (u.projects || []).map(projectRef).filter(Boolean);
  return (
    <article className="update">
      <p className="meta"><time dateTime={u.date}>{formatDate(u.date)}</time><span className="mono">{site.updateCategories[u.category]}</span></p>
      <h3>{u.title}</h3>
      <p>{u.body}</p>
      {refs.length > 0 && <p className="links"><span className="mono">Related projects</span>{refs.map((r) => <Link key={r.slug} to={r.path}>{r.name}</Link>)}</p>}
      {u.link && <p><Link to={u.link}>Related page</Link></p>}
    </article>
  );
}
