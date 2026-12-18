import type { ReactNode } from 'react';

/**
 * The top of an interior page: a title, an optional short introduction, and
 * optional small print (such as a place and a start date) under the title.
 *   plain  white, with a thin line underneath
 *   green  a solid dark green block, for the pages that need more weight
 */
export function PageHeader({
  title,
  children,
  variant = 'plain',
  actions,
  meta,
  compact = false,
}: {
  title: ReactNode;
  children?: ReactNode;
  variant?: 'plain' | 'green';
  actions?: ReactNode;
  /** A line of small print under the title. */
  meta?: ReactNode;
  /** A smaller title, for long headings such as publication titles. */
  compact?: boolean;
}) {
  const green = variant === 'green';
  return (
    <header className={`pt-28 pb-12 lg:pt-36 lg:pb-14 ${green ? 'bg-dark-green on-dark' : 'border-b border-ink/15 bg-white'}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h1
          className={`max-w-4xl font-display font-extrabold leading-[1.05] tracking-[-0.015em] ${green ? 'text-white' : 'text-ink'}`}
          style={{ fontSize: compact ? 'clamp(1.8rem, 4vw, 3rem)' : 'clamp(2.4rem, 6vw, 4.2rem)' }}
        >
          {title}
        </h1>
        {meta && <p className={`mt-4 ${green ? 'text-white/85' : 'meta'}`}>{meta}</p>}
        {children && <p className={`mt-5 max-w-2xl text-pretty text-lg ${green ? 'text-white/90' : 'text-suba-muted'}`}>{children}</p>}
        {actions && <div className="mt-7 flex flex-col gap-3 sm:flex-row">{actions}</div>}
      </div>
    </header>
  );
}
