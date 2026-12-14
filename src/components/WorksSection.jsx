import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, CheckCircle2, Sparkles, Play, Eye } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import TopographyCanvas from './TopographyCanvas';

const FILTER_TABS = {
  id: [
    { key: 'all', label: 'Semua Karya' },
    { key: 'content', label: 'Konten & Reels' },
    { key: 'innovation', label: 'Learning Innovation & HKI' },
    { key: 'awards', label: 'PKM-VGK & Prestasi' },
    { key: 'speaking', label: 'MC & Speaking' },
  ],
  en: [
    { key: 'all', label: 'All Works' },
    { key: 'content', label: 'Content & Reels' },
    { key: 'innovation', label: 'Learning Innovation & HKI' },
    { key: 'awards', label: 'PKM-VGK & Awards' },
    { key: 'speaking', label: 'MC & Speaking' },
  ],
};

const ACCENT_MAP = {
  softPink: 'border-softPink bg-blush/50',
  powderBlue: 'border-powderBlue bg-skyMist/55',
  butterYellow: 'border-butterYellow bg-butterYellow/35',
};

export default function WorksSection({ lang, activeFilter, setActiveFilter }) {
  const [selectedWork, setSelectedWork] = useState(null);
  const tabs = FILTER_TABS[lang];

  const filtered =
    activeFilter === 'all'
      ? PORTFOLIO_DATA.works
      : PORTFOLIO_DATA.works.filter((w) => w.category === activeFilter);

  return (
    <section id="works" className="relative bg-ivory">
      {/* Dark Espresso Portal Cut Banner (Inspired by Eka Wahyu's dark-to-light transition) */}
      <div className="relative overflow-hidden bg-espressoDeep py-16 text-ivory sm:py-20">
        <TopographyCanvas variant="dark" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 text-center sm:px-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-softPink"
          >
            {lang === 'id' ? 'ARSIP KARYA & PRESTASI' : 'SELECTED WORKS & ACHIEVEMENTS'}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-3 font-serif text-4xl font-bold tracking-tight sm:text-6xl"
          >
            PORTO<span className="italic font-normal text-softPink">FOLIO</span>
          </motion.h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-cream/80 sm:text-base">
            {lang === 'id'
              ? 'Karya inovasi pembelajaran, HKI, PKM-VGK, konten Google Gemini, dan pengalaman MC & moderator.'
              : 'Learning innovations, HKI, PKM-VGK, Google Gemini content, and MC/moderator highlights.'}
          </p>
        </div>
        {/* Seamless gradient dissolve back into ivory */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-ivory"
        />
      </div>

      {/* Main Bento Works Grid */}
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        {/* Segmented Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 rounded-3xl border border-mist bg-white p-2 soft-tabbar-shadow sm:inline-flex sm:rounded-full">
          {tabs.map((tab) => {
            const active = activeFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveFilter(tab.key)}
                className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  active ? 'text-white' : 'text-inkMuted hover:text-espresso'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="worksFilterPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-roseAccent shadow-[0_6px_16px_rgba(200,90,112,0.3)]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Bento Cards */}
        <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                onClick={() => setSelectedWork(item)}
                className={`group cursor-pointer rounded-3xl border bg-white p-6 soft-card-shadow flex flex-col justify-between ${
                  item.featured ? 'md:col-span-2 lg:col-span-2' : ''
                } border-mist hover:border-softPink`}
              >
                <div>
                  {/* Visual Header Strip */}
                  <div
                    className={`mb-5 flex items-center justify-between rounded-2xl border px-4 py-3 ${
                      ACCENT_MAP[item.accent]
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-espresso">
                      <Sparkles className="h-3.5 w-3.5 text-roseAccent" />
                      {item.badge[lang]}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-inkMuted">
                      {item.year}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-bold leading-snug text-espresso group-hover:text-roseAccent transition-colors sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-semibold text-inkMuted">
                    {item.subtitle[lang]}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-inkMuted">
                    {item.summary[lang]}
                  </p>
                </div>

                <div className="mt-6 flex items-end justify-between gap-4 border-t border-mist/70 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-cream px-2.5 py-1 text-[11px] font-semibold text-espresso"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-roseAccent">
                    {lang === 'id' ? 'Detail' : 'Details'}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Featured Reels & TikTok Content Examples */}
        <div className="mt-16 border-t border-mist pt-14">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-roseAccent">
                {lang === 'id' ? 'Contoh Konten' : 'Content Samples'}
              </p>
              <h3 className="mt-1.5 font-serif text-2xl font-bold text-espresso sm:text-3xl">
                Instagram Reels &amp;{' '}
                <span className="italic font-semibold text-roseAccent">TikTok</span>
              </h3>
            </div>
            <div className="flex flex-wrap gap-3 text-xs font-semibold">
              <a
                href={PORTFOLIO_DATA.profile.links.instagram}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-mist bg-white px-3.5 py-1.5 text-espresso hover:border-softPink hover:bg-blush/50"
              >
                IG @tsyalykmla ↗
              </a>
              <a
                href={PORTFOLIO_DATA.profile.links.tiktok}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-mist bg-white px-3.5 py-1.5 text-espresso hover:border-powderBlue hover:bg-skyMist/60"
              >
                TikTok @c4151um ↗
              </a>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PORTFOLIO_DATA.contentShowcase.map((reel) => (
              <motion.a
                key={reel.id}
                href={reel.url}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -4 }}
                className="group rounded-2xl border border-mist bg-white p-5 soft-card-shadow flex flex-col justify-between hover:border-softPink"
              >
                <div>
                  <div
                    className={`mb-4 flex items-center justify-between rounded-xl border px-3 py-2 ${reel.tint}`}
                  >
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-espresso">
                      <Play className="h-3 w-3 fill-roseAccent text-roseAccent" />
                      {reel.platform} · {reel.handle}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-inkMuted">
                      <Eye className="h-3 w-3" />
                      {reel.views}
                    </span>
                  </div>

                  <h4 className="font-serif text-base font-bold text-espresso group-hover:text-roseAccent transition-colors">
                    {reel.title[lang]}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-inkMuted">
                    {reel.desc[lang]}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-mist/70 pt-3">
                  <span className="text-[11px] font-semibold text-roseAccent inline-flex items-center gap-1">
                    {lang === 'id' ? 'Tonton Konten' : 'Watch Content'}
                    <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedWork && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedWork(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-espressoDeep/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-mist bg-ivory p-6 shadow-2xl sm:p-8 custom-scrollbar"
            >
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelectedWork(null)}
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-mist bg-white text-espresso transition-colors hover:bg-blush"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-blush px-3 py-1 font-mono text-[11px] font-bold text-roseAccent">
                {selectedWork.badge[lang]} · {selectedWork.year}
              </span>

              <h3 className="mt-4 font-serif text-2xl font-bold text-espresso sm:text-3xl">
                {selectedWork.title}
              </h3>
              <p className="mt-1 text-sm font-semibold text-inkMuted">
                {selectedWork.subtitle[lang]}
              </p>

              <p className="mt-5 text-sm leading-relaxed text-espresso/90 sm:text-base">
                {selectedWork.summary[lang]}
              </p>

              <div className="mt-6 rounded-2xl border border-mist bg-white p-5">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-roseAccent">
                  {lang === 'id' ? 'Kontribusi & Cakupan' : 'Key Deliverables'}
                </p>
                <ul className="mt-3 space-y-2.5">
                  {selectedWork.deliverables[lang].map((d) => (
                    <li key={d} className="flex items-start gap-2.5 text-sm text-espresso">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-roseAccent" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedWork.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-mist bg-cream px-3 py-1 text-xs font-semibold text-espresso"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
