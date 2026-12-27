import { useState } from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function Hero({ lang, onNavigate }) {
  const t = PORTFOLIO_DATA.hero[lang];
  const { constellationNodes, constellationEdges } = PORTFOLIO_DATA.hero;
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointer({ x, y });
  };

  return (
    <section
      onMouseMove={handlePointerMove}
      onMouseLeave={() => setPointer({ x: 0, y: 0 })}
      className="sticky top-0 z-0 flex min-h-[100svh] flex-col justify-between overflow-hidden bg-canvas pt-20 pb-8 sm:pt-20 sm:pb-8"
    >
      {/* Subtle warm ambient radial washes matching hibareit.my.id lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 50% at 15% 15%, rgba(245, 184, 203, 0.28) 0%, transparent 70%), radial-gradient(50% 45% at 88% 80%, rgba(229, 136, 99, 0.18) 0%, transparent 70%), radial-gradient(45% 40% at 75% 20%, rgba(201, 59, 107, 0.08) 0%, transparent 70%)',
        }}
      />

      {/* Interactive Constellation Node-and-Edge Skill Graph */}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-45 transition-transform duration-700 ease-out"
        style={{
          transform: `translate3d(${pointer.x * -10}px, ${pointer.y * -8}px, 0)`,
        }}
      >
        {constellationEdges.map(([a, b], i) => (
          <line
            key={i}
            x1={constellationNodes[a].x}
            y1={constellationNodes[a].y}
            x2={constellationNodes[b].x}
            y2={constellationNodes[b].y}
            stroke="#c8b9a9"
            strokeWidth="0.14"
            strokeOpacity="0.65"
          />
        ))}
        {constellationNodes.map((n) => (
          <circle
            key={n.label}
            cx={n.x}
            cy={n.y}
            r={n.size * 0.09}
            fill={n.accent ? '#c93b6b' : '#776c61'}
            fillOpacity={n.accent ? 0.8 : 0.45}
          />
        ))}
      </svg>

      {/* Perimeter constellation labels (desktop only, positioned clear of headline & portrait) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block transition-transform duration-700 ease-out"
        style={{
          transform: `translate3d(${pointer.x * -14}px, ${pointer.y * -10}px, 0)`,
        }}
      >
        {constellationNodes.map((n) => (
          <span
            key={n.label}
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
            className="absolute -translate-x-1/2 translate-y-2.5 whitespace-nowrap text-[11px] font-medium tracking-wide text-hint/75"
          >
            {n.label}
          </span>
        ))}
      </div>

      {/* Floating 3D-shaded Glossy Primitives */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden transition-transform duration-500 ease-out"
        style={{
          transform: `translate3d(${pointer.x * 16}px, ${pointer.y * 10}px, 0)`,
        }}
      >
        <div className="orb-float absolute -left-6 top-[40%] sm:left-[5%] h-20 w-20 sm:h-28 sm:w-28 rounded-full torus-chrome opacity-85" />
        <div className="orb-float-alt absolute -right-5 top-[38%] sm:right-[7%] h-16 w-16 sm:h-24 sm:w-24 rounded-full orb-rose opacity-85" />
        <div className="orb-float absolute right-[4%] bottom-[22%] sm:right-[10%] sm:bottom-[16%] h-20 w-20 sm:h-28 sm:w-28 rounded-full torus-ring opacity-85" />
        <div className="orb-float-alt hidden sm:block absolute left-[12%] bottom-[20%] h-14 w-14 rounded-full orb-peach opacity-80" />
        <div className="orb-float hidden md:block absolute left-[22%] top-[19%] h-9 w-9 rounded-full orb-chrome opacity-75" />
      </div>

      {/* Center Display Title + Clean Portrait */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 py-2 sm:px-6">
        <motion.h1
          initial={{ opacity: 1, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.05, 0.7, 0.1, 1] }}
          className="text-center font-sans text-[clamp(2.15rem,6.6vw,5.9rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.04em] text-ink select-none"
        >
          <span>TASYA ALYA </span>
          <span className="text-gradient-brand">KAMILA</span>
        </motion.h1>

        {/* Clean Portrait Centerpiece — never overlaps title on mobile */}
        <motion.div
          initial={{ opacity: 1, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.05, 0.7, 0.1, 1] }}
          className="relative mt-5 sm:mt-2 md:-mt-3 w-[230px] sm:w-[270px] md:w-[295px]"
        >
          <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-t-[999px] rounded-b-3xl bg-ice shadow-[0_30px_56px_-22px_rgba(27,22,17,0.22)] ring-1 ring-white/90">
            <img
              src={PORTFOLIO_DATA.profile.heroPhoto}
              alt="Tasya Alya Kamila"
              className="h-full w-full object-cover object-[50%_42%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-canvas via-canvas/35 to-transparent"
            />
          </div>
        </motion.div>
      </div>

      {/* Bottom Hero Bar */}
      <motion.div
        initial={{ opacity: 1, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.05, 0.7, 0.1, 1] }}
        className="relative z-10 mx-auto mt-3 flex w-full max-w-6xl flex-col gap-4 px-4 sm:flex-row sm:items-end sm:justify-between sm:px-6"
      >
        <div>
          <p className="text-[13px] font-semibold text-ink sm:text-[15px]">{t.roleLine}</p>
          <p className="mt-0.5 text-xs text-body sm:text-[13px]">{t.subLine}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => onNavigate('works')}
            className="rounded-full bg-accent px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_8px_22px_-6px_rgba(201,59,107,0.45)] transition-all hover:bg-accentDark active:scale-[0.98]"
          >
            {t.ctaPrimary}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="rounded-full border border-mist bg-canvas/90 px-5 py-2.5 text-[13px] font-semibold text-ink backdrop-blur-sm transition-all hover:border-blush hover:bg-blushSoft/60"
          >
            {t.ctaSecondary}
          </button>
          <div className="flex items-center gap-3.5 text-[13px] font-medium text-body">
            <a
              href={PORTFOLIO_DATA.profile.links.instagram}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-accent"
            >
              Instagram ↗
            </a>
            <a
              href={PORTFOLIO_DATA.profile.links.tiktok}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-accent"
            >
              TikTok ↗
            </a>
            <a
              href={PORTFOLIO_DATA.profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-accent"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
