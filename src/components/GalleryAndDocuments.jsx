import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, ExternalLink, X, Quote, Award, Cpu, Users, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const CERT_TABS = {
  id: [
    { key: 'all', label: 'Semua (14)' },
    { key: 'competition', label: 'Kompetisi & Prestasi' },
    { key: 'ai', label: 'AI & Google' },
    { key: 'leadership', label: 'Kepemimpinan & Acara' },
    { key: 'training', label: 'Pengembangan Diri' },
  ],
  en: [
    { key: 'all', label: 'All (14)' },
    { key: 'competition', label: 'Competitions & Awards' },
    { key: 'ai', label: 'AI & Google' },
    { key: 'leadership', label: 'Leadership & Events' },
    { key: 'training', label: 'Personal Development' },
  ],
};

const CERT_ICON = {
  competition: Award,
  ai: Cpu,
  leadership: Users,
  training: Sparkles,
};

const CERT_BADGE_STYLE = {
  competition: 'bg-blush text-roseAccent border-softPink',
  ai: 'bg-skyMist text-espresso border-powderBlue',
  leadership: 'bg-butterYellow/70 text-espresso border-butterYellow',
  training: 'bg-cream text-espresso border-kraft',
};

export default function GalleryAndDocuments({ lang }) {
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [certFilter, setCertFilter] = useState('all');

  const certs =
    certFilter === 'all'
      ? PORTFOLIO_DATA.certificates
      : PORTFOLIO_DATA.certificates.filter((c) => c.category === certFilter);

  return (
    <>
      {/* Scattered Polaroid Scrapbook Gallery */}
      <section id="gallery" className="relative overflow-hidden bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-roseAccent">
                {lang === 'id' ? 'Dokumentasi & Momen' : 'Moments & Highlights'}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-espresso sm:text-4xl">
                {lang === 'id' ? 'Galeri ' : 'Scrapbook '}
                <span className="italic font-semibold text-roseAccent">
                  {lang === 'id' ? 'Kegiatan' : 'Gallery'}
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm text-inkMuted">
              {lang === 'id'
                ? 'Rekaman momen akademik, penghargaan nasional, kampus UPI, dan gaya konten @tsyalykmla.'
                : 'Snapshots from national awards, Beasiswa Unggulan, UPI campus life, and @tsyalykmla.'}
            </p>
          </div>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {PORTFOLIO_DATA.gallerySlots.map((slot, idx) => (
              <motion.div
                key={slot.id}
                initial={{ opacity: 0, y: 26, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                whileHover={{ rotate: 0, y: -6, scale: 1.02 }}
                className={`relative rounded-3xl border border-mist bg-white p-4 pb-5 soft-card-shadow transition-transform ${slot.rotate}`}
              >
                <div
                  className={`aspect-[4/3] w-full overflow-hidden rounded-2xl border ${slot.tint}`}
                >
                  <img
                    src={slot.image}
                    alt={slot.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                  />
                </div>

                <div className="mt-3 flex items-center justify-between px-1">
                  <div>
                    <p className="font-serif text-sm font-bold text-espresso">{slot.title}</p>
                    <p className="text-[11px] text-inkMuted">{slot.caption}</p>
                  </div>
                  <span className="font-mono text-[10px] font-semibold text-roseAccent">
                    FIG.{slot.slotNumber}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Striped Pastel Quote Stamp */}
      <section className="stripe-pastel-bg py-16 border-y border-mist">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="stamp-frame relative mx-auto rounded-2xl border border-mist bg-ivory px-8 py-10 text-center soft-card-shadow sm:px-14">
            <Quote className="mx-auto h-6 w-6 text-roseAccent" />
            <p className="mt-4 font-serif text-lg italic leading-relaxed text-espresso sm:text-2xl">
              {lang === 'id'
                ? '“Sains memberi kita ketelitian berpikir, teknologi AI mempercepat inovasi, dan cerita yang jujur membuat keduanya bermakna bagi banyak orang.”'
                : '“Science gives us rigor, AI accelerates innovation, and honest storytelling makes both meaningful to people.”'}
            </p>
            <p className="mt-4 font-mono text-xs font-bold uppercase tracking-widest text-roseAccent">
              — TASYA ALYA KAMILA · @TSYALYKMLA
            </p>
          </div>
        </div>
      </section>

      {/* Grouped Certificates Section */}
      <section id="certificates" className="bg-ivory py-20 border-b border-mist">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-roseAccent">
                {lang === 'id' ? 'Arsip Terkelompok' : 'Categorized Archive'}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-espresso sm:text-4xl">
                {lang === 'id' ? 'Sertifikat & ' : 'Certificates & '}
                <span className="italic font-semibold text-roseAccent">
                  {lang === 'id' ? 'Rekognisi' : 'Credentials'}
                </span>
              </h2>
            </div>

            <a
              href={PORTFOLIO_DATA.profile.links.certificatesDrive}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-mist bg-white px-4 py-2 text-xs font-semibold text-espresso soft-tabbar-shadow transition-colors hover:border-softPink hover:bg-blush/50"
            >
              <span>{lang === 'id' ? 'Buka Folder Google Drive' : 'Open Google Drive Folder'}</span>
              <ExternalLink className="h-3.5 w-3.5 text-roseAccent" />
            </a>
          </div>

          {/* Filter Pills */}
          <div className="mt-8 flex flex-wrap gap-2">
            {CERT_TABS[lang].map((tab) => {
              const active = certFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setCertFilter(tab.key)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    active
                      ? 'bg-espresso text-ivory shadow-sm'
                      : 'border border-mist bg-white text-inkMuted hover:border-softPink hover:text-espresso'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Certificates Grid */}
          <motion.div layout className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {certs.map((cert) => {
                const Icon = CERT_ICON[cert.category];
                return (
                  <motion.div
                    key={cert.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25 }}
                    className="rounded-2xl border border-mist bg-white p-5 soft-card-shadow flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase ${
                            CERT_BADGE_STYLE[cert.category]
                          }`}
                        >
                          <Icon className="h-3 w-3" />
                          <span>{cert.category}</span>
                        </span>
                        <span className="font-mono text-[11px] text-inkMuted">{cert.date}</span>
                      </div>

                      <h3 className="mt-3 font-serif text-base font-bold leading-snug text-espresso">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-xs text-inkMuted">{cert.issuer}</p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-mist/70 pt-3">
                      <span className="truncate font-mono text-[10px] text-inkMuted max-w-[190px]">
                        {cert.file}
                      </span>
                      <a
                        href={PORTFOLIO_DATA.profile.links.certificatesDrive}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-roseAccent hover:underline"
                      >
                        Drive ↗
                      </a>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Documents: CV & Media Kit */}
      <section id="documents" className="bg-ivory py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-roseAccent">
            {lang === 'id' ? 'Dokumen Resmi' : 'Official Documents'}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-espresso sm:text-4xl">
            CV &amp; <span className="italic font-semibold text-roseAccent">Media Kit</span>
          </h2>

          <div className="mt-8 divide-y divide-mist rounded-3xl border border-mist bg-white px-6 soft-card-shadow">
            <div className="flex flex-col justify-between gap-4 py-6 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-serif text-xl font-bold text-espresso">
                  Curriculum Vitae — Tasya Alya Kamila
                </h3>
                <p className="mt-1 text-sm text-inkMuted">
                  {lang === 'id'
                    ? 'Ringkasan pendidikan, Google Student Ambassador, Beasiswa Unggulan, PKM-VGK, HKI & pengalaman organisasi.'
                    : 'Summary of education, Google Student Ambassador, Beasiswa Unggulan, PKM-VGK, HKI & leadership.'}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => setCvModalOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-espresso px-4 py-2 text-xs font-semibold text-ivory transition-colors hover:bg-espressoDeep"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>{lang === 'id' ? 'Pratinjau' : 'Preview'}</span>
                </button>
                <a
                  href={PORTFOLIO_DATA.profile.links.cvDoc}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-mist bg-cream px-4 py-2 text-xs font-semibold text-espresso transition-colors hover:border-softPink hover:bg-blush/50"
                >
                  <span>{lang === 'id' ? 'Buka Google Docs' : 'Open Google Docs'}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 py-6 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-serif text-xl font-bold text-espresso">
                  Creator Media Kit &amp; Rate Card
                </h3>
                <p className="mt-1 text-sm text-inkMuted">
                  {lang === 'id'
                    ? 'Profil audiens @tsyalykmla (3.4K+), layanan Reels/UGC, serta paket MC/Moderator & Workshop.'
                    : '@tsyalykmla audience profile (3.4K+), Reels/UGC services, and MC/Moderator & Workshop packages.'}
                </p>
              </div>
              <a
                href="#contact"
                className="inline-flex w-fit items-center gap-1.5 rounded-full bg-roseAccent px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-roseDeep"
              >
                <span>{lang === 'id' ? 'Minta Media Kit' : 'Request Media Kit'}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CV Summary Preview Modal */}
      <AnimatePresence>
        {cvModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCvModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-espressoDeep/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-3xl border border-mist bg-ivory p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                aria-label="Close CV preview"
                onClick={() => setCvModalOpen(false)}
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-mist bg-white text-espresso hover:bg-blush"
              >
                <X className="h-4 w-4" />
              </button>
              <p className="font-mono text-xs font-bold text-roseAccent">CURRICULUM VITAE</p>
              <h3 className="mt-1 font-serif text-2xl font-bold text-espresso">
                Tasya Alya Kamila
              </h3>
              <p className="mt-1 text-xs text-inkMuted">
                Pendidikan Kimia UPI · Google Student Ambassador ’26 · Beasiswa Unggulan ’25
              </p>
              <ul className="mt-5 space-y-2 text-sm text-espresso">
                <li>• Juara 2 (Medali Perak) PKM-VGK AMLI 2026 &amp; Pencipta HKI STEM</li>
                <li>• 1st Place Learning Innovation — IMPACT 2026 (UMRAH)</li>
                <li>• Juara 1 Microteaching Nasional — Eduforia 2026 (FKIP USN Kolaka)</li>
                <li>• Google Student Ambassador Class of 2026 &amp; Siswa Tersertifikasi Gemini</li>
                <li>• BEM KEMA FPMIPA UPI, Rumah Prestasi FPMIPA UPI, EXPO Kimia &amp; ICoACCE ’26</li>
                <li>• Skor UKBI 698 (Sangat Unggul) · English Intermediate</li>
              </ul>
              <div className="mt-6 flex justify-end">
                <a
                  href={PORTFOLIO_DATA.profile.links.cvDoc}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-roseAccent px-5 py-2.5 text-xs font-semibold text-white hover:bg-roseDeep"
                >
                  <span>{lang === 'id' ? 'Buka Dokumen Lengkap' : 'Open Full Document'}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
