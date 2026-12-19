interface SectionHeadingProps {
  id: string;
  title: string;
  description?: string;
  compact?: boolean;
}

export function SectionHeading({ id, title, description, compact = false }: SectionHeadingProps) {
  return (
    <div
      className={`border-b-4 border-[var(--nb-border)] ${
        compact ? 'mb-5 pb-3' : 'mb-8 pb-4'
      }`}
    >
      <h2
        id={id}
        className="font-display text-2xl font-extrabold tracking-tight text-[var(--nb-ink)] sm:text-3xl"
      >
        {title}
      </h2>
      {description && (
        <p
          className={`max-w-2xl text-sm leading-relaxed text-[var(--nb-muted)] ${
            compact ? 'mt-1.5' : 'mt-2'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
