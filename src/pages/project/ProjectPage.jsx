import { Link, useParams } from 'react-router-dom';
import site from '../../config/site.json';
import { getDirectory, getProject, getRelated, releasesFor, updatesFor } from '../../services/content.js';
import { formatDate } from '../../utils/format.js';
import usePageMeta from '../../hooks/usePageMeta.js';
import PageHeader from '../../components/PageHeader.jsx';
import Sections from '../../components/Sections.jsx';
import UpdateItem from '../../components/UpdateItem.jsx';
import { ProjectGallery, ProjectPreview } from '../../components/ProjectMedia.jsx';
import useProjectMedia from '../../hooks/useProjectMedia.js';
import RelatedLinks from '../../components/RelatedLinks.jsx';
import Icon from '../../components/Icon.jsx';
import NotFoundPage from '../notfound/NotFoundPage.jsx';

const STAGE_TEXT = { preparing: 'in release preparation', 'in-development': 'in development', concept: 'at concept stage', planned: 'planned' };

export default function ProjectPage({ category }) {
  const { slug } = useParams();
  const dir = getDirectory(category);
  const p = getProject(category, slug);
  usePageMeta(p ? { title: p.seoTitle || p.name, description: p.seoDescription || p.summary, path: `/${category}/${slug}`, image: p.shareImage || '/og-image.png', imageAlt: p.shareImageAlt || 'Asternel logo and wordmark on a black background' } : { title: 'Page not found' });
  const media = useProjectMedia(p?.media);
  if (!p) return <NotFoundPage />;

  const noun = dir.singular;
  const updatesTo = site.relatedCatalog[`updates-${category}`].to;
  const supportTo = site.relatedCatalog[`support-${category}`].to;
  const rels = releasesFor(slug);
  const ups = updatesFor(slug);
  const usable = p.status === 'available' && p.downloads.length > 0;
  const now = usable
    ? `${p.name} is available. Downloads are listed below.`
    : p.status === 'available'
      ? `${p.name} is marked available, but no download is published yet.`
      : `${p.name} is ${STAGE_TEXT[p.status]}. It cannot be downloaded or used yet. You can read about it here and follow its updates.`;
  const facts = [
    [category === 'games' ? 'Genre' : 'Type', p.genre || p.type],
    ['Stage', site.statuses[p.status].label],
    ['Platforms', p.platforms?.join(', ') || 'Not announced'],
    ['Latest version', p.version || 'No release yet'],
    ['Public release', p.release || 'Not announced']
  ];

  return (
    <>
      <PageHeader crumbs={[{ label: dir.title, to: `/${category}` }, { label: p.name }]} title={p.name} mark={{ slug: p.slug, name: p.name }} type={p.genre || p.type} status={p.status} intro={p.tagline} />
      <ProjectPreview shot={media.featured} />
      <div className="wrap detail">
        <div className="detail-main">
          <section className="block" aria-labelledby="ov-h">
            <h2 id="ov-h">Overview</h2>
            <p>{p.summary}</p>
            <dl className="facts wide">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </section>
          <section className="block" aria-labelledby="now-h">
            <h2 id="now-h">Current status</h2>
            <p>{now}</p>
            <p className="actions">
              {usable ? <a className="btn" href="#downloads">Download {p.name}</a> : <Link className="btn" to={updatesTo}>Read {noun} updates</Link>}
              <Link className="btn btn-ghost" to={supportTo}>Open {noun} support</Link>
            </p>
          </section>
          <ProjectGallery shots={media.gallery} />
          <Sections sections={p.sections} />
          <section className="block" id="downloads" aria-labelledby="dl-h">
            <h2 id="dl-h">Downloads</h2>
            {p.downloads.length > 0 ? (
              <ul className="rows">{p.downloads.map((d) => (
                <li key={d.url}><a className="row-name" href={d.url} rel="noopener noreferrer">{d.label}{/^https?:/.test(d.url) && <Icon name="external" />}</a>{d.platform && <span className="row-note">{d.platform}</span>}{d.sha256 && <span className="row-note">SHA-256: <code>{d.sha256}</code></span>}</li>
              ))}</ul>
            ) : <p className={p.downloadsNote ? 'callout' : undefined}>{p.downloadsNote || 'No downloads are available. A download appears here only when a real release exists.'}</p>}
          </section>
          <section className="block" aria-labelledby="rel-h">
            <h2 id="rel-h">Releases and changelog</h2>
            {rels.length ? rels.map((r) => (
              <article className="update" key={r.version}>
                <p className="meta"><span className="mono">{r.version}</span>{r.channel && <span className="mono">{r.channel}</span>}<time dateTime={r.date}>{formatDate(r.date)}</time></p>
                <ul>{r.notes.map((n) => <li key={n}>{n}</li>)}</ul>
              </article>
            )) : <p>No releases have been published.</p>}
          </section>
          <section className="block" aria-labelledby="up-h">
            <h2 id="up-h">Updates</h2>
            {ups.length ? ups.map((u) => <UpdateItem key={u.id} u={u} />) : <p>No updates for {p.name} yet. <Link to={updatesTo}>See {noun} updates</Link>.</p>}
          </section>
        </div>
        <aside className="detail-aside"><RelatedLinks items={getRelated(p.related)} /></aside>
      </div>
    </>
  );
}
