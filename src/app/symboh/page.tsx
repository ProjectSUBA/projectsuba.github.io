import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/ui/PageHeader';
import { Section, SectionHead } from '@/components/ui/Section';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { publications, symbohMethods, symbohResearchAreas } from '@/lib/data';
import { formatDate, hasFullText } from '@/lib/ui';

export const metadata: Metadata = {
  title: 'Symboh: policy and research',
  description:
    'Symboh is SUBA’s policy and research lab, producing evidence-based analysis on urban development, governance, environment and education in Meghalaya.',
};

const symbohPublications = publications.filter((p) => p.wing === 'Symboh').sort((a, b) => b.date.localeCompare(a.date));

export default function SymbohPage() {
  return (
    <>
      <PageHeader
        title="Symboh"
        variant="blue"
        actions={
          <>
            <ButtonLink href="/publications?wing=Symboh" variant="gold">Read our research</ButtonLink>
            <ButtonLink href="/get-involved#collaborate" variant="ghost">Collaborate with us</ButtonLink>
          </>
        }
      >
        Symboh is SUBA’s policy and research lab. We produce evidence-based analysis on urban development, governance, environment and education in Meghalaya.
      </PageHeader>

      <Section>
        <div className="max-w-2xl space-y-5">
          <h2 className="font-display text-3xl font-bold">What Symboh does</h2>
          <p>
            Symboh works like a policy lab while staying close to SUBA’s community work. Our research comes from fieldwork, conversations with residents and direct observation, not from a desk.
          </p>
          <p>
            We write policy briefs meant for a government desk, and research papers meant to stand up to academic scrutiny. Then we write plainer versions that communities can use.
          </p>
          <p>
            At the moment we work on {symbohResearchAreas.map((a) => a.title.toLowerCase()).slice(0, -1).join(', ')} and {symbohResearchAreas[symbohResearchAreas.length - 1].title.toLowerCase()}.
          </p>

          <h2 className="pt-6 font-display text-3xl font-bold">How we work</h2>
          <ul className="list-disc space-y-2 pl-5">
            {symbohMethods.map((method) => (
              <li key={method}>{method}</li>
            ))}
          </ul>
          <p className="text-suba-muted">
            Some of our earlier publications are still online as summaries, and we are bringing them up to this standard.
          </p>
        </div>
      </Section>

      <Section tone="deep" labelledBy="symboh-pubs-heading">
        <SectionHead
          title="Symboh publications"
          id="symboh-pubs-heading"
          aside={<Link href="/publications?wing=Symboh" className="underline underline-offset-4 hover:text-green-ink">All Symboh publications</Link>}
        />
        <ul className="divide-y divide-ink/15 border-y border-ink/15">
          {symbohPublications.map((pub) => (
            <li key={pub.id} className="grid gap-1 py-5 md:grid-cols-12 md:gap-8">
              <p className="meta md:col-span-3">
                <time dateTime={pub.date}>{formatDate(pub.date)}</time>
                <br />
                {pub.category}
              </p>
              <div className="md:col-span-9">
                <h3 className="font-display text-xl font-bold leading-snug">
                  {hasFullText(pub) ? <Link href={`/publications/${pub.slug}`} className="hover:underline">{pub.title}</Link> : pub.title}
                </h3>
                <p className="mt-1 line-clamp-2 max-w-2xl text-suba-muted">{pub.summary}</p>
                {!hasFullText(pub) && <p className="meta mt-1">Full text coming soon.</p>}
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="green">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-3xl font-bold text-white">Work with Symboh</h2>
            <p className="mt-2 max-w-md text-white/90">If you are a researcher, educator, policy practitioner or data analyst, write to us.</p>
          </div>
          <ButtonLink href="/get-involved#collaborate" variant="gold">Start a conversation</ButtonLink>
        </div>
      </Section>
    </>
  );
}
