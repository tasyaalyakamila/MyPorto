import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function Navbar({ lang, setLang, activeSection, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const items = PORTFOLIO_DATA.nav[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4 pointer-events-none">
      <div
        className={`pointer-events-auto mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 ${
          scrolled
            ? 'bg-ivory/80 backdrop-blur-md border border-mist/90 soft-tabbar-shadow'
            : 'bg-ivory/55 backdrop-blur-sm border border-mist/60'
        }`}
      >
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleNav('hero')}
          className="group flex items-center gap-2 text-left"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-softPink/70 text-espressoDeep transition-transform duration-300 group-hover:rotate-12">
            <Sparkles className="h-3.5 w-3.5 text-roseAccent" />
          </span>
          <span className="font-serif text-base font-bold tracking-tight text-espresso sm:text-lg">
            Tasya<span className="italic font-normal text-roseAccent"> Kamila</span>
          </span>
        </button>

        {/* Desktop Pill Nav */}
        <nav className="hidden md:flex items-center gap-1 rounded-full bg-cream/70 p-1 border border-mist/70">
          {items.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  isActive ? 'text-ivory' : 'text-inkMuted hover:text-espresso'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-espresso shadow-[0_4px_14px_rgba(61,40,30,0.22)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-full bg-cream p-0.5 border border-mist text-[11px] font-bold">
            <button
              type="button"
              onClick={() => setLang('id')}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                lang === 'id' ? 'bg-espresso text-ivory' : 'text-inkMuted hover:text-espresso'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                lang === 'en' ? 'bg-espresso text-ivory' : 'text-inkMuted hover:text-espresso'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => handleNav('contact')}
            className="hidden sm:inline-flex items-center rounded-full bg-roseAccent px-4 py-1.5 text-xs font-semibold text-white shadow-[0_6px_16px_rgba(200,90,112,0.28)] transition-all hover:bg-roseDeep hover:scale-[1.03] active:scale-[0.98]"
          >
            {lang === 'id' ? 'Kolaborasi' : 'Collaborate'}
          </button>

          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex md:hidden h-8 w-8 items-center justify-center rounded-full border border-mist bg-cream text-espresso"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto mx-auto mt-2 max-w-6xl rounded-3xl border border-mist bg-ivory/95 p-4 backdrop-blur-md soft-card-shadow md:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`rounded-2xl px-4 py-2.5 text-left text-sm font-semibold transition-colors ${
                    activeSection === item.id
                      ? 'bg-espresso text-ivory'
                      : 'text-espresso hover:bg-blush/60'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleNav('contact')}
                className="mt-2 rounded-2xl bg-roseAccent px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                {lang === 'id' ? 'Kolaborasi / Kontak' : 'Collaborate / Contact'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
