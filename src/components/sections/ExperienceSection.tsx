import { EXPERIENCE_DATA, PROFILE_DATA } from '../../data/portfolioData';
import { SectionHeading } from '../ui/SectionHeading';

const ORG_TIMELINE_META: Record<
  string,
  {
    span: string;
    icon: string;
    nodeClass: string;
    badgeText: string;
  }
> = {
  'hmif-unsri': {
    span: 'Feb – Des 2026',
    icon: 'terminal',
    nodeClass: 'bg-[var(--nb-primary)] text-white',
    badgeText: 'Organisasi',
  },
  'intel-unsri': {
    span: 'Feb – Nov 2026',
    icon: 'language',
    nodeClass: 'bg-[#afebe7] text-[#1e1b1b]',
    badgeText: 'Organisasi',
  },
  'osis-alfalah': {
    span: 'Okt 2021 – Nov 2022',
    icon: 'palette',
    nodeClass: 'bg-[var(--nb-surface)] text-[var(--nb-ink)]',
    badgeText: 'Organisasi',
  },
};

export function ExperienceSection() {
  return (
    <section
      id="pengalaman"
      aria-labelledby="experience-heading"
      className="border-b-4 border-[var(--nb-border)] bg-transparent py-14 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          id="experience-heading"
          title="Pendidikan & Pengalaman"
        />

        <ol aria-label="Lini masa pendidikan dan pengalaman" className="relative">
          {/* Milestone 1: Pendidikan */}
          <li className="relative flex items-stretch gap-3 sm:gap-0">
            {/* Kolom Waktu Desktop */}
            <div className="hidden md:flex md:w-40 md:shrink-0 md:flex-col md:items-end md:pt-2.5 md:pr-4 md:text-right">
              <span className="rounded-full brutalist-border-sm bg-[#afebe7] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1e1b1b]">
                Pendidikan
              </span>
              <time className="mt-1.5 font-display text-xs font-extrabold text-[var(--nb-ink)]">
                {PROFILE_DATA.cohort}
              </time>
            </div>

            {/* Poros Garis & Node Timeline */}
            <div className="relative flex w-10 shrink-0 flex-col items-center sm:w-11">
              <span aria-hidden="true" className="h-3 w-[3px] bg-transparent" />
              <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-xl brutalist-border brutalist-shadow-sm bg-[#afebe7] text-[#1e1b1b] sm:h-11 sm:w-11">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  school
                </span>
              </div>
              <span aria-hidden="true" className="w-[3px] flex-1 bg-[var(--nb-border)]" />
            </div>

            {/* Garis Penghubung Horizontal */}
            <div
              aria-hidden="true"
              className="mt-[33px] hidden h-[3px] w-4 shrink-0 bg-[var(--nb-border)] sm:block"
            />

            {/* Kartu Pendidikan */}
            <div className="min-w-0 flex-1 pb-7">
              <article className="rounded-2xl brutalist-border brutalist-shadow bg-[var(--nb-surface-lowest)] p-4 sm:p-5">
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 md:hidden">
                  <span className="rounded-full brutalist-border-sm bg-[#afebe7] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1e1b1b]">
                    Pendidikan
                  </span>
                  <time className="rounded-full brutalist-border-sm bg-[var(--nb-surface)] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[var(--nb-ink)]">
                    {PROFILE_DATA.cohort}
                  </time>
                </div>

                <div>
                  <h3 className="font-display text-base font-extrabold text-[var(--nb-ink)]">
                    Universitas Sriwijaya &mdash; Fakultas Ilmu Komputer (FASILKOM)
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold text-[var(--nb-muted)]">
                    S1 Teknik Informatika &bull; Indralaya, Sumatera Selatan
                  </p>
                </div>
              </article>
            </div>
          </li>

          {/* Milestone Organisasi */}
          {EXPERIENCE_DATA.map((exp, expIdx) => {
            const isLast = expIdx === EXPERIENCE_DATA.length - 1;
            const meta = ORG_TIMELINE_META[exp.id] ?? {
              span: exp.roles[0]?.period ?? '',
              icon: 'work',
              nodeClass: 'bg-[var(--nb-surface)] text-[var(--nb-ink)]',
              badgeText: 'Organisasi',
            };

            return (
              <li key={exp.id} className="relative flex items-stretch gap-3 sm:gap-0">
                {/* Kolom Waktu Desktop */}
                <div className="hidden md:flex md:w-40 md:shrink-0 md:flex-col md:items-end md:pt-2.5 md:pr-4 md:text-right">
                  <span className="rounded-full brutalist-border-sm bg-[var(--nb-surface)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--nb-ink)]">
                    {meta.badgeText}
                  </span>
                  <time className="mt-1.5 font-display text-xs font-extrabold text-[var(--nb-ink)]">
                    {meta.span}
                  </time>
                </div>

                {/* Poros Garis & Node Timeline */}
                <div className="relative flex w-10 shrink-0 flex-col items-center sm:w-11">
                  <span aria-hidden="true" className="h-3 w-[3px] bg-[var(--nb-border)]" />
                  <div
                    className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-xl brutalist-border brutalist-shadow-sm sm:h-11 sm:w-11 ${meta.nodeClass}`}
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      {meta.icon}
                    </span>
                  </div>
                  {!isLast && (
                    <span aria-hidden="true" className="w-[3px] flex-1 bg-[var(--nb-border)]" />
                  )}
                </div>

                {/* Garis Penghubung Horizontal */}
                <div
                  aria-hidden="true"
                  className="mt-[33px] hidden h-[3px] w-4 shrink-0 bg-[var(--nb-border)] sm:block"
                />

                {/* Kartu Organisasi */}
                <div className={`min-w-0 flex-1 ${!isLast ? 'pb-7' : ''}`}>
                  <article className="rounded-2xl brutalist-border brutalist-shadow bg-[var(--nb-surface-lowest)] p-4 sm:p-5">
                    <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
                      <div
                        className={
                          exp.image ? 'space-y-4 lg:col-span-7' : 'space-y-4 lg:col-span-12'
                        }
                      >
                        <div className="border-b-2 border-[var(--nb-border)] pb-3">
                          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 md:hidden">
                            <span className="rounded-full brutalist-border-sm bg-[var(--nb-surface)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--nb-ink)]">
                              {meta.badgeText}
                            </span>
                            <time className="rounded-full brutalist-border-sm bg-[var(--nb-bg)] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[var(--nb-ink)]">
                              {meta.span}
                            </time>
                          </div>

                          <h3 className="font-display text-base font-extrabold text-[var(--nb-ink)]">
                            {exp.organization}
                          </h3>
                          <p className="mt-0.5 text-xs font-semibold text-[var(--nb-muted)]">
                            {exp.location}
                          </p>
                        </div>

                        {/* Sub-Timeline Peran Organisasi */}
                        <ol className="relative ml-1.5 space-y-4 border-l-[3px] border-[var(--nb-border)] pl-4">
                          {exp.roles.map((role) => (
                            <li key={role.title} className="relative">
                              <span
                                aria-hidden="true"
                                className="absolute -left-[23px] top-1 h-3 w-3 rounded-xs border-2 border-[var(--nb-border)] bg-[var(--nb-primary)]"
                              />
                              <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <h4 className="font-display text-sm font-bold text-[var(--nb-ink)]">
                                  {role.title}
                                </h4>
                                <time className="rounded-full brutalist-border-sm bg-[var(--nb-surface)] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[var(--nb-ink)]">
                                  {role.period}
                                </time>
                              </div>
                              <ul className="mt-1.5 space-y-1">
                                {role.points.map((pt, idx) => (
                                  <li
                                    key={idx}
                                    className="text-xs leading-relaxed text-[var(--nb-ink)] sm:text-sm"
                                  >
                                    {pt}
                                  </li>
                                ))}
                              </ul>
                            </li>
                          ))}
                        </ol>
                      </div>

                      {exp.image && (
                        <figure className="self-start overflow-hidden rounded-xl brutalist-border bg-[var(--nb-surface)] lg:col-span-5">
                          <div className="aspect-[16/10] w-full overflow-hidden border-b-2 border-[var(--nb-border)]">
                            <img
                              src={exp.image.src}
                              alt={exp.image.alt}
                              loading="lazy"
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <figcaption className="p-3 text-xs font-semibold text-[var(--nb-ink)]">
                            {exp.image.caption}
                          </figcaption>
                        </figure>
                      )}
                    </div>
                  </article>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
