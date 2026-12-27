import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function Navbar({ lang, setLang, activeSection, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const items = PORTFOLIO_DATA.nav[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5 pointer-events-none">
      <div
        className={`pointer-events-auto mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 ${
          scrolled
            ? 'bg-canvas/85 backdrop-blur-md border border-mist shadow-[0_12px_32px_-12px_rgba(27,22,17,0.12)]'
            : 'bg-transparent border border-transparent'
        }`}
      >
        {/* Two-tone brand wordmark (hibareit.my.id style) */}
        <button
          type="button"
          onClick={() => handleNav('top')}
          className="text-base font-bold tracking-tight text-ink sm:text-[17px]"
        >
          {PORTFOLIO_DATA.profile.firstName}{' '}
          <span className="text-accent">{PORTFOLIO_DATA.profile.lastName}</span>
        </button>

        {/* Center text links with subtle warm cream active pill */}
        <nav className="hidden md:flex items-center gap-1">
          {items.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                  isActive ? 'text-ink font-semibold' : 'text-body hover:text-ink'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="hibareitActiveNav"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-ice border border-mist/80"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: ID/EN toggle + Accent pill CTA */}
        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-full bg-canvas/80 p-0.5 border border-mist text-[11px] font-bold">
            <button
              type="button"
              onClick={() => setLang('id')}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                lang === 'id' ? 'bg-ink text-canvas' : 'text-hint hover:text-ink'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                lang === 'en' ? 'bg-ink text-canvas' : 'text-hint hover:text-ink'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => handleNav('contact')}
            className="hidden sm:inline-flex items-center rounded-full bg-accent px-4 py-1.5 text-[13px] font-semibold text-white transition-all hover:bg-accentDark active:scale-[0.98]"
          >
            {lang === 'id' ? 'Kontak' : 'Contact'}
          </button>

          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex md:hidden h-8 w-8 items-center justify-center rounded-full border border-mist bg-canvas/90 text-ink"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto mx-auto mt-2 max-w-6xl rounded-3xl border border-mist bg-canvas/95 p-4 backdrop-blur-md elev-shadow md:hidden"
          >
            <div className="flex flex-col gap-1">
              {items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`rounded-2xl px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                    activeSection === item.id
                      ? 'bg-ice text-ink font-semibold'
                      : 'text-body hover:bg-blushSoft/60 hover:text-ink'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleNav('contact')}
                className="mt-2 rounded-2xl bg-accent px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                {lang === 'id' ? 'Kontak' : 'Contact'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
