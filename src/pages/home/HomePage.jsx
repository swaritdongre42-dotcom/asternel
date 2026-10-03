import { Link } from 'react-router-dom';
import site from '../../config/site.json';
import { latestUpdates, registry } from '../../services/content.js';
import usePageMeta from '../../hooks/usePageMeta.js';
import StatusBadge from '../../components/StatusBadge.jsx';
import UpdateItem from '../../components/UpdateItem.jsx';
import ProjectLogo from '../../components/ProjectLogo.jsx';
import Icon from '../../components/Icon.jsx';

export default function HomePage() {
  usePageMeta({ description: site.description, path: '/' });
  const reg = registry();
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>Apps, games, developer tools and an operating system, built as one ecosystem.</h1>
          <p className="lede">Asternel is an independent technology ecosystem in development. Every project on this site shows its real stage, and nothing is listed as available until it is.</p>
          <p className="actions">
            <a className="btn" href="#ecosystem">See project status</a>
            <Link className="btn btn-ghost" to="/updates">Read updates</Link>
          </p>
        </div>
      </section>

      <section id="ecosystem" className="wrap block" aria-labelledby="eco-h">
        <h2 id="eco-h">Project status</h2>
        <p>Every Asternel project and its current stage. A release appears here only when one exists.</p>
        <div className="table-scroll" role="region" aria-label="Project status table" tabIndex={0}>
          <table>
            <caption className="sr-only">Asternel projects and their stages</caption>
            <thead><tr><th scope="col">Project</th><th scope="col">Area</th><th scope="col">Stage</th><th scope="col">Latest release</th></tr></thead>
            <tbody>
              {reg.map((r) => (
                <tr key={r.path}>
                  <th scope="row"><span className="name-cell"><ProjectLogo slug={r.slug} name={r.name} size="sm" /><Link to={r.path}>{r.name}</Link></span></th>
                  <td>{r.area}</td>
                  <td><StatusBadge status={r.status} /></td>
                  <td>{r.version || 'None yet'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <dl className="facts wide legend">
          {Object.values(site.statuses).map((s) => <div key={s.label}><dt>{s.label}</dt><dd>{s.meaning}</dd></div>)}
        </dl>
      </section>

      <section className="wrap block" aria-labelledby="explore-h">
        <h2 id="explore-h">Explore the ecosystem</h2>
        <ul className="tiles">
          {site.categories.map((c) => (
            <li key={c.key}>
              <Link className="tile" to={c.to}>
                <Icon name={c.icon} className="icon-lg" />
                <h3>{c.label}</h3>
                <p>{c.blurb}</p>
                <span className="tile-foot">
                  <span className="mono">{reg.filter((r) => r.area === c.label).length} listed</span>
                  <span className="tile-cta">{c.cta}<Icon name="arrow-right" /></span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap block" aria-labelledby="upd-h">
        <h2 id="upd-h">Latest updates</h2>
        {latestUpdates(3).map((u) => <UpdateItem key={u.id} u={u} />)}
        <p><Link className="more" to="/updates">Read all updates<Icon name="arrow-right" /></Link></p>
      </section>

      <section className="wrap block" aria-labelledby="plat-h">
        <h2 id="plat-h">Developers, community, security and support</h2>
        <ul className="tiles">
          {site.platform.map((c) => (
            <li key={c.to}><Link className="tile" to={c.to}><Icon name={c.icon} className="icon-lg" /><h3>{c.label}</h3><p>{c.blurb}</p><span className="tile-foot"><span className="tile-cta">{c.cta}<Icon name="arrow-right" /></span></span></Link></li>
          ))}
        </ul>
      </section>

      <section className="wrap block" aria-labelledby="co-h">
        <h2 id="co-h">Company</h2>
        <p>{site.entity}</p>
        <p>No team, office, funding or customer information is published at this time. <Link to="/about">About Asternel</Link></p>
      </section>
    </>
  );
}
