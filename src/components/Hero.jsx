import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, FileText, Pause, Play, Camera } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import TopographyCanvas from './TopographyCanvas';

export default function Hero({ lang, onNavigate }) {
  const [marqueePaused, setMarqueePaused] = useState(false);
  const t = PORTFOLIO_DATA.hero[lang];
  const metrics = PORTFOLIO_DATA.metrics[lang];
  const marqueeItems = [...PORTFOLIO_DATA.hero.marquee, ...PORTFOLIO_DATA.hero.marquee];

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-ivory pt-28 pb-10 sm:pt-32 sm:pb-14"
    >
      <TopographyCanvas variant="light" />

      {/* Soft ambient pastel glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-softPink/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 -right-24 h-96 w-96 rounded-full bg-powderBlue/35 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-softPink bg-blush/80 px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-espresso">
              <Sparkles className="h-3.5 w-3.5 text-roseAccent" />
              <span>{t.eyebrow}</span>
            </div>

            <h1 className="font-serif text-4xl font-bold leading-[1.08] tracking-tight text-espresso sm:text-5xl lg:text-6xl">
              {t.headlineStart}{' '}
              <span className="italic font-semibold text-roseAccent">{t.headlineItalic1}</span>{' '}
              {t.headlineMid}{' '}
              <span className="relative inline-block italic font-semibold text-espressoDeep">
                {t.headlineItalic2}
                <span className="absolute -bottom-1 left-0 h-2.5 w-full -z-10 rounded-full bg-butterYellow/80" />
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-inkMuted sm:text-lg">
              {t.subtitle}
            </p>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('works')}
                className="inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-3 text-sm font-semibold text-ivory shadow-[0_10px_24px_rgba(61,40,30,0.22)] transition-all hover:bg-espressoDeep hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>{t.ctaPrimary}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('documents')}
                className="inline-flex items-center gap-2 rounded-full border border-mist bg-white/80 px-5 py-3 text-sm font-semibold text-espresso backdrop-blur-sm transition-all hover:border-softPink hover:bg-blush/60"
              >
                <FileText className="h-4 w-4 text-roseAccent" />
                <span>{t.ctaSecondary}</span>
              </button>

              <div className="flex items-center gap-3 pl-1 text-xs font-semibold text-inkMuted">
                <a
                  href={PORTFOLIO_DATA.profile.links.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-roseAccent"
                >
                  Instagram ↗
                </a>
                <a
                  href={PORTFOLIO_DATA.profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-roseAccent"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Scrapbook Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 24, rotate: 2 }}
            animate={{ opacity: 1, y: 0, rotate: 1.5 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-sm lg:col-span-5"
          >
            {/* Decorative pastel envelope / sticky note behind portrait */}
            <div
              aria-hidden="true"
              className="absolute -top-5 -left-5 h-32 w-40 -rotate-6 rounded-2xl border border-powderBlue bg-skyMist/90 p-3 shadow-sm"
            >
              <div className="h-2 w-12 rounded-full bg-powderBlue/80" />
              <div className="mt-2 h-2 w-20 rounded-full bg-powderBlue/50" />
            </div>

            {/* Soft pink washi tape */}
            <div
              aria-hidden="true"
              className="absolute -top-3 left-1/2 z-20 h-6 w-24 -translate-x-1/2 -rotate-2 rounded-sm bg-softPink/85 backdrop-blur-xs shadow-sm"
            />

            {/* Main Polaroid Card */}
            <div className="relative z-10 rounded-3xl border border-mist bg-white p-4 pb-5 soft-card-shadow">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-blush via-cream to-skyMist flex flex-col items-center justify-center p-6 text-center border border-mist/70">
                {/* Clean visual slot ready for Tasya's real photo */}
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-roseAccent shadow-sm">
                  <Camera className="h-7 w-7" />
                </div>
                <p className="mt-4 font-serif text-xl font-bold text-espresso">
                  Tasya Alya Kamila
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-inkMuted">
                  {t.photoPlaceholderNote}
                </p>
                <span className="mt-3 rounded-full bg-butterYellow/90 px-3 py-1 text-[11px] font-semibold text-espresso">
                  @tsyalykmla
                </span>

                {/* Floating badge */}
                <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-white/80 bg-white/80 px-3 py-2 backdrop-blur-md text-left">
                  <p className="text-[11px] font-bold text-espresso">
                    Google Student Ambassador ’26
                  </p>
                  <p className="text-[10px] text-inkMuted">
                    Beasiswa Unggulan ’25 · Pendidikan Kimia UPI
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between px-1">
                <span className="font-mono text-[11px] text-inkMuted">{t.photoCaption}</span>
                <span className="h-3 w-3 rounded-full bg-softPink ring-4 ring-blush" />
              </div>
            </div>

            {/* Butter-yellow stamp badge */}
            <div className="absolute -right-3 -bottom-4 z-20 rotate-6 rounded-2xl border border-mist bg-butterYellow px-3.5 py-2 shadow-md">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-espresso">
                EST. 2025 · UPI
              </p>
            </div>
          </motion.div>
        </div>

        {/* Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.22 }}
          className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
        >
          {metrics.map((m, idx) => (
            <div
              key={m.label}
              className={`rounded-2xl border p-4 transition-transform duration-300 hover:-translate-y-1 ${
                idx === 0
                  ? 'border-softPink bg-blush/55'
                  : idx === 2
                  ? 'border-powderBlue bg-skyMist/60'
                  : 'border-mist bg-white/85'
              }`}
            >
              <p className="font-serif text-2xl font-bold text-espresso sm:text-3xl">{m.value}</p>
              <p className="mt-1 text-xs font-bold text-espresso">{m.label}</p>
              <p className="mt-0.5 text-[11px] text-inkMuted">{m.sub}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Marquee Strip (Inspired by uploaded editorial image + Hibareit pause control) */}
      <div className="relative z-10 mt-12 border-y border-mist bg-cream/85 py-3">
        <div className="overflow-hidden">
          <div className={`animate-marquee items-center gap-8 ${marqueePaused ? 'paused' : ''}`}>
            {marqueeItems.map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="inline-flex items-center gap-4 whitespace-nowrap font-mono text-xs font-semibold tracking-widest text-espresso"
              >
                <span className="text-roseAccent">✦</span>
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
        <div className="mx-auto mt-2 flex max-w-6xl justify-end px-4 sm:px-6">
          <button
            type="button"
            onClick={() => setMarqueePaused((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-full border border-mist bg-white/80 px-2.5 py-1 text-[10px] font-semibold text-inkMuted transition-colors hover:text-espresso"
          >
            {marqueePaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
            <span>
              {marqueePaused
                ? lang === 'id'
                  ? 'Lanjutkan gerakan'
                  : 'Resume motion'
                : lang === 'id'
                ? 'Jeda gerakan'
                : 'Pause motion'}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
