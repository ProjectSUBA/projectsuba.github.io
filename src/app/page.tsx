import type { Metadata } from 'next';
import { Hero } from '@/components/home/Hero';
import { Intro } from '@/components/home/Intro';
import { ProjectsIndex } from '@/components/home/ProjectsIndex';
import { FieldLog } from '@/components/home/FieldLog';
import { TakePart } from '@/components/home/TakePart';

export const metadata: Metadata = {
  title: 'SUBA: Sustainable Urban and Bioregional Action',
  description:
    'A youth-led collective in Shillong, Meghalaya. Comma runs clean-ups and plantations. Symboh does the research and policy work.',
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <ProjectsIndex />
      <FieldLog />
      <TakePart />
    </>
  );
}
