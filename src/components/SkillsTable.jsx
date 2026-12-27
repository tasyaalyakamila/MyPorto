import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function SkillsTable({ lang }) {
  const groups = PORTFOLIO_DATA.skillsTable[lang];

  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl scroll-mt-20 border-t border-mist px-4 py-20 sm:px-6 sm:py-24"
    >
      <h2 className="text-3xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
        {lang === 'id' ? 'Keahlian & Perangkat' : 'Skills & Tools'}
      </h2>

      {/* Exact hibareit.my.id minimalist hairline-separated editorial table */}
      <div className="mt-12 space-y-12">
        {groups.map((group) => (
          <div key={group.category} className="grid gap-4 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-4">
              <p className="text-sm font-semibold text-accent">{group.category}</p>
            </div>
            <div className="md:col-span-8 divide-y divide-mist border-t border-mist">
              {group.rows.map((row) => (
                <div
                  key={row.label}
                  className="grid gap-2 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <p className="text-xs text-hint sm:col-span-4 sm:text-[13px]">{row.label}</p>
                  <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-body sm:col-span-8">
                    {row.items.map((item) => (
                      <span
                        key={item.name}
                        className={item.bold ? 'font-semibold text-ink' : 'font-normal text-body'}
                      >
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
