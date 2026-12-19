import { useEffect, useState } from 'react';
import { FEATURED_RESEARCH } from '../../data/portfolioData';
import type { ProjectScreenshot } from '../../types/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

export function FeaturedResearchSection() {
  const [zoomPhoto, setZoomPhoto] = useState<ProjectScreenshot | null>(null);

  // Tampilkan hanya sertifikat dan foto penyerahan penghargaan
  const catalogPhotos = [
    FEATURED_RESEARCH.gallery[0],
    FEATURED_RESEARCH.gallery[2],
  ].filter((item): item is ProjectScreenshot => Boolean(item));

  useEffect(() => {
    if (!zoomPhoto) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomPhoto(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [zoomPhoto]);

  return (
    <section
      id="riset"
      aria-labelledby="research-heading"
      className="border-b-4 border-[var(--nb-border)] bg-white/75 py-10 sm:py-12 dark:bg-[#221c1c]/80"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading id="research-heading" title="Publikasi & Riset" compact />

        {/* Baris Atas: Keterangan Publikasi (Struktur Katalog) */}
        <article className="mb-6 grid grid-cols-1 gap-6 border-b-2 border-[var(--nb-border)] pb-6 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-2.5 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-bold uppercase tracking-wider text-[var(--nb-primary)]">
              <span>{FEATURED_RESEARCH.award}</span>
              <span aria-hidden="true" className="text-[var(--nb-muted)]">
                &bull;
              </span>
              <time className="text-[var(--nb-ink)]">{FEATURED_RESEARCH.date}</time>
            </div>

            <h3 className="font-display text-xl leading-snug font-extrabold text-[var(--nb-ink)] sm:text-2xl">
              {FEATURED_RESEARCH.titleEn}
            </h3>

            <p className="text-sm italic text-[var(--nb-muted)]">
              {FEATURED_RESEARCH.titleId}
            </p>

            <p className="pt-0.5 text-xs leading-relaxed text-[var(--nb-muted)]">
              <strong className="font-bold text-[var(--nb-ink)]">Penulis:</strong>{' '}
              {FEATURED_RESEARCH.authors} &bull;{' '}
              <strong className="font-bold text-[var(--nb-ink)]">Pembimbing:</strong>{' '}
              {FEATURED_RESEARCH.supervisor} &bull;{' '}
              <strong className="font-bold text-[var(--nb-ink)]">ID:</strong>{' '}
              {FEATURED_RESEARCH.credentialId}
            </p>
          </div>

          <div className="space-y-3 border-t-2 border-[var(--nb-border)] pt-4 lg:col-span-5 lg:border-t-0 lg:border-l-2 lg:pt-0 lg:pl-7">
            <p className="text-sm leading-relaxed text-[var(--nb-ink)]">
              {FEATURED_RESEARCH.summary}
            </p>

            <ol className="divide-y divide-[var(--nb-border)]/25 border-t border-[var(--nb-border)]/25">
              {FEATURED_RESEARCH.keyPoints.map((point, index) => (
                <li
                  key={index}
                  className="flex items-baseline gap-3 py-1.5 text-xs leading-relaxed text-[var(--nb-ink)]"
                >
                  <span className="font-display shrink-0 text-xs font-extrabold text-[var(--nb-primary)]">
                    0{index + 1}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ol>
          </div>
        </article>

        {/* Baris Bawah: Katalog 2 Item (Sertifikat & Foto Penghargaan) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-stretch">
          {catalogPhotos.map((photo, index) => {
            const isCertificate = index === 0;
            return (
              <figure
                key={photo.src}
                className={`group flex flex-col overflow-hidden rounded-2xl brutalist-border brutalist-shadow bg-[var(--nb-surface)] ${
                  isCertificate ? 'md:col-span-8' : 'md:col-span-4'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setZoomPhoto(photo)}
                  aria-label={`Perbesar ${photo.caption}`}
                  className={`relative block w-full overflow-hidden border-b-2 border-[var(--nb-border)] bg-[var(--nb-bg)] text-left focus:outline-none cursor-pointer ${
                    isCertificate
                      ? 'aspect-[16/10]'
                      : 'aspect-[3/4] md:aspect-auto md:flex-1'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className={`transition-transform duration-300 group-hover:scale-[1.02] ${
                      isCertificate
                        ? 'h-full w-full bg-white object-contain'
                        : 'h-full w-full object-cover object-[center_78%] md:absolute md:inset-0'
                    }`}
                  />
                </button>

                <figcaption className="mt-auto flex items-center justify-between gap-3 bg-[var(--nb-surface-lowest)] px-4 py-2.5">
                  <div className="flex min-w-0 items-baseline gap-2">
                    <span className="font-display shrink-0 text-xs font-extrabold text-[var(--nb-primary)]">
                      0{index + 1}
                    </span>
                    <span className="text-xs leading-snug font-bold text-[var(--nb-ink)]">
                      {photo.caption}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setZoomPhoto(photo)}
                    aria-label={`Lihat penuh ${photo.caption}`}
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg brutalist-border-sm bg-[var(--nb-surface)] text-[var(--nb-ink)] hover:bg-[#afebe7] hover:text-[#1e1b1b] cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                      zoom_in
                    </span>
                  </button>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Pratinjau Penuh Gambar Katalog */}
      {zoomPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomPhoto.caption}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            aria-hidden="true"
            onClick={() => setZoomPhoto(null)}
            className="fixed inset-0 bg-[#1e1b1b]/75 backdrop-blur-xs"
          />
          <div className="relative z-10 max-w-3xl overflow-hidden rounded-2xl brutalist-border brutalist-shadow-lg bg-[var(--nb-bg)] p-4">
            <div className="mb-3 flex items-center justify-between gap-4 border-b-2 border-[var(--nb-border)] pb-3">
              <h4 className="font-display text-sm font-extrabold text-[var(--nb-ink)]">
                {zoomPhoto.caption}
              </h4>
              <button
                type="button"
                onClick={() => setZoomPhoto(null)}
                aria-label="Tutup pratinjau"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl brutalist-border brutalist-shadow brutalist-hover brutalist-active bg-[var(--nb-surface-lowest)] text-[var(--nb-ink)] cursor-pointer"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <img
              src={zoomPhoto.src}
              alt={zoomPhoto.alt}
              className="max-h-[78vh] w-full rounded-xl brutalist-border-sm bg-white object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
