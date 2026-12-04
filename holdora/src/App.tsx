import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Intro } from './components/Intro';
import { BackToTop } from './components/BackToTop';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetail } from './pages/ProductDetail';
import { Collections } from './pages/Collections';
import { Technology } from './pages/Technology';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { NotFound } from './pages/NotFound';

const INTRO_KEY = 'holdora-intro-seen';

export default function App() {
  const location = useLocation();
  // The intro plays once per browser session and is never replayed on navigation.
  const [introOpen, setIntroOpen] = useState(() => sessionStorage.getItem(INTRO_KEY) !== '1');

  const closeIntro = () => {
    sessionStorage.setItem(INTRO_KEY, '1');
    setIntroOpen(false);
  };

  // Reset scroll on route change (not on hash links).
  useEffect(() => {
    if (!location.hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname, location.hash]);

  // Lock scroll while the intro is visible.
  useEffect(() => {
    document.body.style.overflow = introOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [introOpen]);

  return (
    <div className="flex min-h-screen flex-col">
      {introOpen && <Intro onDone={closeIntro} />}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/technology" element={<Technology />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
