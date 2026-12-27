import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeStrip from './components/MarqueeStrip';
import AboutSection from './components/AboutSection';
import BentoShowcase from './components/BentoShowcase';
import SkillsTable from './components/SkillsTable';
import ExploreAndCertificates from './components/ExploreAndCertificates';
import DocumentsSection from './components/DocumentsSection';
import ContactFooter from './components/ContactFooter';
import MusicPlayer from './components/MusicPlayer';

const SECTION_IDS = ['works', 'content', 'skills', 'certificates', 'documents', 'contact'];

export default function App() {
  const [lang, setLang] = useState('id');
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    const onScrollTop = () => {
      if (window.scrollY < 400) setActiveSection('');
    };
    window.addEventListener('scroll', onScrollTop, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScrollTop);
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const observers = [];
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: '-32% 0px -48% 0px' }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const scrollToSection = (id) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-ink">
        <Navbar
          lang={lang}
          setLang={setLang}
          activeSection={activeSection}
          onNavigate={scrollToSection}
        />

        {/* Sticky Hero layered behind the rising rounded-top cream sheet */}
        <Hero lang={lang} onNavigate={scrollToSection} />

        {/* Rising Sheet (signature hibareit.my.id transition) */}
        <main className="relative z-10 rounded-t-[2.5rem] border-t border-mist bg-canvas sheet-shadow">
          <MarqueeStrip lang={lang} />
          <AboutSection lang={lang} />
          <BentoShowcase lang={lang} />
          <SkillsTable lang={lang} />
          <ExploreAndCertificates lang={lang} />
          <DocumentsSection lang={lang} />
          <ContactFooter lang={lang} onNavigate={scrollToSection} />
        </main>

        <MusicPlayer lang={lang} />
      </div>
    </MotionConfig>
  );
}
