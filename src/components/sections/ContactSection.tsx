import { useState } from 'react';
import { PROFILE_DATA } from '../../data/portfolioData';
import { SectionHeading } from '../ui/SectionHeading';

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE_DATA.email}`;
    }
  };

  return (
    <section
      id="kontak"
      aria-labelledby="contact-heading"
      className="bg-transparent py-14 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          id="contact-heading"
          title="Kontak"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-center justify-between rounded-2xl brutalist-border brutalist-shadow bg-[var(--nb-surface-lowest)] p-4">
            <a
              href={`mailto:${PROFILE_DATA.email}`}
              className="min-w-0 pr-2 hover:text-[var(--nb-primary)]"
            >
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--nb-muted)]">
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  mail
                </span>
                EMAIL
              </span>
              <p className="mt-1.5 truncate text-xs font-bold text-[var(--nb-ink)]">
                {PROFILE_DATA.email}
              </p>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Salin alamat email"
              title="Salin email"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl brutalist-border brutalist-shadow brutalist-hover brutalist-active bg-[var(--nb-surface)] text-[var(--nb-ink)] cursor-pointer"
            >
              <span
                className="material-symbols-outlined text-[18px]"
                aria-hidden="true"
              >
                {copiedEmail ? 'check' : 'content_copy'}
              </span>
            </button>
          </div>

          <a
            href={PROFILE_DATA.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-2xl brutalist-border brutalist-shadow brutalist-hover brutalist-active bg-[var(--nb-surface-lowest)] p-4"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--nb-muted)]">
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  code
                </span>
                GITHUB
              </span>
              <p className="mt-1.5 text-xs font-bold text-[var(--nb-ink)]">
                @kaita937
              </p>
            </div>
            <span className="material-symbols-outlined text-[var(--nb-ink)]" aria-hidden="true">
              arrow_outward
            </span>
          </a>

          <a
            href={PROFILE_DATA.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-2xl brutalist-border brutalist-shadow brutalist-hover brutalist-active bg-[var(--nb-surface-lowest)] p-4"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--nb-muted)]">
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  work
                </span>
                LINKEDIN
              </span>
              <p className="mt-1.5 text-xs font-bold text-[var(--nb-ink)]">
                Zaki Yamani Quthub
              </p>
            </div>
            <span className="material-symbols-outlined text-[var(--nb-ink)]" aria-hidden="true">
              arrow_outward
            </span>
          </a>

          <a
            href={PROFILE_DATA.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-2xl brutalist-border brutalist-shadow brutalist-hover brutalist-active bg-[var(--nb-surface-lowest)] p-4"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--nb-muted)]">
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  description
                </span>
                DOKUMEN
              </span>
              <p className="mt-1.5 text-xs font-bold text-[var(--nb-ink)]">
                Unduh CV (PDF)
              </p>
            </div>
            <span className="material-symbols-outlined text-[var(--nb-ink)]" aria-hidden="true">
              arrow_outward
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
