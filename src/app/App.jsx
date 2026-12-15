import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import SiteLayout from '../layouts/SiteLayout.jsx';
import HomePage from '../pages/home/HomePage.jsx';

const DownloadsPage = lazy(() => import('../pages/downloads/DownloadsPage.jsx'));
const DirectoryPage = lazy(() => import('../pages/directory/DirectoryPage.jsx'));
const ProjectPage = lazy(() => import('../pages/project/ProjectPage.jsx'));
const InfoPage = lazy(() => import('../pages/info/InfoPage.jsx'));
const SupportPage = lazy(() => import('../pages/support/SupportPage.jsx'));
const UpdatesPage = lazy(() => import('../pages/updates/UpdatesPage.jsx'));
const LegalIndexPage = lazy(() => import('../pages/legal/LegalIndexPage.jsx'));
const LegalDocumentPage = lazy(() => import('../pages/legal/LegalDocumentPage.jsx'));
const CookiePreferencesPage = lazy(() => import('../pages/legal/CookiePreferencesPage.jsx'));
const NotFoundPage = lazy(() => import('../pages/notfound/NotFoundPage.jsx'));

const DIRECTORIES = ['apps', 'games', 'tools'];
const INFO_PAGES = ['os', 'community', 'developers', 'careers', 'about', 'security', 'account'];

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="downloads" element={<DownloadsPage />} />
        {DIRECTORIES.map((c) => (
          <Route key={c} path={c}>
            <Route index element={<DirectoryPage category={c} />} />
            <Route path=":slug" element={<ProjectPage category={c} />} />
          </Route>
        ))}
        {INFO_PAGES.map((k) => (
          <Route key={k} path={k} element={<InfoPage pageKey={k} />} />
        ))}
        <Route path="support" element={<SupportPage />} />
        <Route path="updates" element={<UpdatesPage />} />
        <Route path="legal">
          <Route index element={<LegalIndexPage />} />
          <Route path="cookie-preferences" element={<CookiePreferencesPage />} />
          <Route path=":slug" element={<LegalDocumentPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
