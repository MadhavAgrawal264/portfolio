import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PreferencesProvider, usePreferences } from './context/PreferencesContext';
import { Loader } from './components/Loader';
import { CustomCursor } from './components/CustomCursor';
import { HomePage } from './pages/HomePage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { PlaygroundPage } from './pages/PlaygroundPage';

gsap.registerPlugin(ScrollTrigger);

function AppShell() {
  const { motionEnabled } = usePreferences();
  const location = useLocation();

  // Lenis smooth scroll synced with GSAP ScrollTrigger
  useEffect(() => {
    if (!motionEnabled) {
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [motionEnabled]);

  // Refresh ScrollTrigger measurements when routes settle
  useEffect(() => {
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => window.clearTimeout(id);
  }, [location.pathname]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Loader />
      <CustomCursor />
      <div
        key={location.pathname}
        style={{
          animation: motionEnabled ? 'routeFadeIn 0.42s cubic-bezier(0.2, 0.7, 0.2, 1)' : 'none',
        }}
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/playground" element={<PlaygroundPage />} />
          <Route path="/work/:slug" element={<CaseStudyPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <style>{`
        @keyframes routeFadeIn {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
}

export function App() {
  return (
    <PreferencesProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <AppShell />
      </BrowserRouter>
    </PreferencesProvider>
  );
}

export default App;
