import { useState } from 'react';
import { Copy, Check, ArrowUp } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const TOPICS = {
  id: ['Brand Collab / UGC', 'MC / Moderator', 'Workshop AI', 'EdTech'],
  en: ['Brand Collab / UGC', 'MC / Moderator', 'AI Workshop', 'EdTech'],
};

export default function ContactFooter({ lang, onNavigate }) {
  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const topics = TOPICS[lang];

  const handleCopy = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[${topics[topic]}] Kolaborasi — ${name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Halo Tasya,\n\nNama: ${name}\nEmail: ${email}\nTopik: ${topics[topic]}\n\nPesan:\n${message}`
    );
    window.location.href = `mailto:${PORTFOLIO_DATA.profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <section
        id="contact"
        className="relative scroll-mt-20 overflow-hidden border-t border-mist bg-canvas py-20 sm:py-24"
      >
        {/* Subtle decorative orbs bleeding off the right edge like hibareit.my.id */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute -right-14 top-1/2 h-44 w-44 -translate-y-1/2 rounded-full orb-rose opacity-75"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute right-12 top-10 h-14 w-14 rounded-full orb-chrome opacity-65"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left Callout */}
            <div className="lg:col-span-6">
              <h2 className="text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-ink sm:text-5xl">
                {lang === 'id'
                  ? 'Punya ide atau proyek? Ayo kolaborasi.'
                  : 'Have an idea or campaign? Let’s work together.'}
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-body">
                {lang === 'id'
                  ? 'Terbuka untuk kerja sama Content Creator / UGC, MC & Moderator acara, workshop AI, dan proyek inovasi pembelajaran.'
                  : 'Open for Content Creator / UGC partnerships, MC & Moderation, AI workshops, and learning innovation projects.'}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PORTFOLIO_DATA.profile.email}`}
                  className="text-base font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4"
                >
                  {PORTFOLIO_DATA.profile.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-full border border-mist bg-canvas px-3.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-ink"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-accent" />
                      <span>{lang === 'id' ? 'Tersalin' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{lang === 'id' ? 'Salin' : 'Copy'}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-6 flex flex-wrap gap-5 text-sm font-medium text-body">
                <a
                  href={PORTFOLIO_DATA.profile.links.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-accent"
                >
                  Instagram @tsyalykmla ↗
                </a>
                <a
                  href={PORTFOLIO_DATA.profile.links.tiktok}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-accent"
                >
                  TikTok @c4151um ↗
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

            {/* Right Elevated White Form Card */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-6 rounded-3xl border border-mist/80 bg-surface p-6 elev-shadow sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-ink">
                    {lang === 'id' ? 'Nama' : 'Name'}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={lang === 'id' ? 'Nama Anda' : 'Your name'}
                    className="mt-1.5 w-full rounded-xl border border-mist bg-canvas/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-hint/70 focus:border-accent focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink">
                    {lang === 'id' ? 'Email Anda' : 'Your email'}
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@brand.com"
                    className="mt-1.5 w-full rounded-xl border border-mist bg-canvas/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-hint/70 focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <span className="block text-xs font-semibold text-ink">
                  {lang === 'id' ? 'Topik' : 'Topic'}
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {topics.map((item, idx) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTopic(idx)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        topic === idx
                          ? 'bg-ink text-canvas'
                          : 'border border-mist bg-canvas text-body hover:text-ink'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <label className="block text-xs font-semibold text-ink">
                  {lang === 'id' ? 'Pesan' : 'Message'}
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    lang === 'id'
                      ? 'Tulis tujuan kolaborasi, kebutuhan, atau jadwal.'
                      : 'Tell me about your campaign, event date, or idea.'
                  }
                  className="mt-1.5 w-full rounded-xl border border-mist bg-canvas/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-hint/70 focus:border-accent focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="mt-5 w-full rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-accentDark active:scale-[0.99]"
              >
                {lang === 'id' ? 'Kirim pesan' : 'Send message'}
              </button>

              <p className="mt-3 text-center text-[11px] text-hint">
                {lang === 'id'
                  ? `Pesan dibuka langsung ke email ${PORTFOLIO_DATA.profile.email}.`
                  : `Opens your email client to send directly to ${PORTFOLIO_DATA.profile.email}.`}
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Clean Minimal Footer matching hibareit.my.id */}
      <footer className="border-t border-mist bg-ice/60 pt-8 pb-20 sm:py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs text-hint sm:flex-row sm:items-center sm:px-6 sm:pr-28">
          <div>
            <p className="font-semibold text-ink">Tasya Alya Kamila</p>
            <p className="mt-0.5">
              {lang === 'id'
                ? '© 2026. Dibuat dengan React, Tailwind CSS, dan Framer Motion.'
                : '© 2026. Built with React, Tailwind CSS, and Framer Motion.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 font-medium text-body">
            <a
              href={PORTFOLIO_DATA.profile.links.instagram}
              target="_blank"
              rel="noreferrer"
              className="hover:text-ink"
            >
              Instagram ↗
            </a>
            <a
              href={PORTFOLIO_DATA.profile.links.tiktok}
              target="_blank"
              rel="noreferrer"
              className="hover:text-ink"
            >
              TikTok ↗
            </a>
            <a
              href={PORTFOLIO_DATA.profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-ink"
            >
              LinkedIn ↗
            </a>
            <button
              type="button"
              onClick={() => onNavigate('top')}
              className="inline-flex items-center gap-1 font-semibold text-accent hover:text-accentDark"
            >
              <span>{lang === 'id' ? 'Kembali ke atas' : 'Back to top'}</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
