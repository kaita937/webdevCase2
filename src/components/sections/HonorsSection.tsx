import { useCallback, useEffect, useRef, useState } from 'react';
import { HONORS_AND_CERTS } from '../../data/portfolioData';
import type { HonorItem } from '../../types/portfolio';
import { Badge } from '../ui/Badge';
import { SectionHeading } from '../ui/SectionHeading';

const AUTO_PLAY_INTERVAL_MS = 3500;

export function HonorsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [previewItem, setPreviewItem] = useState<HonorItem | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(0);

  const syncCarouselBounds = useCallback(() => {
    const track = trackRef.current;
    if (!track || HONORS_AND_CERTS.length === 0) return;

    const children = Array.from(track.children) as HTMLElement[];
    let closestIdx = 0;
    let minDistance = Infinity;
    for (let i = 0; i < children.length; i++) {
      const dist = Math.abs(children[i].offsetLeft - track.scrollLeft);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = i;
      }
    }

    activeIndexRef.current = closestIdx;
    setActiveIndex(closestIdx);
  }, []);

  const scrollToFrame = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track || HONORS_AND_CERTS.length === 0) return;
    const clamped = Math.max(0, Math.min(index, HONORS_AND_CERTS.length - 1));
    const targetCard = track.children[clamped] as HTMLElement | undefined;
    if (targetCard) {
      track.scrollTo({ left: targetCard.offsetLeft, behavior: 'smooth' });
    }
    activeIndexRef.current = clamped;
    setActiveIndex(clamped);
  }, []);

  const handleNext = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
    if (atEnd) {
      scrollToFrame(0);
    } else {
      scrollToFrame(activeIndexRef.current + 1);
    }
  }, [scrollToFrame]);

  const handlePrev = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    if (track.scrollLeft <= 8) {
      const children = Array.from(track.children) as HTMLElement[];
      const maxScrollLeft = track.scrollWidth - track.clientWidth;
      let lastVisibleIdx = HONORS_AND_CERTS.length - 1;
      for (let i = 0; i < children.length; i++) {
        if (children[i].offsetLeft >= maxScrollLeft - 4) {
          lastVisibleIdx = i;
          break;
        }
      }
      scrollToFrame(lastVisibleIdx);
    } else {
      scrollToFrame(activeIndexRef.current - 1);
    }
  }, [scrollToFrame]);

  useEffect(() => {
    syncCarouselBounds();
    window.addEventListener('resize', syncCarouselBounds);
    return () => window.removeEventListener('resize', syncCarouselBounds);
  }, [syncCarouselBounds]);

  // Auto-play bergerak otomatis, berhenti sementara saat hover atau modal terbuka
  useEffect(() => {
    if (isHoverPaused || previewItem !== null) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      handleNext();
    }, AUTO_PLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isHoverPaused, previewItem, handleNext]);

  useEffect(() => {
    if (!previewItem) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewItem(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [previewItem]);

  return (
    <section
      id="penghargaan"
      aria-labelledby="honors-heading"
      className="border-b-4 border-[var(--nb-border)] bg-white/75 py-14 sm:py-16 dark:bg-[#221c1c]/80"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          id="honors-heading"
          title="Penghargaan & Sertifikasi"
          compact
        />

        {/* Navigasi Carousel */}
        <div className="mb-4 flex items-center justify-end gap-2">
          <span className="font-display text-xs font-extrabold text-[var(--nb-ink)]">
            {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(HONORS_AND_CERTS.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Sertifikat sebelumnya"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl brutalist-border brutalist-shadow brutalist-hover brutalist-active bg-[var(--nb-surface-lowest)] text-[var(--nb-ink)] cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              chevron_left
            </span>
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Sertifikat berikutnya"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl brutalist-border brutalist-shadow brutalist-hover brutalist-active bg-[var(--nb-surface-lowest)] text-[var(--nb-ink)] cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              chevron_right
            </span>
          </button>
        </div>

        {/* Track Carousel Galeri Sertifikat */}
        <div
          ref={trackRef}
          onScroll={syncCarouselBounds}
          onMouseEnter={() => setIsHoverPaused(true)}
          onMouseLeave={() => setIsHoverPaused(false)}
          role="region"
          aria-roledescription="carousel"
          aria-label="Galeri sertifikat penghargaan dan sertifikasi"
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
        >
          {HONORS_AND_CERTS.map((item, idx) => (
            <article
              key={item.id}
              className="flex w-full shrink-0 snap-start flex-col overflow-hidden rounded-2xl brutalist-border brutalist-shadow bg-[var(--nb-surface)] md:w-[calc(50%-10px)]"
            >
              {item.certificateImage && (
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b-2 border-[var(--nb-border)] bg-white">
                  <button
                    type="button"
                    onClick={() => setPreviewItem(item)}
                    aria-label={`Perbesar sertifikat ${item.title}`}
                    className="group block h-full w-full p-2 text-left focus:outline-none cursor-pointer"
                  >
                    <img
                      src={item.certificateImage}
                      alt={`Sertifikat ${item.title}`}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>
                  <span className="pointer-events-none absolute top-2.5 left-2.5 rounded-full brutalist-border-sm bg-[var(--nb-surface-lowest)] px-2.5 py-0.5 font-display text-[10px] font-extrabold text-[var(--nb-ink)]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPreviewItem(item)}
                    aria-label={`Lihat penuh ${item.title}`}
                    className="absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center rounded-lg brutalist-border-sm brutalist-shadow-sm brutalist-hover brutalist-active bg-[var(--nb-surface-lowest)] text-[var(--nb-ink)] cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      zoom_in
                    </span>
                  </button>
                </div>
              )}

              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant={item.category === 'Penghargaan' ? 'accent' : 'default'}>
                      {item.category}
                    </Badge>
                    <time className="text-xs font-bold uppercase text-[var(--nb-muted)]">
                      {item.date}
                    </time>
                  </div>

                  <h3 className="font-display text-sm font-extrabold text-[var(--nb-ink)] sm:text-base">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed font-medium text-[var(--nb-muted)]">
                    {item.issuer}
                  </p>
                </div>

                {item.credentialId && (
                  <p className="mt-3 truncate border-t-2 border-[var(--nb-border)] pt-2.5 text-[11px] font-bold text-[var(--nb-ink)]">
                    ID: {item.credentialId}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Indikator Slide / Lompat Langsung ke Frame */}
        <div
          className="mt-5 flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Pilih frame galeri sertifikat"
        >
          {HONORS_AND_CERTS.map((item, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`Tampilkan frame ${idx + 1}: ${item.title}`}
                onClick={() => scrollToFrame(idx)}
                className={`h-3 rounded-full border-2 border-[var(--nb-border)] transition-all cursor-pointer ${
                  isCurrent
                    ? 'w-8 bg-[var(--nb-primary)]'
                    : 'w-3 bg-[var(--nb-surface)] hover:bg-[#afebe7]'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Pratinjau Penuh Gambar Sertifikat */}
      {previewItem?.certificateImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau sertifikat ${previewItem.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            aria-hidden="true"
            onClick={() => setPreviewItem(null)}
            className="fixed inset-0 bg-[#1e1b1b]/75 backdrop-blur-xs"
          />
          <div className="relative z-10 max-w-3xl overflow-hidden rounded-2xl brutalist-border brutalist-shadow-lg bg-[var(--nb-bg)] p-4">
            <div className="mb-3 flex items-center justify-between gap-4 border-b-2 border-[var(--nb-border)] pb-3">
              <h4 className="font-display text-sm font-extrabold text-[var(--nb-ink)]">
                {previewItem.title}
              </h4>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="Tutup pratinjau sertifikat"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl brutalist-border brutalist-shadow brutalist-hover brutalist-active bg-[var(--nb-surface-lowest)] text-[var(--nb-ink)] cursor-pointer"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <img
              src={previewItem.certificateImage}
              alt={`Sertifikat ${previewItem.title}`}
              className="max-h-[78vh] w-full rounded-xl brutalist-border-sm bg-white object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
