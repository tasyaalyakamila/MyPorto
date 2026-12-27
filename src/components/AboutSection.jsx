import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';

function CountUpStat({ target, suffix, label, accent }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 950;
    const start = performance.now();
    let raf;

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(target * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <div ref={ref}>
      <p
        className={`text-3xl font-bold tracking-tight sm:text-4xl ${
          accent ? 'text-accent' : 'text-ink'
        }`}
      >
        {val}
        {suffix}
      </p>
      <p className="mt-1.5 text-xs leading-snug text-body sm:text-[13px]">{label}</p>
    </div>
  );
}

export default function AboutSection({ lang }) {
  const t = PORTFOLIO_DATA.about[lang];

  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: Portrait with minimal geometric orbit accents (hibareit.my.id aesthetic) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.05, 0.7, 0.1, 1] }}
          className="relative mx-auto w-full max-w-[360px] lg:col-span-5"
        >
          {/* Thin geometric orbit rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-5 top-10 h-44 w-44 rounded-full border-2 border-accent/65"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-4 bottom-8 h-24 w-24 rounded-full border border-peach/70"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-7 top-6 h-5 w-5 rounded-full border-2 border-peach"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-2 top-8 text-2xl font-light text-accent"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-3 bottom-16 h-0 w-0 border-l-[8px] border-r-[8px] border-b-[14px] border-l-transparent border-r-transparent border-b-blush -rotate-12"
          />

          <div className="relative z-10 aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-mist bg-ice elev-shadow">
            <img
              src={PORTFOLIO_DATA.profile.aboutPhoto}
              alt="Tasya Alya Kamila"
              loading="lazy"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </motion.div>

        {/* Right: Masked split-word heading, concise bio & 4-col count-up KPIs */}
        <div className="lg:col-span-7">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, ease: [0.05, 0.7, 0.1, 1] }}
            className="text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-ink sm:text-5xl"
          >
            <span className="block overflow-hidden">{t.headingLine1}</span>
            <span className="block overflow-hidden text-gradient-rose">{t.headingLine2}</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.05, 0.7, 0.1, 1] }}
            className="mt-6 space-y-4 text-[15px] leading-relaxed text-body sm:text-base"
          >
            <p>{t.p1}</p>
            <p>{t.p2}</p>
          </motion.div>

          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-mist pt-8 sm:grid-cols-4">
            {t.stats.map((s) => (
              <CountUpStat
                key={s.label}
                target={s.target}
                suffix={s.suffix}
                label={s.label}
                accent={s.accent}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
