import { GraduationCap, Briefcase, Award } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function JourneySection({ lang }) {
  const { education, experience } = PORTFOLIO_DATA.journey;

  return (
    <section id="journey" className="relative bg-cream/65 py-20 border-y border-mist">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-roseAccent">
            {lang === 'id' ? 'Pendidikan & Kepemimpinan' : 'Education & Leadership'}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-espresso sm:text-4xl">
            {lang === 'id' ? 'Rekam Jejak ' : 'Academic & '}
            <span className="italic font-semibold text-roseAccent">
              {lang === 'id' ? 'Perjalanan' : 'Career Journey'}
            </span>
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Education & Core Honors */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-softPink/70 text-espressoDeep">
                <GraduationCap className="h-4 w-4" />
              </span>
              <h3 className="font-serif text-xl font-bold text-espresso">
                {lang === 'id' ? 'Pendidikan' : 'Education'}
              </h3>
            </div>

            <div className="space-y-4">
              {education.map((edu) => (
                <div
                  key={edu.title}
                  className="rounded-3xl border border-mist bg-white p-5 soft-card-shadow"
                >
                  <span className="font-mono text-[11px] font-semibold text-roseAccent">
                    {edu.period}
                  </span>
                  <h4 className="mt-1 font-serif text-lg font-bold text-espresso">
                    {edu.title}
                  </h4>
                  <p className="text-sm text-inkMuted">{edu.role[lang]}</p>
                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-butterYellow/70 px-3 py-1 text-[11px] font-semibold text-espresso">
                    <Award className="h-3.5 w-3.5 text-roseAccent" />
                    <span>{edu.highlight}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Scrollable Experience Timeline */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-powderBlue/80 text-espressoDeep">
                <Briefcase className="h-4 w-4" />
              </span>
              <h3 className="font-serif text-xl font-bold text-espresso">
                {lang === 'id'
                  ? 'Pengalaman Profesional, Organisasi & Acara'
                  : 'Professional, Organization & Event Experience'}
              </h3>
            </div>

            <div
              data-lenis-prevent
              className="max-h-[440px] space-y-4 overflow-y-auto pr-2 custom-scrollbar"
            >
              {experience.map((exp) => (
                <div
                  key={`${exp.org}-${exp.period}`}
                  className="rounded-2xl border border-mist bg-white p-5 transition-colors hover:border-softPink"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-serif text-base font-bold text-espresso sm:text-lg">
                      {exp.org}
                    </h4>
                    <span className="rounded-full bg-blush px-2.5 py-0.5 font-mono text-[10px] font-semibold text-roseAccent">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-bold text-inkMuted">{exp.role}</p>
                  <p className="mt-2 text-sm leading-relaxed text-inkMuted">{exp.desc[lang]}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
