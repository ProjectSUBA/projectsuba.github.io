import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHeader } from '@/components/ui/PageHeader';
import { Section } from '@/components/ui/Section';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { FieldPhoto } from '@/components/ui/FieldPhoto';
import { fieldEntries, newsItems, projects, publications } from '@/lib/data';
import { formatDate, hasFullText } from '@/lib/ui';

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }));
}

// In a static export, any slug not listed above is a 404.
export const dynamicParams = false;

// Next 16 passes `params` as a Promise, so it must be awaited.
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.id === slug);
  if (!project) return { title: 'Not found' };
  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.id === slug);
  if (!project) notFound();

  const entries = fieldEntries.filter((e) => e.project === project.id).sort((a, b) => a.date.localeCompare(b.date));
  const updates = newsItems.filter((n) => n.project === project.id).sort((a, b) => b.date.localeCompare(a.date));
  const related = (project.publicationSlugs ?? [])
    .map((s) => publications.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <PageHeader title={project.title} variant={project.tone} meta={`${project.place}. Since ${project.since}. Part of ${project.wing}.`}>
        {project.summary}
      </PageHeader>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <div className="max-w-2xl space-y-5">
              {project.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <FieldPhoto id={`project-${project.id}`} caption={project.place} aspect="21/9" className="mt-10" />

            {entries.length > 0 && (
              <div className="mt-14">
                <h2 className="font-display text-3xl font-bold">Field log</h2>
                <p className="mt-2 text-suba-muted">Dated records from the site, oldest first.</p>
                <div className="mt-8 space-y-12">
                  {entries.map((entry) => (
                    <article key={entry.id} aria-labelledby={`entry-${entry.id}`} className="border-t border-ink/15 pt-6">
                      <p className="meta">
                        <time dateTime={entry.date}>{formatDate(entry.date)}</time>, {entry.location}
                      </p>
                      <h3 id={`entry-${entry.id}`} className="mt-1 font-display text-2xl font-bold">{entry.title}</h3>
                      <p className="mt-2 max-w-2xl text-suba-muted">{entry.summary}</p>
                      <p className="mt-3 font-medium">{entry.stats.map((s) => `${s.value} ${s.label.toLowerCase()}`).join(', ')}</p>

                      <dl className="mt-4 max-w-2xl space-y-2">
                        <div>
                          <dt className="inline font-semibold">Before: </dt>
                          <dd className="inline">{entry.before}</dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold">During: </dt>
                          <dd className="inline">{entry.during}</dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold">After: </dt>
                          <dd className="inline">{entry.after}</dd>
                        </div>
                      </dl>

                      {entry.reflection && <p className="mt-4 max-w-2xl text-suba-muted">{entry.reflection}</p>}
                      {entry.credits && <p className="meta mt-3">{entry.credits.join(', ')}</p>}
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 className="font-display text-xl font-bold">What we counted</h2>
              <dl className="mt-3 divide-y divide-ink/15 border-y border-ink/15">
                {project.facts.map((fact) => (
                  <div key={fact.label} className="py-3">
                    <dt className="meta">{fact.label}</dt>
                    <dd className="font-display text-2xl font-bold">{fact.value}</dd>
                    <dd className="meta">{fact.note}</dd>
                  </div>
                ))}
              </dl>

              {related.length > 0 && (
                <div className="mt-8">
                  <h2 className="font-display text-xl font-bold">Read more</h2>
                  <ul className="mt-3 divide-y divide-ink/15 border-y border-ink/15">
                    {related.map((pub) => (
                      <li key={pub.id} className="py-3 font-medium">
                        {hasFullText(pub) ? <Link href={`/publications/${pub.slug}`} className="hover:underline">{pub.title}</Link> : pub.title}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {updates.length > 0 && (
                <div className="mt-8">
                  <h2 className="font-display text-xl font-bold">Updates</h2>
                  <ul className="mt-3 divide-y divide-ink/15 border-y border-ink/15">
                    {updates.map((u) => (
                      <li key={u.id} className="py-3">
                        <span className="meta block">{formatDate(u.date, 'short')}</span>
                        {u.title}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>
      </Section>

      <Section tone="deep">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <h2 className="font-display text-2xl font-bold">Want to help with this?</h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={project.wing === 'Comma' ? '/get-involved#volunteer' : '/get-involved#collaborate'}>
              {project.wing === 'Comma' ? 'Volunteer' : 'Collaborate'}
            </ButtonLink>
            <ButtonLink href="/our-work" variant="outline">All projects</ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
