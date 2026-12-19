import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/ui/PageHeader';
import { Section } from '@/components/ui/Section';
import { NewsletterForm } from '@/components/forms/NewsletterForm';
import { newsItems, projects, publications } from '@/lib/data';
import { formatDate, todayISO } from '@/lib/ui';

export const metadata: Metadata = {
  title: 'Updates',
  description: 'A dated record of what SUBA has done, newest first: field updates, events and announcements from Shillong.',
};

export default function UpdatesPage() {
  // Split by date, not by label. The site rebuilds every day (see the deploy
  // workflow), so an event moves out of "coming up" the day after it happens.
  const today = todayISO();
  const upcoming = newsItems.filter((n) => n.type === 'Event' && n.date >= today).sort((a, b) => a.date.localeCompare(b.date));
  const log = newsItems.filter((n) => !(n.type === 'Event' && n.date >= today)).sort((a, b) => b.date.localeCompare(a.date));

  const years = Array.from(new Set(log.map((n) => n.date.slice(0, 4)))).sort((a, b) => b.localeCompare(a));
  const projectTitle = (id?: string) => projects.find((p) => p.id === id)?.title;
  const isSummary = (slug: string) => publications.find((p) => p.slug === slug)?.kind === 'summary';

  return (
    <>
      <PageHeader title="Updates">A dated record of what SUBA has done, newest first.</PageHeader>

      <Section labelledBy="upcoming-heading">
        <h2 id="upcoming-heading" className="mb-6 font-display text-3xl font-bold">Coming up</h2>
        {upcoming.length === 0 ? (
          <div className="grid gap-6 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xl font-medium">No events are scheduled right now.</p>
              <p className="mt-2 text-suba-muted">New dates go out in the Field Letter first, so join the list if you want to hear about the next drive or plantation.</p>
            </div>
            <NewsletterForm tone="light" />
          </div>
        ) : (
          <ul className="divide-y divide-ink/15 border-y border-ink/15">
            {upcoming.map((item) => (
              <li key={item.id} id={item.id} className="grid scroll-mt-28 gap-1 py-5 md:grid-cols-12 md:gap-8">
                <p className="meta md:col-span-3">
                  <time dateTime={item.date}>{formatDate(item.date)}</time>
                  {item.location && (
                    <>
                      <br />
                      {item.location}
                    </>
                  )}
                </p>
                <div className="md:col-span-9">
                  <h3 className="font-display text-xl font-bold">{item.title}</h3>
                  <p className="mt-1 text-suba-muted">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section tone="deep">
        <h2 className="sr-only">Past updates</h2>
        {years.map((year) => (
          <div key={year} className="mb-12 last:mb-0">
            <h3 className="mb-3 font-display text-3xl font-bold">{year}</h3>
            <ul className="divide-y divide-ink/15 border-y border-ink/15">
              {log
                .filter((n) => n.date.startsWith(year))
                .map((item) => (
                  <li key={item.id} id={item.id} className="grid scroll-mt-28 gap-1 py-6 md:grid-cols-12 md:gap-8">
                    <p className="meta md:col-span-3">
                      <time dateTime={item.date}>{formatDate(item.date)}</time>
                      <br />
                      {item.type}
                      {item.location ? `, ${item.location}` : ''}
                    </p>
                    <div className="md:col-span-9">
                      <h4 className="font-display text-xl font-bold leading-snug">{item.title}</h4>
                      <p className="mt-1 max-w-2xl text-suba-muted">{item.description}</p>
                      {item.publication && (
                        <p className="mt-2">
                          <Link href={`/publications/${item.publication}`} className="font-medium underline decoration-ink/40 underline-offset-4 hover:decoration-ink">
                            {isSummary(item.publication) ? 'Read the summary' : 'Read the publication'}
                          </Link>
                        </p>
                      )}
                      {item.project && (
                        <p className="mt-2">
                          <Link href={`/our-work/${item.project}`} className="font-medium underline decoration-ink/40 underline-offset-4 hover:decoration-ink">
                            More on the {projectTitle(item.project)?.toLowerCase()}
                          </Link>
                        </p>
                      )}
                    </div>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </Section>
    </>
  );
}
