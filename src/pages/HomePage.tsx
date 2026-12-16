import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { IntroStatement } from '../components/IntroStatement';
import { SelectedWorkSlider } from '../components/SelectedWorkSlider';
import { WorkIndex } from '../components/WorkIndex';
import { SkillsMarquee } from '../components/SkillsMarquee';
import { SkillsSection } from '../components/SkillsSection';
import { AboutSection } from '../components/AboutSection';
import { CredentialsSection } from '../components/CredentialsSection';
import { ContactFooter } from '../components/ContactFooter';
import { usePreferences } from '../context/PreferencesContext';

export function HomePage() {
  const location = useLocation();
  const { motionEnabled } = usePreferences();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: motionEnabled ? 'smooth' : 'auto' });
  };

  useEffect(() => {
    const stateTarget = (location.state as { scrollTo?: string } | null)?.scrollTo;
    const hashTarget = location.hash ? location.hash.slice(1) : undefined;
    const target = stateTarget || hashTarget;
    if (!target) return;

    const timer = window.setTimeout(() => {
      document.getElementById(target)?.scrollIntoView({
        behavior: motionEnabled ? 'smooth' : 'auto',
      });
    }, 60);

    return () => window.clearTimeout(timer);
  }, [location.state, location.hash, motionEnabled]);

  return (
    <div>
      <Header onNavigateSection={scrollToSection} />

      <main id="main-content">
        <Hero onScrollDown={() => scrollToSection('intro')} />
        <IntroStatement />
        <SelectedWorkSlider />
        <WorkIndex />
        <SkillsMarquee />
        <SkillsSection />
        <AboutSection />
        <CredentialsSection />
        <ContactFooter />
      </main>
    </div>
  );
}
