import { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const MARQUEE_POS = {
  '/images/fpmipa-upi.jpg': 'object-[50%_58%]',
  '/images/beasiswa-unggulan.jpg': 'object-[50%_58%]',
  '/images/learning-innovation-impact.jpg': 'object-[50%_42%]',
  '/images/labschool-upi.jpg': 'object-[50%_50%]',
  '/images/hero-portrait.jpg': 'object-[50%_42%]',
  '/images/cafe-lifestyle.jpg': 'object-[50%_30%]',
  '/images/kebaya-outdoor.jpg': 'object-[50%_32%]',
};

export default function MarqueeStrip({ lang }) {
  const [paused, setPaused] = useState(false);
  const items = [...PORTFOLIO_DATA.marquee, ...PORTFOLIO_DATA.marquee];

  return (
    <div className="pt-8 pb-4 sm:pt-10">
      <div className="overflow-hidden">
        <div className={`marquee-track gap-4 sm:gap-5 px-4 ${paused ? 'is-paused' : ''}`}>
          {items.map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              className="group relative h-44 w-60 shrink-0 overflow-hidden rounded-2xl border border-mist bg-ice sm:h-52 sm:w-72"
            >
              <img
                src={item.image}
                alt={item.label}
                loading="lazy"
                className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${MARQUEE_POS[item.image] || 'object-center'}`}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-inkDeep/55 to-transparent"
              />
              <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-ink backdrop-blur-sm shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                <span>{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-3 flex max-w-6xl justify-end px-4 sm:px-6">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="text-[12px] font-medium text-hint transition-colors hover:text-ink"
        >
          {paused
            ? lang === 'id'
              ? 'Lanjutkan gerakan'
              : 'Resume motion'
            : lang === 'id'
            ? 'Jeda gerakan'
            : 'Pause motion'}
        </button>
      </div>
    </div>
  );
}
