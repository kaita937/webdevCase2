import { useEffect, useRef, useState } from 'react';

const HEADER_OFFSET = 68;
const TRIGGER_LINE = 120;

/**
 * Memantau section yang sedang aktif di viewport berdasarkan posisi scroll
 * dan target hash klik navigasi, sehingga section berdampingan (#proyek/#keahlian)
 * maupun section pendek di dasar halaman (#kontak) selalu terdeteksi akurat.
 */
export function useActiveSection(sectionIds: readonly string[]) {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? '');
  const preferredIdRef = useRef<string | null>(null);
  const navLockUntilRef = useRef<number>(0);

  useEffect(() => {
    if (sectionIds.length === 0) return;

    const updateActiveFromScroll = () => {
      const now = performance.now();
      const lockedTarget = preferredIdRef.current;

      // Kunci sementara saat animasi smooth-scroll menuju link yang baru diklik
      if (lockedTarget && now < navLockUntilRef.current) {
        setActiveId(lockedTarget);
        return;
      }

      const elements = sectionIds
        .map((id) => ({ id, el: document.getElementById(id) }))
        .filter((item): item is { id: string; el: HTMLElement } => item.el !== null);

      if (elements.length === 0) return;

      // Jika sudah mencapai bagian paling bawah halaman, aktifkan section terakhir (#kontak)
      const docHeight = document.documentElement.scrollHeight;
      const isAtBottom = window.scrollY + window.innerHeight >= docHeight - 24;
      if (isAtBottom && elements.length > 0) {
        const lastId = elements[elements.length - 1].id;
        // Jika pengguna baru mengklik section lain selain yang terakhir dan section tsb masih terlihat di atas, jangan timpa dulu
        if (!lockedTarget || lockedTarget === lastId) {
          preferredIdRef.current = null;
          setActiveId(lastId);
          return;
        }
      }

      const matching = elements.filter(({ el }) => {
        const rect = el.getBoundingClientRect();
        return rect.top <= TRIGGER_LINE && rect.bottom > HEADER_OFFSET + 12;
      });

      if (matching.length === 0) {
        if (window.scrollY <= 16) {
          preferredIdRef.current = null;
          setActiveId(elements[0].id);
        }
        return;
      }

      // Jika ada dua section sejajar di split-screen (#proyek & #keahlian), pertahankan pilihan klik user
      if (
        lockedTarget &&
        matching.some((item) => item.id === lockedTarget)
      ) {
        setActiveId(lockedTarget);
        return;
      }

      preferredIdRef.current = null;
      setActiveId(matching[matching.length - 1].id);
    };

    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateActiveFromScroll();
      });
    };

    const handleHashChange = () => {
      const hashId = window.location.hash.replace('#', '');
      if (hashId && sectionIds.includes(hashId)) {
        preferredIdRef.current = hashId;
        navLockUntilRef.current = performance.now() + 850;
        setActiveId(hashId);
      }
    };

    // Jika user klik tautan navbar dengan hash yang sama (e.g. #keahlian -> #proyek pada posisi scroll sama), tetap tangkap kliknya
    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const hashId = anchor.getAttribute('href')?.slice(1) ?? '';
      if (hashId && sectionIds.includes(hashId)) {
        preferredIdRef.current = hashId;
        navLockUntilRef.current = performance.now() + 850;
        setActiveId(hashId);
      }
    };

    updateActiveFromScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    window.addEventListener('hashchange', handleHashChange);
    document.addEventListener('click', handleAnchorClick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      window.removeEventListener('hashchange', handleHashChange);
      document.removeEventListener('click', handleAnchorClick);
    };
  }, [sectionIds]);

  return activeId;
}
