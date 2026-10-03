import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import site from '../config/site.json';
import { currentTheme, toggleTheme } from '../services/preferences.js';
import Icon from './Icon.jsx';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(currentTheme());
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);
  const link = (n) => <NavLink key={n.to} to={n.to} className="nav-link">{n.label}</NavLink>;
  const next = theme === 'dark' ? 'light' : 'dark';
  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link to="/" className="wordmark" aria-label="Asternel home">Asternel</Link>
        <nav id="site-nav" className={`nav${open ? ' open' : ''}`} aria-label="Main">
          <div className="nav-group">{site.primaryNav.map(link)}</div>
          <div className="nav-group nav-secondary">{site.secondaryNav.map(link)}{link(site.accountNav)}</div>
        </nav>
        <button type="button" className="btn-quiet btn-theme" onClick={() => setTheme(toggleTheme())} aria-label={`Switch to ${next} theme`}>
          <Icon name={next === 'dark' ? 'moon' : 'sun'} />{next === 'dark' ? 'Dark' : 'Light'}
        </button>
        <button type="button" className="btn-quiet menu-btn" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen((o) => !o)}>
          <Icon name={open ? 'close' : 'menu'} />{open ? 'Close' : 'Menu'}
        </button>
      </div>
    </header>
  );
}
