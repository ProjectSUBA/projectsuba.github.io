import type { ReactNode } from 'react';

type Variant = 'plain' | 'green' | 'blue' | 'yellow' | 'orange';

const styles: Record<Variant, { wrap: string; title: string; body: string; meta: string }> = {
  plain: { wrap: 'border-b border-ink/15 bg-white', title: 'text-ink', body: 'text-suba-muted', meta: 'text-suba-muted' },
  green: { wrap: 'bg-dark-green on-dark', title: 'text-white', body: 'text-white/90', meta: 'text-white/90' },
  blue: { wrap: 'bg-blue-fill on-dark', title: 'text-white', body: 'text-white/95', meta: 'text-white/95' },
  yellow: { wrap: 'bg-mikado', title: 'text-forest', body: 'text-forest', meta: 'text-forest' },
  orange: { wrap: 'bg-sunshade', title: 'text-forest', body: 'text-forest', meta: 'text-forest' },
};

/**
 * The top of an interior page: a title, an optional short introduction, optional
 * small print under the title. The colour is one of the logo's colours, or plain white.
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
  variant?: Variant;
  actions?: ReactNode;
  /** A line of small print under the title. */
  meta?: ReactNode;
  /** A smaller title, for long headings such as publication titles. */
  compact?: boolean;
}) {
  const s = styles[variant];
  return (
    <header className={`relative overflow-hidden pt-28 pb-12 lg:pt-36 lg:pb-14 ${s.wrap}`}>
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h1
          className={`max-w-3xl font-display font-extrabold leading-[1.05] tracking-[-0.015em] ${s.title}`}
          style={{ fontSize: compact ? 'clamp(1.8rem, 4vw, 3rem)' : 'clamp(2.4rem, 6vw, 4.2rem)' }}
        >
          {title}
        </h1>
        {meta && <p className={`mt-4 text-[0.95rem] ${s.meta}`}>{meta}</p>}
        {children && <p className={`mt-5 max-w-2xl text-pretty text-lg ${s.body}`}>{children}</p>}
        {actions && <div className="mt-7 flex flex-col gap-3 sm:flex-row">{actions}</div>}
      </div>
    </header>
  );
}
