import { Link } from 'react-router-dom';
import PageHeader from '../../components/PageHeader.jsx';
import StatusBadge from '../../components/StatusBadge.jsx';
import { registry } from '../../services/content.js';
import usePageMeta from '../../hooks/usePageMeta.js';
import Icon from '../../components/Icon.jsx';
import '../../styles/gc-launch.css';

const GROUPS = [
  { title: 'Applications', description: 'Software built for everyday communication and creativity.', area: 'Apps', path: '/apps' },
  { title: 'Games', description: 'Interactive worlds and experiences from Asternel.', area: 'Games', path: '/games' },
  { title: 'Developer tools', description: 'Tools for building, editing and shipping software.', area: 'Tools', path: '/tools' },
  { title: 'Operating system', description: 'The foundations of the Asternel computing platform.', area: 'OS', path: '/os' }
];

export default function DownloadsPage() {
  usePageMeta({ title: 'Downloads', description: 'Explore Asternel software, projects and their current release availability.', path: '/downloads' });
  const projects = registry();
  return (
    <>
      <PageHeader
        title="Downloads"
        intro="One place for Asternel software and releases. Projects are shown with their real status; download links appear only when a public release is available."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Downloads' }]}
      />
      {projects.some((project) => project.slug === 'gc' && project.status === 'preparing') && (
        <section className="wrap gc-download-feature" aria-labelledby="gc-download-title">
          <div className="gc-download-feature__copy">
            <p className="eyebrow">FEATURED APP · FIRST PUBLIC VERSION</p>
            <h2 id="gc-download-title">GC<span>.</span></h2>
            <p>Social connection, messaging and a space built around people. GC version 1.0.0 is preparing for launch.</p>
            <div className="gc-download-feature__meta">
              <span className="badge" data-status="preparing">Preparing for launch</span>
              <span className="mono">VERSION 1.0.0</span>
            </div>
            <Link className="btn" to="/apps/gc">Explore GC <Icon name="arrow-right" /></Link>
          </div>
          <div className="gc-download-feature__side">
            <span className="gc-download-feature__glyph">GC</span>
            <span className="mono">DOWNLOADS OPEN AFTER RELEASE</span>
          </div>
        </section>
      )}
      <section className="wrap block downloads-intro">
        <p className="eyebrow">ASTERNEL SOFTWARE DIRECTORY</p>
        <h2>Made to be explored.<br />Released when ready.</h2>
        <p className="muted-copy">Browse by category or check the current status of each project. An in-development project is not a downloadable product.</p>
      </section>
      {GROUPS.map((group) => {
        const items = projects.filter((project) => project.area === group.area);
        return (
          <section className="wrap block download-group" key={group.area}>
            <div className="download-group__heading">
              <div><p className="eyebrow">{group.area.toUpperCase()}</p><h2>{group.title}</h2><p className="muted-copy">{group.description}</p></div>
              <Link className="text-link" to={group.path}>Explore category <Icon name="arrow-right" /></Link>
            </div>
            {items.length ? (
              <div className="download-list">
                {items.map((item) => (
                  <article className="download-row" key={item.path}>
                    <div><h3>{item.name}</h3><p>{item.slug === 'gc' ? 'Version 1.0.0 is preparing for its first public launch.' : 'View project details and current release availability.'}</p></div>
                    <div className="download-row__status"><StatusBadge status={item.status} />{item.version ? <span className="mono">{item.slug === 'gc' ? `VERSION ${item.version} · PREPARING` : item.version}</span> : <span className="mono muted-copy">No public release</span>}</div>
                    <Link className="download-row__link" to={item.path} aria-label={'View ' + item.name}>View project <Icon name="arrow-right" /></Link>
                  </article>
                ))}
              </div>
            ) : <p className="empty-state">No projects are listed in this category yet.</p>}
          </section>
        );
      })}
    </>
  );
}
