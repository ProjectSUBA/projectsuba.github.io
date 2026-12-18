import type { Metadata } from 'next';
import { PageHeader } from '@/components/ui/PageHeader';
import { Section } from '@/components/ui/Section';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { NewsletterForm } from '@/components/forms/NewsletterForm';
import { mailto } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Get involved',
  description: 'Volunteer, collaborate or partner with SUBA in Shillong, Meghalaya.',
};

const volunteerLink = mailto(
  'Volunteer application',
  'Hello SUBA,\n\nI would like to volunteer.\n\nName:\nPart of Shillong I am in:\nWhen I am usually free:\nAnything we should know:\n'
);
const collaborateLink = mailto(
  'Collaboration enquiry',
  'Hello Symboh team,\n\nName and organisation:\nArea of expertise:\nWhat I have in mind:\n'
);
const partnerLink = mailto(
  'Partnership enquiry',
  'Hello SUBA,\n\nOrganisation:\nWhat we do:\nWhat we would like to explore together:\n'
);

export default function GetInvolvedPage() {
  return (
    <>
      <PageHeader title="Get involved" variant="orange">
        You can volunteer, collaborate on research or partner with us. Email whichever fits and we will reply.
      </PageHeader>

      <Section id="volunteer" labelledBy="volunteer-heading">
        <div className="max-w-2xl">
          <h2 id="volunteer-heading" className="font-display text-3xl font-bold">Volunteer</h2>
          <p className="mt-4">
            We run clean-ups, plantations, poster-making sessions and awareness campaigns. If you can turn up, we have something for you to do. Bring gloves and water.
          </p>
          <p className="mt-4">
            Email us your name, the part of Shillong you are in and when you are usually free, and we will tell you about the next event near you. After that you can expect a short brief before each event with what, when, where and what to bring, your name in the credits if you want it there, and a follow-up showing what the event achieved.
          </p>
          <div className="mt-6">
            <ButtonLink href={volunteerLink}>Email to volunteer</ButtonLink>
          </div>
        </div>
      </Section>

      <Section id="collaborate" tone="deep" labelledBy="collaborate-heading">
        <div className="max-w-2xl">
          <h2 id="collaborate-heading" className="font-display text-3xl font-bold">Collaborate</h2>
          <p className="mt-4">
            Symboh works with researchers, policy practitioners, data analysts, educators, journalists and community leaders who know the Khasi Hills. If that sounds like you, write to us with what you do and what you have in mind. We work with people who have relevant experience and a clear idea of what they want to do.
          </p>
          <div className="mt-6">
            <ButtonLink href={collaborateLink}>Email about collaborating</ButtonLink>
          </div>
        </div>
      </Section>

      <Section id="partner" labelledBy="partner-heading">
        <div className="max-w-2xl">
          <h2 id="partner-heading" className="font-display text-3xl font-bold">Partner</h2>
          <p className="mt-4">
            We partner with organisations whose values match ours. We will not work with greenwashing, extractive industries or anyone who profits from environmental harm.
          </p>
          <p className="mt-4">
            Partners are credited as “supported by” or “in partnership with”. The SUBA logo comes first, at equal or larger size, and partners may not use it on their own without written permission.
          </p>
          <div className="mt-6">
            <ButtonLink href={partnerLink}>Email about a partnership</ButtonLink>
          </div>
        </div>
      </Section>

      <Section tone="green" id="subscribe" labelledBy="subscribe-heading">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <h2 id="subscribe-heading" className="font-display text-3xl font-bold text-white">The SUBA Field Letter</h2>
            <p className="mt-3 max-w-md text-white/90">Field notes and research updates from Shillong, and the first word on new events.</p>
          </div>
          <div className="lg:col-span-6">
            <NewsletterForm layout="inline" />
          </div>
        </div>
      </Section>
    </>
  );
}
