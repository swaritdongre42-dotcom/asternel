import { Link } from 'react-router-dom';
import { getLegal } from '../../services/content.js';
import usePageMeta from '../../hooks/usePageMeta.js';
import PageHeader from '../../components/PageHeader.jsx';

export default function LegalIndexPage() {
  usePageMeta({ title: 'Asternel Legal Center — Terms, Privacy and Policies', description: 'Browse Asternel website terms, privacy information, cookie policy, security disclosure and other policy documents. These documents are draft frameworks and are not yet in effect.', path: '/legal' });
  const { meta, documents } = getLegal();
  return (
    <>
      <PageHeader title="Legal center" intro={meta.entity} />
      <div className="wrap block">
        <p className="callout">{meta.review}</p>
        <dl className="facts wide">
          <div><dt>Version</dt><dd>{meta.version}</dd></div>
          <div><dt>Last updated</dt><dd>{meta.updated}</dd></div>
          <div><dt>Registered entity details</dt><dd><code className="placeholder">{meta.entityDetails}</code></dd></div>
        </dl>
        <ul className="rows">
          {documents.map((d) => <li key={d.slug}><Link className="row-name" to={`/legal/${d.slug}`}>{d.title}</Link><span className="row-note">{d.summary}</span></li>)}
          <li><Link className="row-name" to="/legal/cookie-preferences">Cookie preferences</Link><span className="row-note">Allow or withdraw functional storage.</span></li>
        </ul>
      </div>
    </>
  );
}
