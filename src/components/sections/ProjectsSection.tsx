import { useMemo, useState } from 'react';
import { PROJECT_CATEGORIES, PROJECTS_DATA } from '../../data/portfolioData';
import type { ProjectCategory, ProjectItem } from '../../types/portfolio';
import { ProjectCard } from '../ui/ProjectCard';
import { ProjectModal } from '../ui/ProjectModal';
import { SectionHeading } from '../ui/SectionHeading';

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      Semua: PROJECTS_DATA.length,
      'Full-Stack': 0,
      'AI / ML': 0,
      Research: 0,
    };

    for (const project of PROJECTS_DATA) {
      for (const cat of project.categories) {
        counts[cat] += 1;
      }
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return PROJECTS_DATA.filter((project) => {
      const matchesCategory =
        activeCategory === 'Semua' || project.categories.includes(activeCategory);

      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const searchableText = [
        project.title,
        project.subtitle,
        project.summary,
        project.role,
        ...project.techStack,
      ]
        .join(' ')
        .toLowerCase();

      return searchableText.includes(normalizedQuery);
    });
  }, [activeCategory, searchQuery]);

  return (
    <div
      aria-labelledby="projects-heading"
      className="border-b-4 border-[var(--nb-border)] bg-transparent px-4 py-7 sm:px-6 lg:border-r-4 lg:border-b-0 lg:px-7 lg:py-5"
    >
      <div className="mx-auto max-w-3xl lg:max-w-none">
        <SectionHeading
          id="projects-heading"
          title="Proyek Pilihan"
          compact
        />

        <div className="mb-3.5 flex flex-col gap-2 xl:flex-row xl:items-center xl:justify-between">
          <div
            role="group"
            aria-label="Filter kategori proyek"
            className="flex flex-wrap items-center gap-1"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide brutalist-border-sm brutalist-shadow-sm brutalist-hover brutalist-active cursor-pointer ${
                    isActive
                      ? 'bg-[var(--nb-primary)] text-white'
                      : 'bg-[var(--nb-surface-lowest)] text-[var(--nb-ink)]'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-full px-1 text-[9px] font-bold ${
                      isActive ? 'bg-white text-[#1e1b1b]' : 'bg-[var(--nb-surface)] text-[var(--nb-ink)]'
                    }`}
                  >
                    {categoryCounts[category]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full xl:w-36">
            <span
              aria-hidden="true"
              className="material-symbols-outlined pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-[15px] text-[var(--nb-ink)]"
            >
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari stack..."
              aria-label="Cari proyek berdasarkan judul atau teknologi"
              className="w-full rounded-xl brutalist-input bg-[var(--nb-surface-lowest)] py-1 pr-7 pl-7.5 text-[11px] font-semibold text-[var(--nb-ink)] placeholder:text-[var(--nb-muted)] focus:outline-none focus:ring-0"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Bersihkan kata kunci pencarian"
                className="absolute top-1/2 right-2 -translate-y-1/2 text-[var(--nb-ink)] hover:text-[var(--nb-primary)] cursor-pointer"
              >
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  close
                </span>
              </button>
            )}
          </div>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="flex flex-col gap-2">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelectProject={setSelectedProject}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl brutalist-border brutalist-shadow bg-[var(--nb-surface-lowest)] p-10 text-center">
            <p className="text-sm font-semibold text-[var(--nb-ink)]">
              Tidak ada proyek yang cocok dengan filter &ldquo;{activeCategory}&rdquo; dan kata kunci &ldquo;
              {searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('Semua');
                setSearchQuery('');
              }}
              className="mt-4 rounded-xl brutalist-border brutalist-shadow brutalist-hover brutalist-active bg-[var(--nb-primary)] px-4 py-2 text-xs font-bold uppercase text-white cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        )}
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
