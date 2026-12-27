import { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function DocumentsSection({ lang }) {
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <section
      id="documents"
      className="mx-auto max-w-6xl scroll-mt-20 border-t border-mist px-4 py-20 sm:px-6 sm:py-24"
    >
      <h2 className="text-3xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
        CV &amp; Media Kit
      </h2>

      {/* Exact hibareit.my.id clean 2-row hairline list */}
      <div className="mt-10 divide-y divide-mist border-y border-mist">
        <div className="flex flex-col justify-between gap-4 py-7 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-bold text-ink">Curriculum Vitae</h3>
            <p className="mt-1 text-sm text-body">
              {lang === 'id'
                ? 'Ringkasan pendidikan, prestasi nasional, Google Student Ambassador, dan organisasi.'
                : 'Summary of education, national awards, Google Student Ambassador, and leadership.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              className="rounded-full bg-ink px-5 py-2 text-[13px] font-semibold text-canvas transition-colors hover:bg-inkDeep"
            >
              {lang === 'id' ? 'Pratinjau' : 'Preview'}
            </button>
            <a
              href={PORTFOLIO_DATA.profile.links.cvDoc}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-mist bg-canvas px-5 py-2 text-[13px] font-semibold text-ink transition-colors hover:border-ink"
            >
              <span>{lang === 'id' ? 'Buka Docs' : 'Open Docs'}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 py-7 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-bold text-ink">Media Kit &amp; Rate Card</h3>
            <p className="mt-1 text-sm text-body">
              {lang === 'id'
                ? 'Profil audiens @tsyalykmla (3.4K+) & TikTok @c4151um (81.5K likes), UGC, dan MC/Moderator.'
                : 'Audience overview for @tsyalykmla (3.4K+) & TikTok @c4151um (81.5K likes), UGC, and MC/Moderator.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <a
              href="#contact"
              className="rounded-full bg-ink px-5 py-2 text-[13px] font-semibold text-canvas transition-colors hover:bg-inkDeep"
            >
              {lang === 'id' ? 'Minta Rate Card' : 'Request Rate Card'}
            </a>
            <a
              href={PORTFOLIO_DATA.profile.links.tiktok}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-mist bg-canvas px-5 py-2 text-[13px] font-semibold text-ink transition-colors hover:border-ink"
            >
              <span>TikTok ↗</span>
            </a>
          </div>
        </div>
      </div>

      {/* CV Summary Preview Modal portaled to document.body */}
      {createPortal(
        <AnimatePresence>
          {previewOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPreviewOpen(false)}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-inkDeep/65 p-4 backdrop-blur-sm"
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label="CV Preview"
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.97 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-xl rounded-3xl bg-surface p-6 elev-shadow sm:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-ink">Tasya Alya Kamila — CV</h3>
                    <p className="mt-0.5 text-xs text-hint">
                      Pendidikan Kimia UPI · Bandung, Indonesia
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Close preview"
                    onClick={() => setPreviewOpen(false)}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-ink hover:bg-ice"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <ul className="mt-5 space-y-2.5 border-t border-mist pt-5 text-sm text-body">
                  <li><strong className="text-ink">IMPACT 2026 (UMRAH):</strong> First Place Learning Innovation</li>
                  <li><strong className="text-ink">PKM-VGK AMLI 2026:</strong> Juara 2 (Medali Perak) &amp; Pencipta HKI STEM</li>
                  <li><strong className="text-ink">Eduforia 2026:</strong> Juara 1 Microteaching Nasional (FKIP USN Kolaka)</li>
                  <li><strong className="text-ink">Google Indonesia:</strong> Google Student Ambassador ’26 (Gemini Rising Star)</li>
                  <li><strong className="text-ink">Beasiswa:</strong> Awardee Beasiswa Unggulan Kemendikdasmen 2025</li>
                  <li><strong className="text-ink">Bahasa:</strong> UKBI 698 (Sangat Unggul) · English Intermediate</li>
                </ul>

                <div className="mt-6 flex justify-end gap-2">
                  <a
                    href={PORTFOLIO_DATA.profile.links.cvDoc}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-white hover:bg-accentDark"
                  >
                    <span>{lang === 'id' ? 'Buka Google Docs' : 'Open Google Docs'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
}
