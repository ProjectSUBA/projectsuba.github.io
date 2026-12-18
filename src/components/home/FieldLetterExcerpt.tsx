import Link from 'next/link';
import { Section } from '@/components/ui/Section';
import { publications } from '@/lib/data';

/**
 * The opening of SUBA's first Field Letter, in the team's own words. It is the one
 * place on the homepage where the writing comes straight from the people doing the work.
 */
export function FieldLetterExcerpt() {
  const letter = publications.find((p) => p.slug === 'suba-field-letter-vol-1');
  const opening = letter?.body?.[0]?.paragraphs[0];
  if (!letter || !opening) return null;

  return (
    <Section tone="deep" labelledBy="letter-heading">
      <div className="max-w-3xl">
        <h2 id="letter-heading" className="font-display font-bold" style={{ fontSize: 'clamp(1.75rem, 3.4vw, 2.4rem)' }}>
          From our first Field Letter
        </h2>
        <p className="mt-5 text-pretty text-[1.3rem] leading-relaxed">{opening}</p>
        <p className="mt-5">
          <Link href={`/publications/${letter.slug}`} className="font-medium underline decoration-ink/40 underline-offset-4 hover:decoration-ink">
            Read the whole letter
          </Link>
        </p>
      </div>
    </Section>
  );
}
