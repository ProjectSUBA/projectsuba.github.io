import Link from 'next/link';
import { Section, SectionHead } from '@/components/ui/Section';
import { newsItems } from '@/lib/data';
import { formatDate } from '@/lib/ui';

/** The three newest entries from the updates log. */
export function FieldLog() {
  const latest = [...newsItems].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

  return (
    <Section labelledBy="log-heading">
      <SectionHead
        title="Recent updates"
        id="log-heading"
        aside={<Link href="/updates" className="underline underline-offset-4 hover:text-green-ink">All updates</Link>}
      />
      <ul className="divide-y divide-ink/15 border-y border-ink/15">
        {latest.map((item) => (
          <li key={item.id} className="grid gap-1 py-5 md:grid-cols-12 md:gap-8">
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
              <h3 className="font-display text-xl font-bold leading-snug">
                <Link href={`/updates#${item.id}`} className="hover:underline hover:underline-offset-4">{item.title}</Link>
              </h3>
              <p className="mt-1 max-w-2xl text-suba-muted">{item.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
