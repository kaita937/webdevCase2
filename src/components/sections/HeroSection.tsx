import { useState, type CSSProperties } from 'react';
import { PROFILE_DATA } from '../../data/portfolioData';
import { SKILL_LOGO_MAP } from '../../data/skillLogos';

interface CuratedStackItem {
  skillKey: string;
  label: string;
  category: string;
}

const HERO_CURATED_ROWS: CuratedStackItem[][] = [
  [
    { skillKey: 'React.js (v18/v19)', label: 'React', category: 'Frontend' },
    { skillKey: 'TypeScript', label: 'TypeScript', category: 'Frontend' },
    { skillKey: 'Tailwind CSS (v4)', label: 'Tailwind CSS', category: 'Frontend' },
  ],
  [
    { skillKey: 'Vite', label: 'Vite', category: 'Frontend' },
    { skillKey: 'Laravel 12', label: 'Laravel', category: 'Backend' },
    { skillKey: 'Python', label: 'Python', category: 'AI / ML' },
    { skillKey: 'FastAPI', label: 'FastAPI', category: 'Backend' },
  ],
  [
    { skillKey: 'KNN & Random Forest', label: 'scikit-learn', category: 'AI / ML' },
    { skillKey: 'PostgreSQL', label: 'PostgreSQL', category: 'Database' },
    { skillKey: 'Supabase (Auth, RPC, RLS)', label: 'Supabase', category: 'Database' },
  ],
];

const FLOAT_DURATIONS = ['3.4s', '3.9s', '4.3s', '3.6s', '4.5s'];

export function HeroSection() {
  const [hoveredStack, setHoveredStack] = useState<string | null>(null);
  const [pinnedStack, setPinnedStack] = useState<string | null>(null);

  const activeKey = hoveredStack ?? pinnedStack;

  return (
    <section
      id="tentang"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b-4 border-[var(--nb-border)] bg-transparent"
    >
      <div className="relative mx-auto max-w-6xl px-4 pt-8 pb-8 sm:px-6 lg:min-h-[560px] lg:py-7 xl:min-h-[580px]">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:min-h-[504px] lg:grid-cols-2 lg:gap-0 xl:min-h-[524px]">
          {/* Left Zone: Open Canvas Display Typography, CTA & Social Cluster */}
          <div className="relative z-10 flex flex-col justify-between lg:py-6 lg:pr-28 xl:pr-36">
            <div>
              <h1
                id="hero-heading"
                className="font-display text-4xl leading-[0.94] font-extrabold tracking-[-0.03em] text-[var(--nb-ink)] uppercase sm:text-5xl lg:text-[3.1rem] xl:text-[3.65rem]"
              >
                <span className="block">Zaki Yamani</span>
                <span className="block">Quthub</span>
              </h1>

              <p className="mt-4 max-w-[310px] text-sm leading-relaxed font-medium text-[var(--nb-muted)] sm:text-[15px]">
                Membangun aplikasi web full-stack, sistem pencarian semantik, dan
                Machine Learning terapan.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#proyek-keahlian"
                  className="inline-flex items-center gap-2 rounded-full brutalist-border brutalist-shadow brutalist-hover brutalist-active bg-[var(--nb-primary)] px-6 py-2.5 text-xs font-bold tracking-wider text-white uppercase hover:bg-[var(--nb-primary-container)]"
                >
                  <span>Lihat Proyek</span>
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    arrow_outward
                  </span>
                </a>

                <a
                  href={PROFILE_DATA.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full brutalist-border brutalist-shadow brutalist-hover brutalist-active bg-[var(--nb-surface-lowest)] px-5 py-2.5 text-xs font-bold tracking-wider text-[var(--nb-ink)] uppercase"
                >
                  <span>CV (PDF)</span>
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    description
                  </span>
                </a>
              </div>
            </div>

            {/* Bottom-Left Social Icons & Affiliation */}
            <div className="mt-8 max-w-[295px] lg:mt-12">
              <div className="flex items-center gap-2.5">
                <a
                  href={PROFILE_DATA.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Zaki Yamani Quthub"
                  title={PROFILE_DATA.githubHandle}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full brutalist-border-sm brutalist-shadow-sm brutalist-hover brutalist-active bg-[var(--nb-surface-lowest)] text-[var(--nb-ink)]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-[18px] w-[18px] fill-current"
                  >
                    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.93.58.1.79-.25.79-.56 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                  </svg>
                </a>

                <a
                  href={PROFILE_DATA.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Zaki Yamani Quthub"
                  title="LinkedIn Zaki Yamani Quthub"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full brutalist-border-sm brutalist-shadow-sm brutalist-hover brutalist-active bg-[var(--nb-surface-lowest)] text-[var(--nb-ink)]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-[17px] w-[17px] fill-current"
                  >
                    <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                  </svg>
                </a>

                <a
                  href={`mailto:${PROFILE_DATA.email}`}
                  aria-label={`Kirim email ke ${PROFILE_DATA.email}`}
                  title={PROFILE_DATA.email}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full brutalist-border-sm brutalist-shadow-sm brutalist-hover brutalist-active bg-[var(--nb-surface-lowest)] text-[var(--nb-ink)]"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    mail
                  </span>
                </a>
              </div>

              <div className="mt-3 space-y-0.5">
                <p className="text-xs font-bold text-[var(--nb-ink)]">
                  Teknik Informatika, FASILKOM UNSRI
                </p>
                <p className="text-xs text-[var(--nb-muted)]">
                  {PROFILE_DATA.location} &bull; {PROFILE_DATA.cohort}
                </p>
              </div>
            </div>
          </div>

          {/* Right Zone: Architectural Neo-Brutalist White Panel */}
          <div className="relative z-10 flex flex-col justify-between overflow-hidden rounded-3xl brutalist-border brutalist-shadow-lg bg-[var(--nb-surface-lowest)]">
            <div className="grid grid-cols-1 sm:grid-cols-12 lg:block lg:h-full">
              <div className="flex flex-col justify-center gap-10 p-5 pb-6 sm:col-span-7 sm:p-6 lg:h-full lg:gap-11 lg:py-8 lg:pr-7 lg:pl-36 xl:gap-12 xl:py-9 xl:pr-9 xl:pl-44">
                {/* Top: Pixel Chat Bubble Ornament Pointing Toward Portrait */}
                <div className="relative mb-3 flex justify-center sm:justify-start">
                  <div className="relative inline-block max-w-full">
                    {/* Pixel Hard Drop Shadow */}
                    <div
                      aria-hidden="true"
                      className="nb-pixel-clip pointer-events-none absolute inset-0 translate-x-1 translate-y-1 bg-[var(--nb-shadow)]"
                    />

                    {/* Pixel Outer Border & Surface Fill */}
                    <div className="nb-pixel-clip relative bg-[var(--nb-border)] p-[4px]">
                      <div className="nb-pixel-clip-inner bg-[var(--nb-surface)] px-5 py-3.5 sm:px-6 sm:py-4">
                        <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-widest text-[var(--nb-primary)] uppercase">
                          <span>Fokus Bidang</span>
                          <span
                            className="inline-block h-2 w-2 bg-[var(--nb-primary)]"
                            aria-hidden="true"
                          />
                        </p>
                        <p className="mt-1 font-display text-lg leading-[1.16] font-extrabold tracking-tight text-[var(--nb-ink)] sm:text-xl xl:text-[1.45rem]">
                          Full-Stack Web &amp;
                          <br />
                          Machine Learning
                        </p>
                      </div>
                    </div>

                    {/* 4px-Grid Stepped Pixel Speech Tail Pointing to Person */}
                    <svg
                      viewBox="0 0 8 6"
                      aria-hidden="true"
                      shapeRendering="crispEdges"
                      className="pointer-events-none absolute -bottom-[20px] left-6 h-[24px] w-[32px] sm:right-6 sm:left-auto sm:-scale-x-100 lg:right-auto lg:left-6 lg:scale-x-100"
                    >
                      {/* Fill bridging the bottom border */}
                      <path
                        d="M3 0h3v1H3zM2 1h3v1H2zM1 2h2v1H1zM1 3h1v1H1z"
                        fill="var(--nb-surface)"
                      />
                      {/* Pixel border */}
                      <path
                        d="M2 0h1v1H2zM6 0h1v1H6zM1 1h1v1H1zM5 1h1v1H5zM0 2h1v1H0zM3 2h2v1H3zM0 3h1v1H0zM2 3h1v1H2zM0 4h2v1H0z"
                        fill="var(--nb-border)"
                      />
                      {/* Pixel shadow (+1, +1) */}
                      <path
                        d="M6 1h2v1H6zM5 2h2v1H5zM3 3h3v1H3zM2 4h2v1H2zM1 5h2v1H1z"
                        fill="var(--nb-shadow)"
                      />
                    </svg>
                  </div>
                </div>

                {/* Open Floating Curated Tech Stack Icons (Directly on White Card) */}
                <div aria-label="Stack teknologi inti" className="space-y-5 py-1">
                  {HERO_CURATED_ROWS.map((row, rowIdx) => (
                    <ul
                      key={`stack-row-${rowIdx}`}
                      className="flex items-center justify-center gap-3.5 sm:gap-4 xl:gap-5"
                    >
                      {row.map((item, colIdx) => {
                        const logo = SKILL_LOGO_MAP[item.skillKey]?.[0];
                        if (!logo) return null;
                        const globalIdx = rowIdx * 4 + colIdx;
                        const isEven = (rowIdx + colIdx) % 2 === 0;
                        const isSelected = activeKey === item.skillKey;
                        const floatStyle = {
                          '--float-duration':
                            FLOAT_DURATIONS[globalIdx % FLOAT_DURATIONS.length],
                          '--float-delay': `-${((globalIdx * 0.5) % 3).toFixed(2)}s`,
                        } as CSSProperties;

                        return (
                          <li
                            key={item.skillKey}
                            className={`relative ${
                              isSelected ? 'z-30' : 'z-10 hover:z-30 focus-within:z-30'
                            }`}
                          >
                            <button
                              type="button"
                              style={floatStyle}
                              aria-label={`${item.label} — ${item.category}`}
                              onMouseEnter={() => setHoveredStack(item.skillKey)}
                              onMouseLeave={() =>
                                setHoveredStack((prev) =>
                                  prev === item.skillKey ? null : prev
                                )
                              }
                              onFocus={() => setHoveredStack(item.skillKey)}
                              onBlur={() =>
                                setHoveredStack((prev) =>
                                  prev === item.skillKey ? null : prev
                                )
                              }
                              onClick={() =>
                                setPinnedStack((prev) =>
                                  prev === item.skillKey ? null : item.skillKey
                                )
                              }
                              className={`group relative flex h-12 w-12 items-center justify-center rounded-2xl brutalist-border bg-white transition-transform duration-150 focus:outline-none sm:h-[52px] sm:w-[52px] xl:h-14 xl:w-14 cursor-pointer ${
                                isEven ? 'nb-floating-tile-even' : 'nb-floating-tile-odd'
                              } ${
                                isSelected
                                  ? 'nb-floating-paused -translate-y-1.5 scale-110 bg-[#afebe7] shadow-[6px_6px_0px_0px_var(--nb-shadow)]'
                                  : 'brutalist-shadow hover:-translate-y-1.5 hover:scale-110'
                              }`}
                            >
                              <img
                                src={logo.src}
                                alt={logo.alt}
                                loading="eager"
                                className="h-6 w-6 object-contain select-none sm:h-7 sm:w-7"
                              />
                              <span className="sr-only">{item.label}</span>

                              <span
                                role="tooltip"
                                className={`pointer-events-none absolute bottom-[calc(100%+10px)] left-1/2 z-40 w-max -translate-x-1/2 rounded-lg border-2 border-[#1e1b1b] bg-[#1e1b1b] px-2.5 py-1 text-center whitespace-nowrap shadow-[3px_3px_0px_0px_#b2000a] transition-all duration-150 ${
                                  isSelected
                                    ? 'translate-y-0 opacity-100'
                                    : 'translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100'
                                }`}
                              >
                                <span className="block font-display text-[10px] leading-tight font-extrabold tracking-wide text-[#fff8f7] uppercase">
                                  {item.label}
                                </span>
                                <span
                                  aria-hidden="true"
                                  className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-r-2 border-b-2 border-[#1e1b1b] bg-[#1e1b1b]"
                                />
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  ))}
                </div>
              </div>

              {/* Mobile / Tablet Cutout Portrait anchored flush to bottom of White Panel */}
              <div className="flex items-end justify-center px-4 pt-1 sm:col-span-5 sm:px-2 sm:pt-6 lg:hidden">
                <img
                  src={PROFILE_DATA.avatarSrc}
                  alt="Potret Zaki Yamani Quthub"
                  className="block h-56 w-auto object-contain object-bottom select-none sm:h-72"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Center-Overlapping Foreground Cutout Portrait */}
        <div className="pointer-events-none hidden lg:absolute lg:bottom-0 lg:left-1/2 lg:z-20 lg:block lg:-translate-x-1/2">
          <img
            src={PROFILE_DATA.avatarSrc}
            alt="Potret Zaki Yamani Quthub"
            className="block w-[320px] max-w-none object-contain object-bottom select-none xl:w-[384px]"
          />
        </div>
      </div>
    </section>
  );
}
