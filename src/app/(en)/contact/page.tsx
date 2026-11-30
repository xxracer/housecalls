import { Mail, Phone, Clock, ShieldCheck } from 'lucide-react';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { ContactForm } from '@/components/contact-form';
import { BRAND } from '@/lib/brand-voice';
import { JsonLd } from '@/components/json-ld';
import { MEDICAL_BUSINESS_ID } from '@/lib/schema';

export const metadata: Metadata = pageMetadata({
  title: 'Book a Visit',
  description: 'Book a house call, telehealth visit, or Katy clinic appointment with Noble Health House Calls. Same-day and next-day openings. Most insurance accepted.',
  path: '/contact',
  esPath: '/es/contacto',
});

const contactSchema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact Noble Health House Calls',
  url: `${BRAND.domain}/contact`,
  mainEntity: { '@id': MEDICAL_BUSINESS_ID },
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  return (
    <div className="bg-background">
      <JsonLd id="contact-schema" data={contactSchema} />

        <section className="py-16 md:py-20 bg-primary/5">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl">
              Book a visit
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Most patients get a same-day or next-day appointment. Fill out the form, or call us — we answer the phone.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div id="booking" className="scroll-mt-28 rounded-none border bg-card p-6 md:p-8">
                <h2 className="font-headline text-2xl font-bold mb-1">Tell us what you need</h2>
                <p className="text-sm text-muted-foreground mb-6">
                  A real person from our team will reach out within one business day.
                </p>
                <ContactForm initialService={service ?? ''} />
              </div>

              <div className="space-y-8">
                <div>
                  <h2 className="font-headline text-2xl font-bold">Other ways to reach us</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Mon-Thu 9-5, Fri 9-12. After hours, leave a voicemail — we check it.
                  </p>
                </div>
                <ul className="space-y-5 text-sm">
                  <li className="flex items-start gap-4">
                    <Phone className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Phone</p>
                      <a href={`tel:${BRAND.phoneE164.replace('+', '')}`} className="text-muted-foreground hover:text-primary">
                        {BRAND.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <Mail className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Email</p>
                      <a href={`mailto:${BRAND.email}`} className="text-muted-foreground hover:text-primary break-all">
                        {BRAND.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <Clock className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Hours</p>
                      <p className="text-muted-foreground">Mon-Thu 9-5, Fri 9-12 (clinic). Telehealth: same-day / next-day.</p>
                    </div>
                  </li>
                </ul>

                <div className="rounded-none bg-secondary p-5">
                  <h3 className="font-semibold flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-primary" />
                    Your privacy
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    We are HIPAA-compliant. Your information is sent over an encrypted connection and only seen by our care team. We do not sell or share it.
                  </p>
                </div>

                <div className="rounded-none border bg-destructive/5 p-5">
                  <h3 className="font-semibold text-destructive">Emergency?</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    If you are having a medical emergency — chest pain, difficulty breathing, severe bleeding, stroke symptoms, severe injury — call <a className="font-bold underline" href="tel:911">911</a> or go to your nearest emergency room.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
    </div>
  );
}
