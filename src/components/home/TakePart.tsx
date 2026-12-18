import Link from 'next/link';
import { Section } from '@/components/ui/Section';
import { ButtonLink } from '@/components/ui/ButtonLink';

const link = 'font-medium text-white underline decoration-white/50 underline-offset-4 hover:decoration-white';

export function TakePart() {
  return (
    <Section tone="green" labelledBy="take-part-heading">
      <div className="max-w-3xl">
        <h2 id="take-part-heading" className="font-display font-bold text-white" style={{ fontSize: 'clamp(1.75rem, 3.4vw, 2.4rem)' }}>
          Get involved
        </h2>
        <p className="mt-4 text-xl text-white/90">
          You can <Link href="/get-involved#volunteer" className={link}>volunteer</Link> at a clean-up or a plantation, <Link href="/get-involved#collaborate" className={link}>collaborate</Link> on research, or <Link href="/get-involved#partner" className={link}>partner</Link> with us as an organisation. Whichever fits, send us an email and we will reply.
        </p>
        <div className="mt-7">
          <ButtonLink href="/get-involved" variant="gold">See how to take part</ButtonLink>
        </div>
      </div>
    </Section>
  );
}
