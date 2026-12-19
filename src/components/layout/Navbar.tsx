import { useEffect, useRef, useState } from 'react';
import { NAV_ITEMS, PROFILE_DATA } from '../../data/portfolioData';
import type { ThemeMode } from '../../hooks/useTheme';

interface NavbarProps {
  activeSection: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Navbar({ activeSection, theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (headerRef.current && target && !headerRef.current.contains(target)) {
        setMobileOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileOpen]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b-4 border-[var(--nb-border)] bg-[var(--nb-bg)]"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        <a
          href="#tentang"
          onClick={() => setMobileOpen(false)}
          className="shrink-0 whitespace-nowrap font-display text-sm font-extrabold tracking-tight text-[var(--nb-ink)] transition-colors hover:text-[var(--nb-primary)] sm:text-base"
        >
          {PROFILE_DATA.name}
        </a>

        <nav aria-label="Navigasi Utama" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold transition-all ${
                  isActive
                    ? 'brutalist-border-sm brutalist-shadow-sm bg-[var(--nb-primary)] text-white'
                    : 'border-2 border-transparent text-[var(--nb-ink)] hover:border-[var(--nb-border)] hover:bg-[var(--nb-surface)]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
            title={theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl brutalist-border brutalist-shadow brutalist-hover brutalist-active bg-[var(--nb-surface-lowest)] text-[var(--nb-ink)] cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              {theme === 'dark' ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          <a
            href={PROFILE_DATA.cvUrl}
            download="CV_Zaki_Yamani_Quthub.pdf"
            className="hidden items-center gap-1.5 rounded-xl brutalist-border brutalist-shadow brutalist-hover brutalist-active bg-[var(--nb-surface-lowest)] px-3 py-1.5 text-xs font-bold text-[var(--nb-ink)] sm:inline-flex"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              download
            </span>
            <span>CV</span>
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl brutalist-border brutalist-shadow brutalist-hover brutalist-active bg-[var(--nb-surface-lowest)] text-[var(--nb-ink)] lg:hidden cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Navigasi Perangkat Seluler"
          className="border-t-4 border-[var(--nb-border)] bg-[var(--nb-surface)] px-4 py-4 lg:hidden"
        >
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-xl px-3.5 py-2 text-xs font-bold ${
                      isActive
                        ? 'brutalist-border-sm brutalist-shadow-sm bg-[var(--nb-primary)] text-white'
                        : 'brutalist-border-sm bg-[var(--nb-surface-lowest)] text-[var(--nb-ink)]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href={PROFILE_DATA.cvUrl}
            download="CV_Zaki_Yamani_Quthub.pdf"
            onClick={() => setMobileOpen(false)}
            className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl brutalist-border brutalist-shadow brutalist-hover brutalist-active bg-[var(--nb-primary)] py-2.5 text-xs font-bold text-white sm:hidden"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              download
            </span>
            <span>Unduh CV (PDF)</span>
          </a>
        </nav>
      )}
    </header>
  );
}
