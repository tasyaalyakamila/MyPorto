import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const TONE_CLASSES = {
  pink: {
    back: 'bg-roseAccent/20 border-softPink',
    tab: 'bg-softPink text-espressoDeep',
    front: 'bg-gradient-to-b from-blush/95 to-softPink/85 border-softPink',
    sheet1: 'bg-white border-mist',
    sheet2: 'bg-butterYellow/85 border-butterYellow',
    pill: 'bg-white/85 text-espresso',
  },
  blue: {
    back: 'bg-powderBlue/35 border-powderBlue',
    tab: 'bg-powderBlue text-espressoDeep',
    front: 'bg-gradient-to-b from-skyMist/95 to-powderBlue/80 border-powderBlue',
    sheet1: 'bg-white border-mist',
    sheet2: 'bg-blush/85 border-softPink',
    pill: 'bg-white/85 text-espresso',
  },
  yellow: {
    back: 'bg-butterYellow/55 border-butterYellow',
    tab: 'bg-butterYellow text-espressoDeep',
    front: 'bg-gradient-to-b from-ivory/95 to-butterYellow/85 border-butterYellow',
    sheet1: 'bg-white border-mist',
    sheet2: 'bg-skyMist/90 border-powderBlue',
    pill: 'bg-white/85 text-espresso',
  },
  kraft: {
    back: 'bg-kraft/55 border-kraft',
    tab: 'bg-kraft text-espressoDeep',
    front: 'bg-gradient-to-b from-cream/95 to-kraft/85 border-kraft',
    sheet1: 'bg-white border-mist',
    sheet2: 'bg-blush/85 border-softPink',
    pill: 'bg-white/85 text-espresso',
  },
};

export default function DossierFolders({ lang, onSelectCategory }) {
  const handleMouseMove = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const py = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    el.style.setProperty('--px', px.toFixed(3));
    el.style.setProperty('--py', py.toFixed(3));
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.setProperty('--px', '0');
    e.currentTarget.style.setProperty('--py', '0');
  };

  return (
    <section id="services" className="relative bg-ivory py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-roseAccent">
              {lang === 'id' ? 'Bidang Fokus & Layanan' : 'Focus Areas & Services'}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-espresso sm:text-4xl">
              {lang === 'id' ? 'Cara aku ' : 'How I '}
              <span className="italic font-semibold text-roseAccent">
                {lang === 'id' ? 'berkarya & berkolaborasi' : 'create & collaborate'}
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-inkMuted">
            {lang === 'id'
              ? 'Arahkan kursor atau klik folder arsip di bawah untuk langsung melihat karya terkait.'
              : 'Hover or click any dossier folder below to jump straight to related works.'}
          </p>
        </div>

        {/* 4 Interactive 3D Dossier Folders */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PORTFOLIO_DATA.folders.map((folder, index) => {
            const tone = TONE_CLASSES[folder.tone];
            return (
              <motion.button
                key={folder.id}
                type="button"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                onClick={() => onSelectCategory(folder.filterKey)}
                className="dossier-folder group relative text-left pt-6 focus:outline-none"
              >
                <div className="dossier-body relative">
                  {/* Folder Tab */}
                  <div
                    className={`inline-flex items-center rounded-t-xl border border-b-0 px-3.5 py-1 font-mono text-[10px] font-bold tracking-wider ${tone.tab}`}
                  >
                    {folder.code}
                  </div>

                  {/* Back Plate */}
                  <div
                    className={`relative h-56 rounded-b-3xl rounded-tr-3xl border p-4 ${tone.back}`}
                  >
                    {/* Inner Peeking Sheets */}
                    <div
                      className={`dossier-sheet dossier-sheet-back absolute left-4 right-4 top-3 h-24 rounded-xl border p-3 shadow-sm ${tone.sheet2}`}
                    >
                      <div className="h-1.5 w-14 rounded-full bg-espresso/20" />
                    </div>
                    <div
                      className={`dossier-sheet dossier-sheet-front absolute left-3 right-3 top-6 h-28 rounded-xl border p-3 shadow-sm ${tone.sheet1}`}
                    >
                      <p className="font-mono text-[10px] font-semibold text-roseAccent">
                        {folder.sheetTitle}
                      </p>
                      <div className="mt-2 h-1.5 w-24 rounded-full bg-espresso/15" />
                      <div className="mt-1.5 h-1.5 w-16 rounded-full bg-espresso/10" />
                    </div>

                    {/* Hinged Front Cover */}
                    <div
                      className={`dossier-front absolute inset-x-0 bottom-0 top-14 flex flex-col justify-between overflow-hidden rounded-3xl border p-4 soft-card-shadow ${tone.front}`}
                    >
                      <div className="dossier-spec absolute inset-0" />
                      <div className="relative z-10">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-serif text-lg font-bold leading-snug text-espressoDeep">
                            {folder.title[lang]}
                          </h3>
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/80 text-espresso transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-espresso/85 line-clamp-2">
                          {folder.desc[lang]}
                        </p>
                      </div>

                      <div className="relative z-10 flex flex-wrap gap-1.5 pt-2">
                        {folder.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${tone.pill}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
