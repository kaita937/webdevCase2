import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'accent';
  mono?: boolean;
}

export function Badge({ children, variant = 'default', mono = false }: BadgeProps) {
  const styles =
    variant === 'accent'
      ? 'bg-[#afebe7] text-[#1e1b1b]'
      : 'bg-[var(--nb-surface)] text-[var(--nb-ink)]';

  return (
    <span
      className={`inline-flex items-center rounded-full brutalist-border-sm px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
        mono ? 'font-mono' : ''
      } ${styles}`}
    >
      {children}
    </span>
  );
}
