import type { ProjectItem } from '../../types/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onSelectProject }: ProjectCardProps) {
  const cover = project.screenshots[0];
  const visibleStack = project.techStack.slice(0, 2);
  const extraCount = project.techStack.length - visibleStack.length;

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl brutalist-border brutalist-shadow-sm bg-[var(--nb-surface-lowest)] sm:flex-row">
      <button
        type="button"
        onClick={() => onSelectProject(project)}
        aria-label={`Buka detail ${project.title}`}
        className="block aspect-[16/9] w-full shrink-0 overflow-hidden border-b-2 border-[var(--nb-border)] bg-[var(--nb-surface)] text-left focus:outline-none sm:aspect-auto sm:w-32 sm:border-r-2 sm:border-b-0 cursor-pointer"
      >
        <img
          src={cover.src}
          alt={cover.alt}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </button>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-1.5 px-3 py-2">
        <div className="space-y-0.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="truncate font-display text-sm font-extrabold tracking-tight text-[var(--nb-ink)]">
              {project.title}
            </h3>
            <div className="flex shrink-0 items-center gap-1">
              {project.categories.slice(0, 2).map((category) => (
                <span
                  key={category}
                  className="rounded-full border border-[var(--nb-border)] bg-[#afebe7] px-2 py-0.2 text-[9px] font-bold uppercase tracking-wide text-[#1e1b1b]"
                >
                  {category}
                </span>
              ))}
              <time className="hidden text-[10px] font-bold uppercase text-[var(--nb-muted)] sm:inline">
                {project.period}
              </time>
            </div>
          </div>

          <p className="text-[11px] leading-snug text-[var(--nb-muted)] sm:truncate">
            {project.summary}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-1.5 pt-0.5">
          <ul className="flex flex-wrap items-center gap-1" aria-label={`Teknologi pada ${project.title}`}>
            {visibleStack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-[var(--nb-border)] bg-[var(--nb-bg)] px-2 py-0.2 text-[9px] font-bold uppercase tracking-wide text-[var(--nb-ink)]"
              >
                {tech}
              </li>
            ))}
            {extraCount > 0 && (
              <li className="rounded-full border border-[var(--nb-border)] bg-[var(--nb-surface)] px-1.5 py-0.2 text-[9px] font-bold uppercase text-[var(--nb-ink)]">
                +{extraCount}
              </li>
            )}
          </ul>

          <div className="flex shrink-0 items-center gap-1.5 text-[10px] font-bold">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 rounded-lg brutalist-border-sm brutalist-shadow-sm brutalist-hover brutalist-active bg-[var(--nb-surface)] px-2 py-0.5 text-[var(--nb-ink)]"
              >
                <span className="material-symbols-outlined text-[12px]" aria-hidden="true">
                  code
                </span>
                <span>Repo</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 rounded-lg brutalist-border-sm brutalist-shadow-sm brutalist-hover brutalist-active bg-[#afebe7] px-2 py-0.5 text-[#1e1b1b]"
              >
                <span>Live</span>
                <span className="material-symbols-outlined text-[12px]" aria-hidden="true">
                  arrow_outward
                </span>
              </a>
            )}
            <button
              type="button"
              onClick={() => onSelectProject(project)}
              className="rounded-lg brutalist-border-sm brutalist-shadow-sm brutalist-hover brutalist-active bg-[var(--nb-primary)] px-2.5 py-0.5 text-white cursor-pointer"
            >
              Detail &rarr;
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
