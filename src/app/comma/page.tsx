import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/ui/PageHeader';
import { Section, SectionHead } from '@/components/ui/Section';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { commaProgrammes, projects, publications } from '@/lib/data';
import { formatDate, hasFullText } from '@/lib/ui';

export const metadata: Metadata = {
  title: 'Comma: circular economy',
  description:
    'Comma is SUBA’s circular economy initiative: clean-up drives, plantations and plastic recovery in Shillong, Meghalaya.',
};

const commaPublications = publications.filter((p) => p.wing === 'Comma');
const commaProjects = projects.filter((p) => p.wing === 'Comma');

export default function CommaPage() {
  return (
    <>
      <PageHeader variant="green" title="Comma">
        Comma is SUBA’s circular economy initiative: clean-ups, plantations and plastic recovery in Shillong, with every drive counted and written up afterwards.
      </PageHeader>

      <Section>
        <div className="max-w-2xl space-y-5">
          <h2 className="font-display text-3xl font-bold">What we have done so far</h2>
          <ul className="list-disc space-y-2 pl-5">
            {commaProjects.map((project) => (
              <li key={project.id}>
                <Link href={`/our-work/${project.id}`} className="font-medium underline decoration-ink/40 underline-offset-4 hover:decoration-ink">{project.title}</Link>: {project.result}
              </li>
            ))}
          </ul>

          <h2 className="pt-6 font-display text-3xl font-bold">How we work</h2>
          <p>
            We track what enters the waste stream, then collect and sort it. Material goes to reuse, upcycling or recycling instead of landfill, and whatever value comes out is meant to go back to the community as products, skills and cleaner spaces. Every drive is written up with its numbers afterwards, so anyone can check the result.
          </p>
        </div>
      </Section>

      <Section id="programmes" tone="deep" labelledBy="programmes-heading">
        <SectionHead title="What Comma runs" id="programmes-heading" />
        <ul className="divide-y divide-ink/15 border-y border-ink/15">
          {commaProgrammes.map((prog) => (
            <li key={prog.id} className="grid gap-2 py-6 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-4">
                <h3 className="font-display text-2xl font-bold leading-snug">
                  {prog.projectId ? <Link href={`/our-work/${prog.projectId}`} className="hover:underline hover:underline-offset-4">{prog.title}</Link> : prog.title}
                </h3>
                <p className="meta mt-1">
                  {prog.status === 'Active' ? 'Active' : 'Planned'}
                  {prog.since ? `, since ${prog.since}` : ''}
                </p>
              </div>
              <div className="md:col-span-8">
                <p className="font-medium">
                  {prog.metric}, {prog.context}
                </p>
                <p className="mt-1 max-w-2xl text-suba-muted">{prog.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {commaPublications.length > 0 && (
        <Section labelledBy="comma-research-heading">
          <SectionHead title="Comma research" id="comma-research-heading" />
          <ul className="divide-y divide-ink/15 border-y border-ink/15">
            {commaPublications.map((pub) => (
              <li key={pub.id} className="grid gap-1 py-5 md:grid-cols-12 md:gap-8">
                <p className="meta md:col-span-3">
                  <time dateTime={pub.date}>{formatDate(pub.date)}</time>
                </p>
                <div className="md:col-span-9">
                  <h3 className="font-display text-xl font-bold leading-snug">
                    {hasFullText(pub) ? <Link href={`/publications/${pub.slug}`} className="hover:underline">{pub.title}</Link> : pub.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 max-w-2xl text-suba-muted">{pub.summary}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section tone="green">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-3xl font-bold text-white">Join a clean-up drive</h2>
            <p className="mt-2 text-white/90">Bring gloves and water. We provide the rest.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/get-involved#volunteer" variant="gold">Volunteer with Comma</ButtonLink>
            <ButtonLink href="/updates" variant="ghost">Recent updates</ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
