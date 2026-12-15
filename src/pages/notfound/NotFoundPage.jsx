import { Link } from 'react-router-dom';
import usePageMeta from '../../hooks/usePageMeta.js';
import PageHeader from '../../components/PageHeader.jsx';

export default function NotFoundPage() {
  usePageMeta({ title: 'Page not found', description: 'This address does not match a page on Asternel.', noIndex: true });
  return (
    <>
      <PageHeader title="Page not found" intro="This address does not match a page on this site." />
      <div className="wrap block links">
        <Link to="/">Home</Link><Link to="/apps">Apps</Link><Link to="/games">Games</Link><Link to="/tools">Tools</Link><Link to="/os">OS</Link><Link to="/support">Support</Link>
      </div>
    </>
  );
}
