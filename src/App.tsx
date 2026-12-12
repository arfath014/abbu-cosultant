import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollProgress } from './components/ScrollProgress';
import { WhatsAppButton } from './components/WhatsAppButton';
import { PageTransition } from './components/PageTransition';

const Home = lazy(() => import('./pages/Home').then((m) => ({ default: m.Home })));
const About = lazy(() => import('./pages/About').then((m) => ({ default: m.About })));
const Services = lazy(() => import('./pages/Services').then((m) => ({ default: m.Services })));
const TwoWheelers = lazy(() =>
  import('./pages/TwoWheelers').then((m) => ({ default: m.TwoWheelers }))
);
const RexineWork = lazy(() =>
  import('./pages/RexineWork').then((m) => ({ default: m.RexineWork }))
);
const GalleryPage = lazy(() =>
  import('./pages/GalleryPage').then((m) => ({ default: m.GalleryPage }))
);
const Contact = lazy(() => import('./pages/Contact').then((m) => ({ default: m.Contact })));
const NotFound = lazy(() => import('./pages/NotFound').then((m) => ({ default: m.NotFound })));

function RouteFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-[#17212B]">
      <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[#B69A6A]">
        <span className="h-2 w-2 animate-pulse rounded-full bg-[#B69A6A]" />
        <span>Loading Page...</span>
      </div>
    </div>
  );
}

function ScrollHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const timer = window.setTimeout(() => {
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 120);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);

  return null;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <Suspense fallback={<RouteFallback />}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <PageTransition>
                <Home />
              </PageTransition>
            }
          />
          <Route
            path="/about"
            element={
              <PageTransition>
                <About />
              </PageTransition>
            }
          />
          <Route
            path="/services"
            element={
              <PageTransition>
                <Services />
              </PageTransition>
            }
          />
          <Route
            path="/two-wheelers"
            element={
              <PageTransition>
                <TwoWheelers />
              </PageTransition>
            }
          />
          <Route
            path="/rexine-work"
            element={
              <PageTransition>
                <RexineWork />
              </PageTransition>
            }
          />
          <Route
            path="/gallery"
            element={
              <PageTransition>
                <GalleryPage />
              </PageTransition>
            }
          />
          <Route
            path="/contact"
            element={
              <PageTransition>
                <Contact />
              </PageTransition>
            }
          />
          <Route
            path="*"
            element={
              <PageTransition>
                <NotFound />
              </PageTransition>
            }
          />
        </Routes>
      </AnimatePresence>
    </Suspense>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollHandler />
      <ScrollProgress />
      <div className="flex min-h-screen flex-col bg-[#17212B] text-[#F2EFE8]">
        <Navbar />
        <main className="relative z-10 flex-1">
          <AnimatedRoutes />
        </main>
        <Footer />
        <WhatsAppButton floating />
      </div>
    </BrowserRouter>
  );
}

export default App;
