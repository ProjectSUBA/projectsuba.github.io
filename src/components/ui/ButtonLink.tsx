import Link from 'next/link';
import type { ReactNode } from 'react';

type Variant = 'primary' | 'gold' | 'outline' | 'ghost';

const variants: Record<Variant, string> = {
  // Solid dark green, for white backgrounds.
  primary: 'border border-forest bg-forest text-white hover:bg-ink hover:border-ink',
  // Yellow with dark text, for dark green backgrounds.
  gold: 'border border-mikado bg-mikado text-forest hover:bg-white hover:border-white',
  // Plain outline, for white backgrounds.
  outline: 'border border-ink text-ink hover:bg-ink hover:text-white',
  // Plain white outline, for dark green backgrounds.
  ghost: 'border border-white text-white hover:bg-white hover:text-forest',
};

/** A link styled as a button. Internal pages use next/link; files, mailto and http links use a plain anchor. */
export function ButtonLink({
  href,
  variant = 'primary',
  children,
  className = '',
}: {
  href: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
}) {
  const classes = `inline-flex items-center justify-center px-5 py-2.5 text-[0.95rem] font-semibold transition-colors ${variants[variant]} ${className}`;
  const external = /^(https?:|mailto:|tel:)|\.pdf$/.test(href);

  if (external) {
    const isWeb = href.startsWith('http');
    return (
      <a href={href} className={classes} {...(isWeb ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
