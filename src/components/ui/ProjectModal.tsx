import { useEffect, useState } from 'react';
import type { ProjectItem } from '../../types/portfolio';
import { Badge } from './Badge';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    setActiveSlide(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && project.screenshots.length > 1) {
        setActiveSlide((prev) => (prev + 1) % project.screenshots.length);
      } else if (event.key === 'ArrowLeft' && project.screenshots.length > 1) {
        setActiveSlide((prev) => (prev - 1 + project.screenshots.length) % project.screenshots.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentScreenshot = project.screenshots[activeSlide] ?? project.screenshots[0];
  const hasMultipleSlides = project.screenshots.length > 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-[#1e1b1b]/75 backdrop-blur-xs"
      />

      <div className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl brutalist-border brutalist-shadow-lg bg-[var(--nb-bg)]">
        <div className="flex items-start justify-between gap-4 border-b-[3px] border-[var(--nb-border)] bg-[var(--nb-surface)] px-5 py-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-1.5">
              {project.categories.map((cat) => (
                <Badge key={cat} variant="accent">
                  {cat}
                </Badge>
              ))}
              <Badge mono>{project.period}</Badge>
            </div>
            <h3
              id="modal-project-title"
              className="font-display text-lg font-extrabold text-[var(--nb-ink)] sm:text-xl"
            >
              {project.title} &mdash;{' '}
              <span className="font-semibold text-[var(--nb-muted)]">
                {project.subtitle}
              </span>
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dialog proyek"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl brutalist-border brutalist-shadow brutalist-hover brutalist-active bg-[var(--nb-surface-lowest)] text-[var(--nb-ink)] cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="space-y-5 overflow-y-auto p-5">
          <figure className="overflow-hidden rounded-2xl brutalist-border bg-[var(--nb-surface)]">
            <div className="relative flex aspect-[16/9] items-center justify-center p-2 sm:p-3">
              <img
                src={currentScreenshot.src}
                alt={currentScreenshot.alt}
                className="max-h-full w-auto rounded-lg brutalist-border-sm object-contain"
              />

              {hasMultipleSlides && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSlide(
                        (prev) => (prev - 1 + project.screenshots.length) % project.screenshots.length
                      )
                    }
                    aria-label="Tangkapan layar sebelumnya"
                    className="absolute left-3 inline-flex h-9 w-9 items-center justify-center rounded-full brutalist-border-sm brutalist-shadow-sm brutalist-hover brutalist-active bg-[var(--nb-surface-lowest)] text-[var(--nb-ink)] cursor-pointer"
                  >
                    <span className="material-symbols-outlined" aria-hidden="true">
                      chevron_left
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSlide((prev) => (prev + 1) % project.screenshots.length)}
                    aria-label="Tangkapan layar berikutnya"
                    className="absolute right-3 inline-flex h-9 w-9 items-center justify-center rounded-full brutalist-border-sm brutalist-shadow-sm brutalist-hover brutalist-active bg-[var(--nb-surface-lowest)] text-[var(--nb-ink)] cursor-pointer"
                  >
                    <span className="material-symbols-outlined" aria-hidden="true">
                      chevron_right
                    </span>
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col justify-between gap-2 border-t-2 border-[var(--nb-border)] bg-[var(--nb-surface-lowest)] px-3.5 py-2.5 sm:flex-row sm:items-center">
              <figcaption className="text-xs font-semibold text-[var(--nb-ink)]">
                {currentScreenshot.caption}
              </figcaption>
              {hasMultipleSlides && (
                <div className="flex items-center gap-1.5">
                  {project.screenshots.map((shot, idx) => (
                    <button
                      key={shot.src}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`Pilih gambar ${idx + 1}`}
                      className={`h-2.5 rounded-full border border-[#1e1b1b] transition-all cursor-pointer ${
                        idx === activeSlide
                          ? 'w-6 bg-[var(--nb-primary)]'
                          : 'w-2.5 bg-[var(--nb-surface)]'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          </figure>

          <p className="text-sm leading-relaxed text-[var(--nb-ink)]">{project.summary}</p>

          <div className="space-y-2.5">
            <h4 className="font-display text-sm font-extrabold text-[var(--nb-ink)]">
              Detail ({project.role})
            </h4>
            <ul className="space-y-2">
              {project.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-sm leading-relaxed text-[var(--nb-ink)]"
                >
                  <span
                    className="material-symbols-outlined mt-0.5 shrink-0 text-[18px] text-[#2b6765] dark:text-[#afebe7]"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5 border-t-2 border-[var(--nb-border)] pt-4">
            <h4 className="font-display text-xs font-extrabold tracking-wider text-[var(--nb-ink)] uppercase">
              Stack Teknologi
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full brutalist-border-sm bg-[var(--nb-surface-lowest)] px-3 py-0.5 text-[11px] font-bold uppercase text-[var(--nb-ink)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {(project.repoUrl || project.liveUrl) && (
          <div className="flex items-center justify-end gap-3 border-t-[3px] border-[var(--nb-border)] bg-[var(--nb-surface)] px-5 py-3.5">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl brutalist-border brutalist-shadow brutalist-hover brutalist-active bg-[var(--nb-surface-lowest)] px-4 py-2 text-xs font-bold uppercase text-[var(--nb-ink)]"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  code
                </span>
                <span>Repository</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl brutalist-border brutalist-shadow brutalist-hover brutalist-active bg-[var(--nb-primary)] px-4 py-2 text-xs font-bold uppercase text-white"
              >
                <span>Kunjungi Situs</span>
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  arrow_outward
                </span>
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
