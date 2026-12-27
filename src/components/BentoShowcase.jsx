import { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ArrowRight, X, Check } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

// Per-image framing so Tasya's face is always nicely positioned
const IMG_POS = {
  '/images/fpmipa-upi.jpg': 'object-[50%_58%]',
  '/images/beasiswa-unggulan.jpg': 'object-[50%_58%]',
  '/images/learning-innovation-impact.jpg': 'object-[50%_42%]',
  '/images/labschool-upi.jpg': 'object-[50%_52%]',
  '/images/hero-portrait.jpg': 'object-[50%_42%]',
  '/images/cafe-lifestyle.jpg': 'object-[50%_30%]',
  '/images/kebaya-outdoor.jpg': 'object-[50%_32%]',
};

export default function BentoShowcase({ lang }) {
  const [selectedWork, setSelectedWork] = useState(null);

  return (
    <>
      {/* #works — Karya & Prestasi */}
      <section
        id="works"
        className="mx-auto max-w-6xl scroll-mt-20 border-t border-mist px-4 py-20 sm:px-6 sm:py-24"
      >
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 className="text-3xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
            {lang === 'id' ? 'Karya & Prestasi' : 'Works & Awards'}
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-body">
            {lang === 'id'
              ? 'Inovasi pembelajaran, HKI, PKM-VGK, dan peran kepemimpinan. Klik kartu untuk melihat detailnya.'
              : 'Learning innovations, HKI, PKM-VGK, and leadership highlights. Click any card for details.'}
          </p>
        </div>

        {/* Flex-based Bento Cards make badge/text overlap mathematically impossible */}
        <div className="mt-10 grid gap-5 md:grid-cols-3 md:auto-rows-[260px]">
          {PORTFOLIO_DATA.worksBento.map((item, idx) => {
            const pos = IMG_POS[item.image] || 'object-center';
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.05, 0.7, 0.1, 1] }}
                onClick={() => setSelectedWork(item)}
                className={`bento-card group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-mist bg-inkDeep p-5 sm:p-6 ${
                  item.featured
                    ? 'min-h-[430px] md:col-span-2 md:row-span-2 md:min-h-[540px]'
                    : 'min-h-[260px]'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover ${pos}`}
                />
                {/* Richer dark scrim so white copy always meets high contrast */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 ${
                    item.featured
                      ? 'bg-gradient-to-t from-inkDeep/95 via-inkDeep/65 to-inkDeep/25'
                      : 'bg-gradient-to-t from-inkDeep/95 via-inkDeep/58 to-inkDeep/20'
                  }`}
                />

                {/* Top row (flows cleanly above bottom content) */}
                <div className="relative z-10 flex justify-end">
                  <a
                    href={item.externalUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-ink shadow-sm backdrop-blur-sm transition-transform hover:scale-105"
                  >
                    <span>{item.externalLabel[lang]}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                {/* Bottom text content */}
                <div className="relative z-10 pt-8">
                  <p className="text-xs font-semibold text-blush">{item.role[lang]}</p>
                  <h3
                    className={`mt-1 font-bold leading-snug tracking-tight text-white ${
                      item.featured ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'
                    }`}
                  >
                    {item.title}
                  </h3>

                  {item.featured && (
                    <>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/90">
                        {item.summary[lang]}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm ring-1 ring-white/25"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </>
                  )}

                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-white transition-colors group-hover:text-blush">
                    <span>{lang === 'id' ? 'Lihat detail' : 'View details'}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* #content — Konten & Reels */}
      <section
        id="content"
        className="mx-auto max-w-6xl scroll-mt-20 border-t border-mist px-4 py-20 sm:px-6 sm:py-24"
      >
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 className="text-3xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
            {lang === 'id' ? 'Konten & Reels' : 'Content & Reels'}
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-body">
            {lang === 'id'
              ? 'Contoh video dan postingan pilihan dari Instagram @tsyalykmla dan TikTok @c4151um.'
              : 'Selected posts and short-form videos from Instagram @tsyalykmla and TikTok @c4151um.'}
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3 md:auto-rows-[260px]">
          {PORTFOLIO_DATA.contentBento.map((post, idx) => {
            const pos = IMG_POS[post.image] || 'object-center';
            return (
              <motion.a
                key={post.id}
                href={post.url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.05, 0.7, 0.1, 1] }}
                className={`bento-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-mist bg-inkDeep p-5 sm:p-6 ${
                  post.featured
                    ? 'min-h-[360px] md:col-span-2 md:row-span-2 md:min-h-[540px]'
                    : 'min-h-[250px]'
                }`}
              >
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover ${pos}`}
                />
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 ${
                    post.featured
                      ? 'bg-gradient-to-t from-inkDeep/95 via-inkDeep/62 to-inkDeep/25'
                      : 'bg-gradient-to-t from-inkDeep/95 via-inkDeep/55 to-inkDeep/20'
                  }`}
                />

                <div className="relative z-10 flex justify-end">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-ink shadow-sm backdrop-blur-sm transition-transform group-hover:scale-105">
                    <span>{post.views}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>

                <div className="relative z-10 pt-8">
                  <p className="text-xs font-semibold text-blush">{post.platform}</p>
                  <h3
                    className={`mt-1 font-bold leading-snug tracking-tight text-white ${
                      post.featured ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'
                    }`}
                  >
                    {post.title}
                  </h3>
                  {post.featured && (
                    <>
                      <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/90">
                        {post.summary[lang]}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {post.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium text-white ring-1 ring-white/25"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </>
                  )}
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-white transition-colors group-hover:text-blush">
                    <span>{lang === 'id' ? 'Tonton konten' : 'Watch post'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>
      </section>

      {/* Case-Study Modal portaled to document.body so it sits cleanly above the fixed navbar */}
      {createPortal(
        <AnimatePresence>
          {selectedWork && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedWork(null)}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-inkDeep/65 p-4 backdrop-blur-sm"
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="work-modal-title"
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.97 }}
                transition={{ duration: 0.25, ease: [0.05, 0.7, 0.1, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-surface p-6 elev-shadow sm:p-7 custom-scrollbar"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 id="work-modal-title" className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
                      {selectedWork.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-hint sm:text-sm">
                      {selectedWork.role[lang]} · {selectedWork.date}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={selectedWork.externalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="hidden sm:inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-accent hover:bg-blushSoft"
                    >
                      <span>{selectedWork.externalLabel[lang]}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      aria-label="Close modal"
                      onClick={() => setSelectedWork(null)}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-ink transition-colors hover:bg-ice"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-5 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-mist bg-ice">
                  <img
                    src={selectedWork.image}
                    alt={selectedWork.title}
                    className={`h-full w-full object-cover ${IMG_POS[selectedWork.image] || 'object-center'}`}
                  />
                </div>

                <p className="mt-5 text-sm leading-relaxed text-body sm:text-[15px]">
                  {selectedWork.summary[lang]}
                </p>

                <div className="mt-5 border-t border-mist pt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink">
                    {lang === 'id' ? 'Yang dikerjakan' : 'Contributions'}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {selectedWork.contributions[lang].map((line) => (
                      <li key={line} className="flex items-start gap-2.5 text-sm text-body">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {selectedWork.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-mist bg-canvas px-3 py-1 text-[11px] font-medium text-ink"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={selectedWork.externalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="sm:hidden inline-flex items-center gap-1 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-white"
                  >
                    <span>{selectedWork.externalLabel[lang]}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}
