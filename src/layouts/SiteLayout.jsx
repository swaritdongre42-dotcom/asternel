import { Suspense, useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import ParticleField from '../components/ParticleField.jsx';
import ScrollProgress from '../components/ScrollProgress.jsx';

export default function SiteLayout() {
  const { pathname } = useLocation();
  const main = useRef(null);
  useEffect(() => {
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <ParticleField />
      <ScrollProgress />
      <Header />
      <main id="main" ref={main} tabIndex={-1}>
        <Suspense fallback={<p className="wrap block" role="status">Loading...</p>}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
