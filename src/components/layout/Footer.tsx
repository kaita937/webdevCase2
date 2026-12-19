import { PROFILE_DATA } from '../../data/portfolioData';

export function Footer() {
  return (
    <footer className="relative z-10 border-t-4 border-[var(--nb-border)] bg-[var(--nb-surface)] py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-4 text-xs font-semibold text-[var(--nb-ink)] sm:flex-row sm:items-center sm:px-6">
        <p>
          &copy; {new Date().getFullYear()} {PROFILE_DATA.name}
        </p>

        <div className="flex items-center gap-4">
          <a
            href={PROFILE_DATA.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-2 underline-offset-4 hover:text-[var(--nb-primary)]"
          >
            GitHub
          </a>
          <a
            href={PROFILE_DATA.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-2 underline-offset-4 hover:text-[var(--nb-primary)]"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PROFILE_DATA.email}`}
            className="underline decoration-2 underline-offset-4 hover:text-[var(--nb-primary)]"
          >
            Email
          </a>
          <a
            href="#tentang"
            aria-label="Kembali ke atas"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl brutalist-border brutalist-shadow brutalist-hover brutalist-active bg-[var(--nb-surface-lowest)] text-[var(--nb-ink)]"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              arrow_upward
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
