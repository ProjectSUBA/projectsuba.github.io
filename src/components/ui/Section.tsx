import type { ReactNode } from 'react';

type SectionTone = 'white' | 'deep' | 'green';

const toneBg: Record<SectionTone, string> = {
  white: 'bg-white',
  deep: 'bg-paper-deep',
  green: 'bg-dark-green text-white on-dark',
};

/** A full-width section with the standard vertical spacing and content width. */
export function Section({
  tone = 'white',
  id,
  className = '',
  children,
  labelledBy,
}: {
  tone?: SectionTone;
  id?: string;
  className?: string;
  children: ReactNode;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${toneBg[tone]} ${className}`}>
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">{children}</div>
    </section>
  );
}

/** A section heading, with an optional paragraph under it and an optional link on the right. */
export function SectionHead({
  title,
  id,
  aside,
  dark = false,
  children,
}: {
  title: ReactNode;
  id?: string;
  aside?: ReactNode;
  dark?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className="mb-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2
          id={id}
          className={`max-w-3xl font-display font-bold ${dark ? 'text-white' : 'text-ink'}`}
          style={{ fontSize: 'clamp(1.75rem, 3.4vw, 2.4rem)' }}
        >
          {title}
        </h2>
        {aside && <div className="text-[0.95rem]">{aside}</div>}
      </div>
      {children && <p className={`mt-3 max-w-2xl text-pretty ${dark ? 'text-white/85' : 'text-suba-muted'}`}>{children}</p>}
    </div>
  );
}
