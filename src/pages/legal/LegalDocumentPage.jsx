import { useParams } from 'react-router-dom';
import site from '../../config/site.json';
import { getLegal, getLegalDoc } from '../../services/content.js';
import usePageMeta from '../../hooks/usePageMeta.js';
import PageHeader from '../../components/PageHeader.jsx';
import Sections from '../../components/Sections.jsx';
import Contact from '../../components/Contact.jsx';
import NotFoundPage from '../notfound/NotFoundPage.jsx';

export default function LegalDocumentPage() {
  const { slug } = useParams();
  const doc = getLegalDoc(slug);
  const { meta } = getLegal();
  usePageMeta(doc ? { title: doc.seoTitle || `${doc.title} — Asternel Legal Center`, description: doc.seoDescription || doc.summary, path: `/legal/${slug}` } : { title: 'Page not found' });
  if (!doc) return <NotFoundPage />;
  return (
    <>
      <PageHeader crumbs={[{ label: 'Legal center', to: '/legal' }, { label: doc.title }]} title={doc.title} intro={doc.summary} />
      <div className="wrap block">
        <dl className="facts wide">
          <div><dt>Version</dt><dd>{meta.version}</dd></div>
          <div><dt>Effective date</dt><dd>{meta.effective}</dd></div>
          <div><dt>Last updated</dt><dd>{meta.updated}</dd></div>
        </dl>
        <p className="callout">{meta.review}</p>
      </div>
      <div className="wrap">
        <Sections sections={doc.sections} />
        <section className="block" aria-labelledby="lc-h">
          <h2 id="lc-h">Contact</h2>
          <p>Questions about this document: <Contact value={slug === 'privacy' ? site.contacts.privacy : site.contacts.legal} /></p>
        </section>
      </div>
    </>
  );
}
