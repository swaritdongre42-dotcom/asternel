import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Icon from './Icon.jsx';

const NAV = [
  { label: 'Downloads', to: '/downloads' },
  { label: 'About', to: '/about' },
  { label: 'Community', to: '/community' },
  { label: 'Updates', to: '/updates' },
  { label: 'Support', to: '/support' }
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (event) => event.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link to="/" className="brand-lockup" aria-label="Asternel home">
          <img src="/asternel-icon-master.png" alt="" className="brand-symbol" />
          <span className="wordmark">ASTERNEL</span>
        </Link>
        <nav id="site-nav" className={`nav${open ? ' open' : ''}`} aria-label="Main navigation">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} className="nav-link">{item.label}</NavLink>
          ))}
        </nav>
        <Link className="header-cta" to="/downloads">Explore <Icon name="arrow-right" /></Link>
        <button type="button" className="menu-btn" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen((value) => !value)}>
          <span>{open ? 'Close' : 'Menu'}</span><Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  );
}
