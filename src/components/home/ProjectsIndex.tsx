import Link from 'next/link';
import { SectionHead } from '@/components/ui/Section';
import { projects } from '@/lib/data';
import { toneStyles } from '@/lib/ui';

/**
 * The four projects, each a full-width band in one of the logo's colours, with one
 * plain sentence about what the project has done so far.
 */
export function ProjectsIndex() {
  return (
    <section aria-labelledby="projects-heading">
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-14 sm:px-6 lg:px-8 lg:pt-20">
        <SectionHead
          title="What we are working on"
          id="projects-heading"
          aside={<Link href="/our-work" className="underline underline-offset-4 hover:text-green-ink">All projects</Link>}
        />
      </div>
      <ul>
        {projects.map((project) => {
          const tone = toneStyles[project.tone];
          return (
            <li key={project.id} className={`${tone.bg} ${tone.text}`}>
              <Link href={`/our-work/${project.id}`} className="group relative block">
                <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
                  <div className="max-w-2xl">
                    <h3 className="font-display text-3xl font-extrabold leading-tight text-inherit group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4 lg:text-4xl">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-lg">{project.summary}</p>
                    <p className="mt-3 text-lg font-semibold">{project.result}</p>
                    <p className="mt-4 text-[0.95rem]">
                      {project.place}. Since {project.since}, part of {project.wing}.
                    </p>
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
