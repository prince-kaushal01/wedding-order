import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import HomePage from '../pages/HomePage';

const WeddingInvitePage = lazy(() => import('../pages/WeddingInvitePage'));
const WeddingVideoPage = lazy(() => import('../pages/WeddingVideoPage'));
const Footer = lazy(() => import('../components/Footer'));

const PageLoader = () => (
  <div className="flex min-h-[60vh] items-center justify-center">
    <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#e13d6c]/25 border-t-[#e13d6c]" />
  </div>
);

/**
 * Primary screen shell combining the sticky Navbar, routed Pages, and Footer.
 */
const MainScreen = ({ theme, onToggleTheme }) => {
  const location = useLocation();

  useEffect(() => {
    const targetHref = location.state?.scrollTo;
    if (targetHref && targetHref !== '#top') {
      const timer = window.setTimeout(() => {
        const el = document.querySelector(targetHref);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname, location.state]);

  return (
    <div className="min-h-screen bg-[#fffbfa] text-[#2d1f24] transition-colors duration-300 dark:bg-[#120d10] dark:text-[#fbf4f6]">
      <Navbar theme={theme} onToggleTheme={onToggleTheme} />

      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<HomePage theme={theme} />} />
          <Route path="/wedding-invites" element={<WeddingInvitePage />} />
          <Route path="/wedding-videos" element={<WeddingVideoPage />} />
          <Route path="*" element={<HomePage theme={theme} />} />
        </Routes>
      </Suspense>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
};

export default MainScreen;
