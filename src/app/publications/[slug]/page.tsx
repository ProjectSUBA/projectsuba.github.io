import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { publications } from '@/lib/data';
import { PageHeader } from '@/components/ui/PageHeader';
import { Section } from '@/components/ui/Section';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { formatDate, hasDownload, hasFullText, readingMinutes, shorten } from '@/lib/ui';
import { CONTACT_EMAIL, SITE_URL, mailto } from '@/lib/site';

type PageProps = { params: Promise<{ slug: string }> };

// Only publications with full text get their own page.
export function generateStaticParams() {
  return publications.filter(hasFullText).map((p) => ({ slug: p.slug }));
}

// In a static export, any slug not listed above is a 404.
export const dynamicParams = false;

// Next 16 passes `params` as a Promise, so it must be awaited.
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const pub = publications.find((p) => p.slug === slug);
  if (!pub) return { title: 'Not found' };
  return {
    title: pub.title,
    description: shorten(pub.summary),
    openGraph: { type: 'article', title: pub.title, description: shorten(pub.summary), publishedTime: pub.date },
  };
}

export default async function PublicationDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const pub = publications.find((p) => p.slug === slug);
  if (!pub || !hasFullText(pub)) notFound();

  const minutes = readingMinutes(pub);
  const isSummary = pub.kind === 'summary';
  const related = publications
    .filter((p) => p.slug !== pub.slug && hasFullText(p) && (p.wing === pub.wing || p.category === pub.category))
    .slice(0, 3);

  const details = [
    { label: 'Type', value: pub.category },
    { label: 'Published', value: formatDate(pub.date) },
    { label: 'By', value: pub.author },
    ...(pub.wing ? [{ label: 'Wing', value: pub.wing }] : []),
    ...(minutes ? [{ label: 'Reading time', value: `${minutes} min` }] : []),
    { label: 'This page', value: isSummary ? 'A summary of the full document' : 'The full text' },
  ];

  // Structured data for search engines. Built only from constants in this repository.
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: pub.title,
    description: pub.summary,
    datePublished: pub.date,
    author: { '@type': 'Organization', name: pub.author },
    publisher: { '@type': 'Organization', name: 'SUBA', url: SITE_URL },
    about: { '@type': 'Place', name: 'Shillong, Meghalaya' },
    mainEntityOfPage: `${SITE_URL}/publications/${pub.slug}/`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, '\\u003c') }}
      />
      <PageHeader compact title={pub.title} meta={`${pub.category} by ${pub.author}, ${formatDate(pub.date)}`} />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <article className="lg:col-span-8">
            <p className="max-w-2xl text-pretty text-xl font-medium leading-snug">{pub.summary}</p>

            <div className="mt-10 space-y-10">
              {pub.body?.map((section, i) => (
                <section key={i}>
                  {section.heading && <h2 className="mb-4 font-display text-2xl font-bold">{section.heading}</h2>}
                  <div className="space-y-4">
                    {section.paragraphs.map((paragraph, j) => (
                      <p key={j} className="max-w-prose">{paragraph}</p>
                    ))}
                  </div>
                  {section.figure && (
                    <figure className="mt-8 max-w-[680px] border-t border-ink pt-3">
                      {section.figure.title && <p className="mb-5 font-semibold leading-snug">{section.figure.title}</p>}
                      <picture>
                        {section.figure.smallSrc && <source media="(max-width: 639px)" srcSet={section.figure.smallSrc} />}
                        <Image src={section.figure.src} alt={section.figure.alt} width={section.figure.width} height={section.figure.height} className="h-auto w-full" />
                      </picture>
                      <figcaption className="meta mt-3">{section.figure.caption}</figcaption>
                    </figure>
                  )}
                  {section.quote && (
                    <blockquote className="mt-6 max-w-prose pl-6">
                      <p className="text-xl leading-snug">&ldquo;{section.quote.text}&rdquo;</p>
                      {section.quote.attribution && <footer className="meta mt-2">{section.quote.attribution}</footer>}
                    </blockquote>
                  )}
                </section>
              ))}
            </div>

            {pub.tags && <p className="meta mt-12 border-t border-ink/15 pt-6">Topics: {pub.tags.join(', ')}</p>}
          </article>

          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 className="font-display text-xl font-bold">Details</h2>
              <dl className="mt-3 divide-y divide-ink/15 border-y border-ink/15">
                {details.map((item) => (
                  <div key={item.label} className="py-3">
                    <dt className="meta">{item.label}</dt>
                    <dd className="font-medium">{item.value}</dd>
                  </div>
                ))}
              </dl>

              {hasDownload(pub) ? (
                <div className="mt-6">
                  <ButtonLink href={pub.downloadUrl!}>{isSummary ? 'Download the full paper (PDF)' : 'Download the PDF'}</ButtonLink>
                </div>
              ) : (
                isSummary && (
                  <div className="mt-6">
                    <p className="break-words text-[0.95rem] text-suba-muted">This page summarises a longer document. If you would like a copy, email us at {CONTACT_EMAIL}.</p>
                    <div className="mt-3">
                      <ButtonLink
                        variant="outline"
                        href={mailto(
                          `Request: ${pub.title}`,
                          `Hello SUBA,\n\nCould you send me the full document for "${pub.title}"?\n\nName and organisation:\nWhat I would use it for:\n`
                        )}
                      >
                        Request the full document
                      </ButtonLink>
                    </div>
                  </div>
                )
              )}
            </div>
          </aside>
        </div>
      </Section>

      {related.length > 0 && (
        <Section tone="deep" labelledBy="related-heading">
          <h2 id="related-heading" className="mb-4 font-display text-2xl font-bold">Related publications</h2>
          <ul className="divide-y divide-ink/15 border-y border-ink/15">
            {related.map((r) => (
              <li key={r.id} className="py-4">
                <span className="meta block">{r.category}, {formatDate(r.date, 'short')}</span>
                <Link href={`/publications/${r.slug}`} className="font-display text-xl font-bold leading-snug hover:underline">{r.title}</Link>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </>
  );
}
