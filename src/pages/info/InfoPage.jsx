import { getPage, getRelated } from '../../services/content.js';
import usePageMeta from '../../hooks/usePageMeta.js';
import PageHeader from '../../components/PageHeader.jsx';
import Sections from '../../components/Sections.jsx';
import RelatedLinks from '../../components/RelatedLinks.jsx';
import CareersForm from '../../components/CareersForm.jsx';

export default function InfoPage({ pageKey }) {
  const p = getPage(pageKey);
  const related = getRelated(p.related);
  usePageMeta({ title: p.seoTitle || p.title, description: p.seoDescription || p.description, path: `/${pageKey}` });
  return (
    <>
      <PageHeader title={p.title} intro={p.intro} status={p.status} mark={p.registry ? { slug: pageKey, name: p.registry.name } : undefined} />
      <div className={`wrap${related.length ? ' detail' : ''}`}>
        <div className="detail-main">
          <Sections sections={p.sections} />
          {pageKey === 'careers' && <CareersForm />}
        </div>
        {related.length > 0 && <aside className="detail-aside"><RelatedLinks items={related} /></aside>}
      </div>
    </>
  );
}
