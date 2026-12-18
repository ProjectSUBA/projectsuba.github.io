import type { Metadata } from 'next';
import { PageHeader } from '@/components/ui/PageHeader';
import { Section } from '@/components/ui/Section';
import { ContactForm } from '@/components/forms/ContactForm';
import { CONTACT_EMAIL, LOCATION, SITE_HOST, SOCIAL_LINKS } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with SUBA by email or through the contact form. Shillong, Meghalaya.',
};

const link = 'underline decoration-ink/40 underline-offset-4 hover:decoration-ink';

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact">
        Email us about volunteering, research, press or anything else. We reply by email.
      </PageHeader>

      <Section>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-bold">Details</h2>
            <dl className="mt-3 divide-y divide-ink/15 border-y border-ink/15">
              <div className="py-4">
                <dt className="meta">Email</dt>
                <dd>
                  <a href={`mailto:${CONTACT_EMAIL}`} className={`break-all font-display text-xl font-bold ${link}`}>{CONTACT_EMAIL}</a>
                  <p className="meta mt-1">We aim to reply within a few days.</p>
                </dd>
              </div>
              <div className="py-4">
                <dt className="meta">Based in</dt>
                <dd className="font-medium">{LOCATION}</dd>
              </div>
              <div className="py-4">
                <dt className="meta">Website</dt>
                <dd className="font-medium">{SITE_HOST}</dd>
              </div>
              <div className="py-4">
                <dt className="meta">Social</dt>
                <dd>
                  <ul className="flex flex-wrap gap-x-5 gap-y-1">
                    {SOCIAL_LINKS.map((s) => (
                      <li key={s.label}>
                        <a href={s.href} target="_blank" rel="noopener noreferrer" className={`font-medium ${link}`}>{s.label}</a>
                      </li>
                    ))}
                  </ul>
                  <p className="meta mt-1">@projectsuba</p>
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-bold">Send a message</h2>
            <div className="mt-5">
              <ContactForm />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
