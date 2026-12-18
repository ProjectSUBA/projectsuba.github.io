import Link from 'next/link';
import { Section, SectionHead } from '@/components/ui/Section';
import { projects } from '@/lib/data';

/** The four projects, each with one plain sentence about what it has done so far. */
export function ProjectsIndex() {
  return (
    <Section tone="deep" labelledBy="projects-heading">
      <SectionHead
        title="What we are working on"
        id="projects-heading"
        aside={<Link href="/our-work" className="underline underline-offset-4 hover:text-green-ink">All projects</Link>}
      />
      <ul className="divide-y divide-ink/15 border-y border-ink/15">
        {projects.map((project) => (
          <li key={project.id}>
            <Link href={`/our-work/${project.id}`} className="group grid gap-2 py-6 md:grid-cols-12 md:gap-8">
              <span className="md:col-span-8">
                <span className="block font-display text-2xl font-bold leading-snug group-hover:underline group-hover:underline-offset-4">
                  {project.title}
                </span>
                <span className="mt-1 block text-suba-muted">{project.summary}</span>
                <span className="mt-2 block font-medium">{project.result}</span>
              </span>
              <span className="meta md:col-span-4 md:text-right">
                {project.place}
                <br />
                Since {project.since}, part of {project.wing}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
