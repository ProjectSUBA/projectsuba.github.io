import Link from 'next/link';
import { Section } from '@/components/ui/Section';

const link = 'font-medium underline decoration-ink/40 underline-offset-4 hover:decoration-ink';

export function Intro() {
  return (
    <Section>
      <div className="max-w-3xl">
        <p className="text-pretty text-[clamp(1.4rem,2.7vw,1.85rem)] font-medium leading-snug">
          We plant trees and publish policy briefs. We run clean-up drives and share research with government bodies. We do both because Meghalaya needs both.
        </p>
        <p className="mt-6 text-suba-muted">
          SUBA is a Khasi word as well as an acronym. <em>Suba</em> speaks of what is clean and good, and it sits beside <em>khuid</em>, clean, in the phrase <em>khuid and suba</em>. In English it stands for Sustainable Urban and Bioregional Action.
        </p>
        <p className="mt-4 text-suba-muted">
          The work is split between two wings. <Link href="/comma" className={link}>Comma</Link> does the hands-on work: clean-ups, plantations and plastic recovery. <Link href="/symboh" className={link}>Symboh</Link> does the research: surveys, policy briefs and papers about how Shillong works. You can read more <Link href="/about" className={link}>about SUBA and the name</Link>.
        </p>
      </div>
    </Section>
  );
}
