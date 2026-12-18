import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CONSENT_CATEGORIES, getConsent, setConsent, withdrawConsent } from '../../services/preferences.js';
import usePageMeta from '../../hooks/usePageMeta.js';
import PageHeader from '../../components/PageHeader.jsx';

export default function CookiePreferencesPage() {
  usePageMeta({ title: 'Cookie preferences', description: 'Choose which optional browser storage Asternel may use.', path: '/legal/cookie-preferences', noIndex: true });
  const [c, setC] = useState(getConsent());
  const [msg, setMsg] = useState('');
  const toggle = (e) => { setC(setConsent({ functional: e.target.checked })); setMsg('Preference saved on this device.'); };
  const withdraw = () => { withdrawConsent(); setC(getConsent()); setMsg('All stored choices were removed from this device.'); };
  return (
    <>
      <PageHeader crumbs={[{ label: 'Legal center', to: '/legal' }, { label: 'Cookie preferences' }]} title="Cookie preferences" intro="This site runs no analytics or advertising. Only the storage below can be used." />
      <div className="wrap block">
        <ul className="rows">
          {CONSENT_CATEGORIES.map((cat) => (
            <li key={cat.id}>
              <label className="row-name check">
                <input type="checkbox" checked={cat.locked ? true : !!c[cat.id]} disabled={cat.locked || !cat.inUse} onChange={cat.id === 'functional' ? toggle : undefined} />
                {cat.label}
              </label>
              <span className="row-note">{cat.desc}{cat.locked ? ' Always on.' : ''}</span>
            </li>
          ))}
        </ul>
        <p><button type="button" className="btn btn-ghost" onClick={withdraw}>Withdraw and clear stored choices</button></p>
        <p role="status">{msg}</p>
        <p>See the <Link to="/legal/cookies">Cookie Policy</Link> for details.</p>
      </div>
    </>
  );
}
