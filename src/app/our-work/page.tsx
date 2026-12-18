import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/ui/PageHeader';
import { Section } from '@/components/ui/Section';
import { projects } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Our work',
  description: 'SUBA’s four projects in Shillong: the Ward 16 clean-ups, the Mawkhar plantation, an environmental education pilot and a mobility study.',
};

export default function OurWorkPage() {
  return (
    <>
      <PageHeader title="Our work" variant="yellow">
        Four projects, all in Shillong so far. Each has its own page with what we did, what we counted and what we found.
      </PageHeader>

      <Section>
        <ul className="divide-y divide-ink/15 border-y border-ink/15">
          {projects.map((project) => (
            <li key={project.id} className="grid gap-4 py-9 lg:grid-cols-12 lg:gap-10">
              <p className="meta lg:col-span-3">
                {project.place}
                <br />
                Since {project.since}
                <br />
                Part of {project.wing}
              </p>
              <div className="lg:col-span-9">
                <h2 className="font-display text-3xl font-bold leading-tight">
                  <Link href={`/our-work/${project.id}`} className="hover:underline hover:underline-offset-4">
                    {project.title}
                  </Link>
                </h2>
                <p className="mt-3 max-w-2xl text-suba-muted">{project.description[0]}</p>
                <p className="mt-3 max-w-2xl font-medium">{project.result}</p>
                <p className="mt-4">
                  <Link href={`/our-work/${project.id}`} className="font-medium underline decoration-ink/40 underline-offset-4 hover:decoration-ink">
                    Read about {project.title.toLowerCase()}
                  </Link>
                </p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-2xl text-suba-muted">
          The figures come from SUBA’s own field records and surveys. Each project page says what a number counts and the dates it covers, so a figure for one drive or one group of saplings is not presented as a total for everything.
        </p>
      </Section>
    </>
  );
}
