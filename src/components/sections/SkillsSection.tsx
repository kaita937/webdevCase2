import { useMemo, useState, type CSSProperties } from 'react';
import { SKILL_GROUPS } from '../../data/portfolioData';
import { SKILL_LOGO_MAP } from '../../data/skillLogos';
import { SectionHeading } from '../ui/SectionHeading';

interface FlattenedSkillItem {
  name: string;
  groupId: string;
  groupTitle: string;
}

const FLOAT_DURATIONS = ['3.4s', '3.9s', '4.3s', '3.6s', '4.6s', '4.1s'];

export function SkillsSection() {
  const [activeGroupId, setActiveGroupId] = useState<string>('all');
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [pinnedKey, setPinnedKey] = useState<string | null>(null);

  const activeSkillKey = hoveredKey ?? pinnedKey;

  const allSkills = useMemo<FlattenedSkillItem[]>(() => {
    return SKILL_GROUPS.flatMap((group) =>
      group.skills.map((skill) => ({
        name: skill,
        groupId: group.id,
        groupTitle: group.title,
      }))
    );
  }, []);

  const visibleSkills = useMemo(() => {
    if (activeGroupId === 'all') return allSkills;
    return allSkills.filter((item) => item.groupId === activeGroupId);
  }, [activeGroupId, allSkills]);

  const activeSkillObj = useMemo(
    () => visibleSkills.find((item) => `${item.groupId}:${item.name}` === activeSkillKey) ?? null,
    [visibleSkills, activeSkillKey]
  );

  return (
    <div
      aria-labelledby="skills-heading"
      className="overflow-x-clip bg-white/75 px-4 py-7 sm:px-6 lg:px-7 lg:py-5 dark:bg-[#221c1c]/80"
    >
      <div className="mx-auto max-w-3xl lg:max-w-none">
        <SectionHeading
          id="skills-heading"
          title="Teknologi & Keahlian"
          compact
        />

        {/* Filter Kategori */}
        <div
          role="group"
          aria-label="Filter kategori teknologi dan keahlian"
          className="mb-4 flex flex-wrap items-center gap-1.5"
        >
          <button
            type="button"
            onClick={() => {
              setActiveGroupId('all');
              setHoveredKey(null);
              setPinnedKey(null);
            }}
            aria-pressed={activeGroupId === 'all'}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide brutalist-border brutalist-shadow brutalist-hover brutalist-active cursor-pointer ${
              activeGroupId === 'all'
                ? 'bg-[var(--nb-primary)] text-white'
                : 'bg-[var(--nb-surface-lowest)] text-[var(--nb-ink)]'
            }`}
          >
            <span>Semua</span>
            <span
              className={`rounded-full px-1.5 text-[10px] font-bold ${
                activeGroupId === 'all'
                  ? 'bg-white text-[#1e1b1b]'
                  : 'bg-[var(--nb-surface)] text-[var(--nb-ink)]'
              }`}
            >
              {allSkills.length}
            </span>
          </button>

          {SKILL_GROUPS.map((group) => {
            const isActive = activeGroupId === group.id;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => {
                  setActiveGroupId(group.id);
                  setHoveredKey(null);
                  setPinnedKey(null);
                }}
                aria-pressed={isActive}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide brutalist-border brutalist-shadow brutalist-hover brutalist-active cursor-pointer ${
                  isActive
                    ? 'bg-[var(--nb-primary)] text-white'
                    : 'bg-[var(--nb-surface-lowest)] text-[var(--nb-ink)]'
                }`}
              >
                <span>{group.title}</span>
                <span
                  className={`rounded-full px-1.5 text-[10px] font-bold ${
                    isActive
                      ? 'bg-white text-[#1e1b1b]'
                      : 'bg-[var(--nb-surface)] text-[var(--nb-ink)]'
                  }`}
                >
                  {group.skills.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Kanvas Grid Ikon Melayang (Staggered Floating Neo-Brutalist Tiles) */}
        <div className="rounded-2xl brutalist-border brutalist-shadow bg-[var(--nb-surface)] px-4 pt-11 pb-4 sm:px-5 sm:pt-12 sm:pb-5">
          <ul
            aria-label="Daftar ikon teknologi dan keahlian"
            className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
          >
            {visibleSkills.map((item, idx) => {
              const key = `${item.groupId}:${item.name}`;
              const logos = SKILL_LOGO_MAP[item.name] ?? [];
              const isSelected = activeSkillKey === key;
              const isDual = logos.length > 1;
              const floatStyle = {
                '--float-duration': FLOAT_DURATIONS[idx % FLOAT_DURATIONS.length],
                '--float-delay': `-${((idx * 0.43) % 3.5).toFixed(2)}s`,
              } as CSSProperties;

              return (
                <li
                  key={key}
                  className={`relative ${idx % 2 === 0 ? 'mt-0' : 'sm:mt-1.5'} ${
                    isSelected ? 'z-30' : 'z-10 hover:z-30 focus-within:z-30'
                  }`}
                >
                  <button
                    type="button"
                    style={floatStyle}
                    aria-label={`${item.name} — ${item.groupTitle}`}
                    onMouseEnter={() => setHoveredKey(key)}
                    onMouseLeave={() =>
                      setHoveredKey((prev) => (prev === key ? null : prev))
                    }
                    onFocus={() => setHoveredKey(key)}
                    onBlur={() =>
                      setHoveredKey((prev) => (prev === key ? null : prev))
                    }
                    onClick={() =>
                      setPinnedKey((prev) => (prev === key ? null : key))
                    }
                    className={`group relative flex items-center justify-center rounded-xl brutalist-border bg-white transition-transform duration-150 focus:outline-none cursor-pointer ${
                      idx % 2 === 0 ? 'nb-floating-tile-even' : 'nb-floating-tile-odd'
                    } ${
                      isDual
                        ? 'h-12 gap-1.5 px-2.5 sm:h-12 sm:px-3'
                        : 'h-12 w-12 sm:h-12 sm:w-12'
                    } ${
                      isSelected
                        ? 'nb-floating-paused -translate-y-1.5 scale-110 bg-[#afebe7] shadow-[6px_6px_0px_0px_var(--nb-shadow)]'
                        : 'brutalist-shadow hover:-translate-y-1.5 hover:scale-110'
                    }`}
                  >
                    {logos.map((logo) => (
                      <img
                        key={logo.src}
                        src={logo.src}
                        alt={logo.alt}
                        loading="lazy"
                        className={`${
                          isDual ? 'h-5 w-5 sm:h-6 sm:w-6' : 'h-6 w-6 sm:h-7 sm:w-7'
                        } object-contain select-none`}
                      />
                    ))}
                    <span className="sr-only">{item.name}</span>

                    {/* Tooltip Neo-Brutalist */}
                    <span
                      role="tooltip"
                      className={`pointer-events-none absolute bottom-[calc(100%+12px)] left-1/2 z-40 w-max max-w-[165px] -translate-x-1/2 rounded-xl border-2 border-[#1e1b1b] bg-[#1e1b1b] px-3 py-1.5 text-center shadow-[3px_3px_0px_0px_#b2000a] transition-all duration-150 sm:max-w-none sm:whitespace-nowrap ${
                        isSelected
                          ? 'translate-y-0 opacity-100'
                          : 'translate-y-1.5 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100'
                      }`}
                    >
                      <span className="block font-display text-[11px] leading-tight font-extrabold tracking-wide text-[#fff8f7] uppercase">
                        {item.name}
                      </span>
                      <span className="mt-0.5 block text-[9px] font-bold tracking-wider text-[#afebe7] uppercase">
                        {item.groupTitle}
                      </span>
                      {/* Panah Bawah Tooltip */}
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 border-r-2 border-b-2 border-[#1e1b1b] bg-[#1e1b1b]"
                      />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Baris Info Interaktif di Bawah Area Melayang */}
          <div className="mt-5 flex items-center justify-center border-t-2 border-[var(--nb-border)] pt-3.5 text-center">
            {activeSkillObj ? (
              <p className="inline-flex flex-wrap items-center justify-center gap-2 text-xs font-bold text-[var(--nb-ink)]">
                <span className="rounded-full brutalist-border-sm bg-[#afebe7] px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#1e1b1b]">
                  {activeSkillObj.groupTitle}
                </span>
                <span className="font-display text-sm font-extrabold">
                  {activeSkillObj.name}
                </span>
              </p>
            ) : (
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--nb-muted)]">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  touch_app
                </span>
                <span>Hover atau ketuk ikon</span>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
