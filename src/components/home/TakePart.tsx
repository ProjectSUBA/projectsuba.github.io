import Link from 'next/link';
import { ButtonLink } from '@/components/ui/ButtonLink';

const link = 'font-semibold underline decoration-forest/50 underline-offset-4 hover:decoration-forest';

export function TakePart() {
  return (
    <section className="bg-mikado text-forest" aria-labelledby="take-part-heading">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-3xl">
          <h2 id="take-part-heading" className="font-display font-extrabold text-forest" style={{ fontSize: 'clamp(1.75rem, 3.4vw, 2.4rem)' }}>
            Get involved
          </h2>
          <p className="mt-4 text-xl">
            You can <Link href="/get-involved#volunteer" className={link}>volunteer</Link> at a clean-up or a plantation, <Link href="/get-involved#collaborate" className={link}>collaborate</Link> on research, or <Link href="/get-involved#partner" className={link}>partner</Link> with us as an organisation. Whichever fits, send us an email and we will reply.
          </p>
          <div className="mt-7">
            <ButtonLink href="/get-involved">See how to take part</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
