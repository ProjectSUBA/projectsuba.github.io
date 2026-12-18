import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHeader } from '@/components/ui/PageHeader';
import { Section } from '@/components/ui/Section';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { FieldPhoto } from '@/components/ui/FieldPhoto';
import { photos } from '@/lib/photos';
import { team } from '@/lib/data';
import { CONTACT_EMAIL, LEGAL_STATUS, LOCATION } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About SUBA',
  description:
    'SUBA is a youth-led collective in Shillong, Meghalaya, working on environmental action, research and civic engagement.',
};

const link = 'font-medium underline decoration-ink/40 underline-offset-4 hover:decoration-ink';

const facts = [
  { label: 'Founded', value: '2023' },
  { label: 'Based in', value: LOCATION },
  { label: 'Type', value: 'Youth-led collective' },
  { label: 'Wings', value: 'Comma and Symboh' },
  ...(LEGAL_STATUS ? [{ label: 'Status', value: LEGAL_STATUS }] : []),
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About SUBA">
        A youth-led collective in Shillong working on environmental action, research and civic engagement.
      </PageHeader>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="max-w-2xl space-y-5 lg:col-span-8">
            <h2 className="font-display text-3xl font-bold">What the name means</h2>
            <p>
              SUBA reads in English as Sustainable Urban and Bioregional Action. But <em>suba</em> is also a Khasi word, and that is what made the name feel right.
            </p>
            <p>
              In everyday Khasi, suba speaks of what is clean, pure and good. It sits beside <em>khuid</em>, clean, the way people say <em>khuid and suba</em> together. To call someone suba is to say they are good.
            </p>
            <p>
              The team weighed other names first, among them <em>Khuid</em>, the Khasi word for clean. SUBA held both the work and the value in a single word, so it stayed. In English it names the work. In Khasi it names the value underneath.
            </p>

            <h2 className="pt-6 font-display text-3xl font-bold">How we started</h2>
            <p>
              SUBA began as a conversation among a small group of people in Shillong who thought the hills deserved better than apathy. The first clean-up drives had four people. Within a year they had grown to about forty. At the first plantation, many of the saplings went in the ground with people who had never planted a tree before.
            </p>
            <p>
              The work came first and the description came afterwards. Like the living root bridges of the Khasi Hills, SUBA was made together, and it is still growing.
            </p>

            <h2 className="pt-6 font-display text-3xl font-bold">Where we work</h2>
            <p>
              Most of our work so far is in Shillong: the Ward 16 clean-ups, the Mawkhar plantation, a handful of schools and a mobility survey across twelve wards. We write about the wider Khasi Hills, but we would rather show you what we have done than describe what we hope to do. Each project has its own page under <Link href="/our-work" className={link}>our work</Link>.
            </p>

            <h2 className="pt-6 font-display text-3xl font-bold">What we try to hold to</h2>
            <p>
              We try to stay rooted in the land, language and people of Meghalaya. We think things through instead of rushing them or borrowing them from somewhere else. We act on problems without giving in to doom, we credit the people we work with and decide together, and we would rather do the work than write mission statements about it.
            </p>
          </div>

          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 className="font-display text-xl font-bold">Facts</h2>
              <dl className="mt-3 divide-y divide-ink/15 border-y border-ink/15">
                {facts.map((item) => (
                  <div key={item.label} className="py-3">
                    <dt className="meta">{item.label}</dt>
                    <dd className="font-medium">{item.value}</dd>
                  </div>
                ))}
                <div className="py-3">
                  <dt className="meta">Contact</dt>
                  <dd className="break-all font-medium">
                    <a href={`mailto:${CONTACT_EMAIL}`} className="underline decoration-ink/40 underline-offset-4 hover:decoration-ink">{CONTACT_EMAIL}</a>
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </Section>

      {team.length > 0 && (
        <Section tone="deep" labelledBy="team-heading">
          <h2 id="team-heading" className="mb-8 font-display text-3xl font-bold">The people behind SUBA</h2>
          {photos['team'] && <FieldPhoto id="team" caption="The SUBA team" aspect="16/9" className="mb-10" />}
          <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <li key={member.name}>
                {member.photo && (
                  <div className="relative mb-4 aspect-[4/5] overflow-hidden bg-white">
                    <Image src={member.photo} alt={member.name} fill sizes="(min-width: 1024px) 33vw, 100vw" style={{ objectFit: 'cover' }} />
                  </div>
                )}
                <h3 className="font-display text-xl font-bold">{member.name}</h3>
                <p className="meta">{member.role}</p>
                {member.bio && <p className="mt-2 text-suba-muted">{member.bio}</p>}
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section tone="green">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <h2 className="font-display text-3xl font-bold text-white">Want to take part?</h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/get-involved" variant="gold">Get involved</ButtonLink>
            <ButtonLink href="/our-work" variant="ghost">See our work</ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
