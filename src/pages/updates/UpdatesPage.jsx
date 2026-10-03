import { useSearchParams } from 'react-router-dom';
import site from '../../config/site.json';
import { getUpdates } from '../../services/content.js';
import usePageMeta from '../../hooks/usePageMeta.js';
import PageHeader from '../../components/PageHeader.jsx';
import UpdateItem from '../../components/UpdateItem.jsx';

export default function UpdatesPage() {
  usePageMeta({ title: 'Updates', description: 'Announcements and development updates from Asternel.', path: '/updates' });
  const [params, setParams] = useSearchParams();
  const raw = params.get('category');
  const cat = raw && site.updateCategories[raw] ? raw : 'all';
  const setCat = (k) => setParams(k === 'all' ? {} : { category: k }, { replace: true });
  const list = getUpdates().filter((u) => cat === 'all' || u.category === cat);
  return (
    <>
      <PageHeader title="Updates" intro="Announcements, development updates and security notices, newest first." />
      <div className="wrap block">
        <div className="chips" role="group" aria-label="Filter by category">
          <button type="button" aria-pressed={cat === 'all'} onClick={() => setCat('all')}>All</button>
          {Object.entries(site.updateCategories).map(([k, label]) => (
            <button key={k} type="button" aria-pressed={cat === k} onClick={() => setCat(k)}>{label}</button>
          ))}
        </div>
        <div aria-live="polite">
          {list.length ? list.map((u) => <UpdateItem key={u.id} u={u} />) : <p className="empty">No updates in this category yet.</p>}
        </div>
      </div>
    </>
  );
}
