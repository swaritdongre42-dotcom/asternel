import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import site from '../../config/site.json';
import { getDirectory } from '../../services/content.js';
import usePageMeta from '../../hooks/usePageMeta.js';
import PageHeader from '../../components/PageHeader.jsx';
import StatusBadge from '../../components/StatusBadge.jsx';
import ProjectLogo from '../../components/ProjectLogo.jsx';
import Icon from '../../components/Icon.jsx';

const isExternal = (u) => /^https?:/.test(u);

export default function DirectoryPage({ category }) {
  const dir = getDirectory(category);
  usePageMeta({ title: dir.seoTitle || dir.title, description: dir.seoDescription || dir.description, path: `/${category}` });
  const [q, setQ] = useState('');
  const [stage, setStage] = useState('all');
  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return dir.items.filter((i) => (stage === 'all' || i.status === stage) && `${i.name} ${i.type} ${i.genre || ''} ${i.summary}`.toLowerCase().includes(needle));
  }, [dir, q, stage]);

  return (
    <>
      <PageHeader title={dir.title} intro={dir.description} />
      <div className="wrap block">
        <div className="filters" role="search">
          <label>Search {dir.title.toLowerCase()}<input type="search" value={q} onChange={(e) => setQ(e.target.value)} /></label>
          <label>Stage
            <select value={stage} onChange={(e) => setStage(e.target.value)}>
              <option value="all">All stages</option>
              {Object.entries(site.statuses).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
            </select>
          </label>
          <p className="count" aria-live="polite">{list.length} of {dir.items.length} listed</p>
        </div>
        {list.length === 0 ? (
          <p className="empty">No {dir.singular} matches. Clear the search or the stage filter.</p>
        ) : (
          <ul className="entries">
            {list.map((i) => (
              <li key={i.slug}>
                <article>
                  <div className="entry-id">
                    <ProjectLogo slug={i.slug} name={i.name} size="md" />
                    <div>
                      <h2><Link to={`/${category}/${i.slug}`}>{i.name}</Link></h2>
                      <p className="meta"><span className="mono">{i.genre || i.type}</span><StatusBadge status={i.status} /></p>
                    </div>
                  </div>
                  <div className="entry-body">
                    <p>{i.summary}</p>
                    <Link className="more" to={`/${category}/${i.slug}`}>{dir.verb} {i.name}<Icon name="arrow-right" /></Link>
                  </div>
                  <dl className="facts inline">
                    <div><dt>Platforms</dt><dd>{i.platforms?.join(', ') || 'Not announced'}</dd></div>
                    <div><dt>Latest version</dt><dd>{i.version || 'No release yet'}</dd></div>
                    {i.downloads?.length > 0 && (
                      <div><dt>Download</dt><dd>{i.downloads.map((d) => <a key={d.url} href={d.url} rel="noopener noreferrer">{d.label}{isExternal(d.url) && <Icon name="external" />}</a>)}</dd></div>
                    )}
                  </dl>
                </article>
              </li>
            ))}
          </ul>
        )}
        <p className="count">More {dir.singular}s are listed here as they are announced.</p>
      </div>
    </>
  );
}
