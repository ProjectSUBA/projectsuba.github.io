import { ButtonLink } from '@/components/ui/ButtonLink';
import { FieldPhoto } from '@/components/ui/FieldPhoto';
import { photos } from '@/lib/photos';

export function Hero() {
  const hasPhoto = Boolean(photos['hero']);
  return (
    <section className="on-dark bg-dark-green text-white" aria-label="Introduction">
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-32 sm:px-6 lg:px-8 lg:pb-24 lg:pt-44">
        <div className={hasPhoto ? 'grid items-end gap-10 lg:grid-cols-12' : ''}>
          <div className={hasPhoto ? 'lg:col-span-7' : 'max-w-4xl'}>
            <h1
              className="font-display font-extrabold leading-[1.04] tracking-[-0.02em] text-white"
              style={{ fontSize: 'clamp(2.7rem, 8vw, 6rem)' }}
            >
              The hills deserve better than apathy.
            </h1>
            <p className="mt-7 max-w-xl text-pretty text-xl text-white/90">
              SUBA is a youth-led collective in Shillong. We run clean-ups and plantations, and we research the problems behind them: waste, transport and schools. Our work so far is in Ward 16, Mawkhar and a handful of schools in the city.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/our-work" variant="gold">See our work</ButtonLink>
              <ButtonLink href="/get-involved" variant="ghost">Get involved</ButtonLink>
            </div>
          </div>
          {hasPhoto && (
            <div className="lg:col-span-5">
              <FieldPhoto id="hero" caption="SUBA volunteers in Shillong" aspect="4/5" priority />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
