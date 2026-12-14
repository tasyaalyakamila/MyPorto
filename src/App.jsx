import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DossierFolders from './components/DossierFolders';
import WorksSection from './components/WorksSection';
import JourneySection from './components/JourneySection';
import GalleryAndDocuments from './components/GalleryAndDocuments';
import ContactFooter from './components/ContactFooter';
import MusicPlayer from './components/MusicPlayer';

const SECTION_IDS = ['hero', 'services', 'works', 'journey', 'gallery', 'certificates', 'contact'];

export default function App() {
  const [lang, setLang] = useState('id');
  const [activeSection, setActiveSection] = useState('hero');
  const [worksFilter, setWorksFilter] = useState('all');

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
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
        { rootMargin: '-35% 0px -45% 0px' }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectFolderCategory = (categoryKey) => {
    setWorksFilter(categoryKey);
    scrollToSection('works');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-ivory text-espresso">
        <Navbar
          lang={lang}
          setLang={setLang}
          activeSection={activeSection}
          onNavigate={scrollToSection}
        />
        <main>
          <Hero lang={lang} onNavigate={scrollToSection} />
          <DossierFolders lang={lang} onSelectCategory={handleSelectFolderCategory} />
          <WorksSection
            lang={lang}
            activeFilter={worksFilter}
            setActiveFilter={setWorksFilter}
          />
          <JourneySection lang={lang} />
          <GalleryAndDocuments lang={lang} />
          <ContactFooter lang={lang} onNavigate={scrollToSection} />
        </main>
        <MusicPlayer lang={lang} />
      </div>
    </MotionConfig>
  );
}
