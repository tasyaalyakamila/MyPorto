import { useState } from 'react';
import { Copy, Check, Send, ArrowUp } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const TOPICS = {
  id: ['Brand Collab / UGC', 'MC / Moderator', 'Speaker / Workshop', 'Proyek EdTech'],
  en: ['Brand Collab / UGC', 'MC / Moderator', 'Speaker / Workshop', 'EdTech Project'],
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
      <section id="contact" className="relative bg-cream/60 py-20 border-t border-mist">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Callout */}
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-roseAccent">
                {lang === 'id' ? 'Mari Berkolaborasi' : 'Let’s Collaborate'}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold leading-tight text-espresso sm:text-4xl">
                {lang === 'id'
                  ? 'Punya kampanye, acara, atau proyek edukasi?'
                  : 'Have a campaign, event, or edtech project in mind?'}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-inkMuted sm:text-base">
                {lang === 'id'
                  ? 'Terbuka untuk kerja sama Content Creator / UGC, MC & Moderator acara, pembicara workshop AI/edukasi, serta kolaborasi inovasi pembelajaran.'
                  : 'Open for Content Creator / UGC partnerships, MC & Moderation, AI/education speaking workshops, and learning innovation collaborations.'}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PORTFOLIO_DATA.profile.email}`}
                  className="font-mono text-sm font-semibold text-espresso underline decoration-roseAccent decoration-2 underline-offset-4"
                >
                  {PORTFOLIO_DATA.profile.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-full border border-mist bg-white px-3 py-1.5 text-xs font-semibold text-espresso transition-colors hover:border-softPink hover:bg-blush/50"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-roseAccent" />
                      <span>{lang === 'id' ? 'Tersalin!' : 'Copied!'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{lang === 'id' ? 'Salin' : 'Copy'}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-5 flex flex-wrap gap-4 text-xs font-semibold text-inkMuted">
                <a
                  href={PORTFOLIO_DATA.profile.links.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-roseAccent transition-colors"
                >
                  Instagram @tsyalykmla ↗
                </a>
                <a
                  href={PORTFOLIO_DATA.profile.links.tiktok}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-roseAccent transition-colors"
                >
                  TikTok @c4151um ↗
                </a>
                <a
                  href={PORTFOLIO_DATA.profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-roseAccent transition-colors"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={PORTFOLIO_DATA.profile.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-roseAccent transition-colors"
                >
                  GitHub ↗
                </a>
              </div>
            </div>

            {/* Right Topic-Segmented Form */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-7 rounded-3xl border border-mist bg-white p-6 soft-card-shadow sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-espresso">
                    {lang === 'id' ? 'Nama' : 'Name'}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={lang === 'id' ? 'Nama Anda / Brand' : 'Your Name / Brand'}
                    className="mt-1.5 w-full rounded-xl border border-mist bg-ivory/70 px-3.5 py-2.5 text-sm text-espresso placeholder:text-inkMuted/60 focus:border-roseAccent focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-espresso">Email</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@brand.com"
                    className="mt-1.5 w-full rounded-xl border border-mist bg-ivory/70 px-3.5 py-2.5 text-sm text-espresso placeholder:text-inkMuted/60 focus:border-roseAccent focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <span className="block text-xs font-bold text-espresso">
                  {lang === 'id' ? 'Topik Kolaborasi' : 'Collaboration Topic'}
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {topics.map((item, idx) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTopic(idx)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        topic === idx
                          ? 'bg-espresso text-ivory'
                          : 'border border-mist bg-ivory text-inkMuted hover:border-softPink hover:text-espresso'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <label className="block text-xs font-bold text-espresso">
                  {lang === 'id' ? 'Pesan / Brief Singkat' : 'Message / Brief'}
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    lang === 'id'
                      ? 'Ceritakan kebutuhan kampanye, tanggal acara, atau ide kolaborasi...'
                      : 'Share your campaign brief, event date, or collaboration idea...'
                  }
                  className="mt-1.5 w-full rounded-xl border border-mist bg-ivory/70 px-3.5 py-2.5 text-sm text-espresso placeholder:text-inkMuted/60 focus:border-roseAccent focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-roseAccent px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(200,90,112,0.28)] transition-all hover:bg-roseDeep"
              >
                <Send className="h-4 w-4" />
                <span>{lang === 'id' ? 'Kirim Pesan via Email' : 'Send Message via Email'}</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="border-t border-mist bg-ivory py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-inkMuted sm:flex-row sm:px-6">
          <p>
            <span className="font-semibold text-espresso">Tasya Alya Kamila</span> · © 2026.{' '}
            {lang === 'id'
              ? 'Dibangun dengan React, Tailwind & Framer Motion.'
              : 'Crafted with React, Tailwind & Framer Motion.'}
          </p>
          <button
            type="button"
            onClick={() => onNavigate('hero')}
            className="inline-flex items-center gap-1 font-semibold text-roseAccent hover:text-roseDeep"
          >
            <span>{lang === 'id' ? 'Kembali ke atas' : 'Back to top'}</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </footer>
    </>
  );
}
