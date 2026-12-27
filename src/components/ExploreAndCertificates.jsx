import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const CERT_TABS = {
  id: [
    { key: 'all', label: 'Semua (14)' },
    { key: 'competition', label: 'Kompetisi & Prestasi' },
    { key: 'ai', label: 'AI & Google' },
    { key: 'leadership', label: 'Kepemimpinan & Acara' },
    { key: 'training', label: 'Pelatihan' },
  ],
  en: [
    { key: 'all', label: 'All (14)' },
    { key: 'competition', label: 'Competitions' },
    { key: 'ai', label: 'AI & Google' },
    { key: 'leadership', label: 'Leadership & Events' },
    { key: 'training', label: 'Training' },
  ],
};

const CAT_LABEL = {
  id: {
    competition: 'Kompetisi',
    ai: 'AI & Google',
    leadership: 'Acara',
    training: 'Pelatihan',
  },
  en: {
    competition: 'Competition',
    ai: 'AI & Google',
    leadership: 'Events',
    training: 'Training',
  },
};

export default function ExploreAndCertificates({ lang }) {
  const [certFilter, setCertFilter] = useState('all');
  const [activeTab, setActiveTab] = useState('certs');

  const certs =
    certFilter === 'all'
      ? PORTFOLIO_DATA.certificates
      : PORTFOLIO_DATA.certificates.filter((c) => c.category === certFilter);

  const jumpToPanel = (tab) => {
    setActiveTab(tab);
    const el = document.getElementById('archive-panel');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="certificates"
      className="mx-auto max-w-6xl scroll-mt-20 border-t border-mist px-4 py-20 sm:px-6 sm:py-24"
    >
      <h2 className="text-3xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
        {lang === 'id' ? 'Di luar konten' : 'Beyond content'}
      </h2>

      {/* Exact hibareit.my.id 2-card dark triptych collage portals */}
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <button
          type="button"
          onClick={() => jumpToPanel('certs')}
          className="group relative h-[320px] sm:h-[360px] w-full overflow-hidden rounded-3xl bg-inkDeep text-left"
        >
          <div className="absolute inset-0 grid grid-cols-3 gap-0.5">
            <img
              src="/images/learning-innovation-impact.jpg"
              alt="IMPACT 2026"
              loading="lazy"
              className="h-full w-full object-cover object-[50%_42%] transition-transform duration-700 group-hover:scale-105"
            />
            <img
              src="/images/beasiswa-unggulan.jpg"
              alt="Beasiswa Unggulan 2025"
              loading="lazy"
              className="h-full w-full object-cover object-[50%_58%] transition-transform duration-700 group-hover:scale-105"
            />
            <img
              src="/images/labschool-upi.jpg"
              alt="SMA Labschool UPI"
              loading="lazy"
              className="h-full w-full object-cover object-[50%_50%] transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-inkDeep/95 via-inkDeep/55 to-inkDeep/20"
          />
          <div className="absolute inset-x-0 bottom-0 p-7 sm:p-8">
            <p className="text-xs font-medium text-white/80">
              {lang === 'id' ? '14 sertifikat terverifikasi' : '14 verified certificates'}
            </p>
            <h3 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {lang === 'id' ? 'Sertifikat & Penghargaan' : 'Certificates & Awards'}
            </h3>
            <p className="mt-2 max-w-md text-sm text-white/80">
              {lang === 'id'
                ? 'Setiap sertifikat langsung terhubung ke file aslinya di Google Drive.'
                : 'Every certificate links directly to its individual Google Drive file.'}
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blush transition-transform group-hover:translate-x-1">
              <span>{lang === 'id' ? 'Lihat daftar' : 'Browse list'}</span>
              <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => jumpToPanel('journey')}
          className="group relative h-[320px] sm:h-[360px] w-full overflow-hidden rounded-3xl bg-inkDeep text-left"
        >
          <div className="absolute inset-0 grid grid-cols-3 gap-0.5">
            <img
              src="/images/fpmipa-upi.jpg"
              alt="FPMIPA UPI"
              loading="lazy"
              className="h-full w-full object-cover object-[50%_58%] transition-transform duration-700 group-hover:scale-105"
            />
            <img
              src="/images/kebaya-outdoor.jpg"
              alt="Cultural Event"
              loading="lazy"
              className="h-full w-full object-cover object-[50%_32%] transition-transform duration-700 group-hover:scale-105"
            />
            <img
              src="/images/cafe-lifestyle.jpg"
              alt="Tasya Alya Kamila"
              loading="lazy"
              className="h-full w-full object-cover object-[50%_30%] transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-inkDeep/95 via-inkDeep/55 to-inkDeep/20"
          />
          <div className="absolute inset-x-0 bottom-0 p-7 sm:p-8">
            <p className="text-xs font-medium text-white/80">
              {lang === 'id' ? '6 peran aktif & kepanitiaan' : '6 leadership & event roles'}
            </p>
            <h3 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {lang === 'id' ? 'Pendidikan & Organisasi' : 'Education & Experience'}
            </h3>
            <p className="mt-2 max-w-md text-sm text-white/80">
              {lang === 'id'
                ? 'UPI Bandung, Google Indonesia, BEM KEMA, Rumah Prestasi, EXPO Kimia & ICoACCE.'
                : 'UPI Bandung, Google Indonesia, BEM KEMA, Rumah Prestasi, EXPO Kimia & ICoACCE.'}
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blush transition-transform group-hover:translate-x-1">
              <span>{lang === 'id' ? 'Buka rekam jejak' : 'Open timeline'}</span>
              <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </button>
      </div>

      {/* Inline Switchable Hairline Archive Panel */}
      <div id="archive-panel" className="mt-14 scroll-mt-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-mist pb-5">
          <div className="inline-flex w-fit rounded-full border border-mist bg-ice/70 p-1">
            <button
              type="button"
              onClick={() => setActiveTab('certs')}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === 'certs' ? 'bg-ink text-canvas' : 'text-body hover:text-ink'
              }`}
            >
              {lang === 'id' ? 'Sertifikat (14)' : 'Certificates (14)'}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('journey')}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === 'journey' ? 'bg-ink text-canvas' : 'text-body hover:text-ink'
              }`}
            >
              {lang === 'id' ? 'Pendidikan & Organisasi' : 'Education & Experience'}
            </button>
          </div>

          {activeTab === 'certs' && (
            <div className="flex flex-wrap gap-1.5">
              {CERT_TABS[lang].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setCertFilter(tab.key)}
                  className={`rounded-full px-3 py-1 text-[12px] font-medium transition-colors ${
                    certFilter === tab.key
                      ? 'bg-accent text-white font-semibold'
                      : 'border border-mist bg-canvas text-body hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'certs' ? (
            <motion.div
              key="certs-list"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="divide-y divide-mist"
            >
              {certs.map((cert) => (
                <a
                  key={cert.id}
                  href={cert.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col gap-2 py-4 transition-colors hover:bg-ice/45 px-2 -mx-2 rounded-xl sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-semibold text-accent">
                        {CAT_LABEL[lang][cert.category]}
                      </span>
                      <span className="text-[11px] text-hint">· {cert.date}</span>
                    </div>
                    <h4 className="mt-0.5 text-sm font-semibold text-ink group-hover:text-accent transition-colors sm:text-[15px]">
                      {cert.title}
                    </h4>
                    <p className="text-xs text-body">{cert.issuer}</p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-mist bg-canvas px-3.5 py-1.5 text-xs font-semibold text-ink transition-colors group-hover:border-accent group-hover:text-accent w-fit">
                    <span>{lang === 'id' ? 'Buka' : 'Open'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="journey-list"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mt-8 grid gap-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <p className="text-sm font-semibold text-accent">
                  {lang === 'id' ? 'Pendidikan' : 'Education'}
                </p>
                <div className="mt-4 divide-y divide-mist border-t border-mist">
                  {PORTFOLIO_DATA.journey.education.map((edu) => (
                    <div key={edu.org} className="py-5">
                      <p className="text-xs font-medium text-hint">{edu.period}</p>
                      <h4 className="mt-1 text-base font-bold text-ink">{edu.org}</h4>
                      <p className="text-sm text-body">{edu.role[lang]}</p>
                      <p className="mt-1.5 text-xs font-medium text-accent">{edu.note[lang]}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="text-sm font-semibold text-accent">
                  {lang === 'id' ? 'Pengalaman & Organisasi' : 'Experience & Leadership'}
                </p>
                <div className="mt-4 divide-y divide-mist border-t border-mist">
                  {PORTFOLIO_DATA.journey.experience.map((exp) => (
                    <div key={`${exp.org}-${exp.period}`} className="py-5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="text-base font-bold text-ink">{exp.org}</h4>
                        <span className="text-xs font-medium text-hint">{exp.period}</span>
                      </div>
                      <p className="text-xs font-semibold text-body">{exp.role}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-body">{exp.desc[lang]}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
