import type { ReactNode } from 'react';
import Link from 'next/link';
import { publications } from '@/lib/data';
import { formatDate, hasDownload, hasFullText, readingMinutes } from '@/lib/ui';
import type { Publication } from '@/lib/types';

export const categories = ['All', 'Policy Brief', 'Research Paper', 'Report', 'Newsletter', 'White Paper'];
export const wings = ['All wings', 'SUBA', 'Symboh', 'Comma'];

/** Build the URL for a filter choice, so every filter state is a shareable link. */
function filterHref(category: string, wing: string): string {
  const params = new URLSearchParams();
  if (category !== 'All') params.set('category', category);
  if (wing !== 'All wings') params.set('wing', wing);
  const query = params.toString();
  return query ? `/publications?${query}` : '/publications';
}

function FilterLink({ href, active, children }: { href: string; active: boolean; children: ReactNode }) {
  return (
    <Link
      href={href}
      replace
      scroll={false}
      aria-current={active ? 'true' : undefined}
      className={`text-[0.95rem] hover:text-green-ink ${active ? 'font-bold underline decoration-2 underline-offset-4' : 'text-suba-muted'}`}
    >
      {children}
    </Link>
  );
}

function statusOf(pub: Publication): string {
  if (!hasFullText(pub)) return 'Full text coming soon';
  if (pub.kind !== 'summary') return 'Full text online';
  return hasDownload(pub) ? 'Summary and full PDF online' : 'Summary online';
}

/**
 * The filter bar and the publication list. A plain component (no hooks), so the
 * page can render it on the server: the full list is then in the static HTML for
 * search engines and for visitors without JavaScript. PublicationsClient
 * re-renders it with the filters from the URL once the page loads.
 */
export function PublicationsView({ category, wing }: { category: string; wing: string }) {
  const filtered = publications
    .filter((p) => (category === 'All' || p.category === category) && (wing === 'All wings' || p.wing === wing))
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <section className="bg-white" aria-label="Publication list">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 space-y-3">
          <p className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="meta w-12">Type</span>
            {categories.map((c) => (
              <FilterLink key={c} href={filterHref(c, wing)} active={category === c}>{c}</FilterLink>
            ))}
          </p>
          <p className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="meta w-12">Wing</span>
            {wings.map((w) => (
              <FilterLink key={w} href={filterHref(category, w)} active={wing === w}>{w}</FilterLink>
            ))}
          </p>
        </div>

        <p className="meta mb-3" role="status" aria-live="polite">
          {filtered.length} publication{filtered.length !== 1 ? 's' : ''}
        </p>
        <ul className="divide-y divide-ink/15 border-y border-ink/15">
          {filtered.map((pub) => {
            const readable = hasFullText(pub);
            const minutes = readingMinutes(pub);
            return (
              <li key={pub.id} className="grid gap-2 py-7 md:grid-cols-12 md:gap-8">
                <p className="meta md:col-span-3">
                  <time dateTime={pub.date}>{formatDate(pub.date)}</time>
                  <br />
                  {pub.category}
                  {pub.wing ? `, ${pub.wing}` : ''}
                </p>
                <div className="md:col-span-6">
                  <h2 className="font-display text-2xl font-bold leading-snug">
                    {readable ? <Link href={`/publications/${pub.slug}`} className="hover:underline hover:underline-offset-4">{pub.title}</Link> : pub.title}
                  </h2>
                  <p className="mt-2 text-suba-muted">{pub.summary}</p>
                  <p className="meta mt-2">By {pub.author}</p>
                </div>
                <div className="md:col-span-3 md:text-right">
                  <p className="meta">
                    {statusOf(pub)}
                    {readable && minutes ? `, ${minutes} min read` : ''}
                  </p>
                  {readable && (
                    <p className="mt-2">
                      <Link href={`/publications/${pub.slug}`} className="font-medium underline decoration-ink/40 underline-offset-4 hover:decoration-ink">
                        {pub.kind === 'summary' ? 'Read the summary' : 'Read it'}
                      </Link>
                    </p>
                  )}
                  {hasDownload(pub) && (
                    <p className="mt-1">
                      <a href={pub.downloadUrl} className="font-medium underline decoration-ink/40 underline-offset-4 hover:decoration-ink">Download the PDF</a>
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
        {filtered.length === 0 && (
          <div className="py-16 text-center">
            <p className="mb-3 text-suba-muted">No publications match this filter.</p>
            <Link href="/publications" className="font-medium underline underline-offset-4">Clear filters</Link>
          </div>
        )}
      </div>
    </section>
  );
}
