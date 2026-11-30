import { Mail, Printer, ArrowRight, ShieldCheck, Clock, FileText } from 'lucide-react';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { BRAND } from '@/lib/brand-voice';
import { ContactForm } from '@/components/contact-form';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = pageMetadata({
  title: 'Provider Referrals',
  description: 'Refer a patient to Noble Health House Calls for house calls, telehealth, or clinic care in Greater Houston. Fax, email, or book directly with our team.',
  path: '/referrals',
  esPath: '/es/referidos',
});

const how = [
  {
    icon: Mail,
    title: 'Email',
    body: 'Send face sheets and records to',
    link: { href: 'mailto:info@noblehousecalls.com', label: 'info@noblehousecalls.com' },
  },
  {
    icon: Printer,
    title: 'Fax',
    body: 'Secure HIPAA-compliant fax line:',
    link: { href: 'tel:8327724013', label: '832-772-4013' },
  },
];

const what = [
  'Patient face sheet (most important)',
  'Recent labs (CBC, CMP, lipid panel) if available',
  'Imaging or specialist notes — only if relevant to the referral',
  'Patient preferred contact method (call, text, or email)',
  'Reason for referral (TRT, GLP-1, primary care, hospice, etc.)',
];

export default function ReferralsPage() {
  return (
    <div className="bg-background">
        <section className="bg-primary/5 py-16 md:py-20">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl">
              Patient referrals
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              For physicians, case managers, discharge planners, and home health agencies. We make the handoff easy — usually a same-day or next-day intake.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="font-headline text-2xl font-bold mb-6">How to refer</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {how.map((h) => (
                <div key={h.title} className="rounded-none border bg-card p-6">
                  <h.icon className="h-6 w-6 text-primary" />
                  <h3 className="mt-3 font-semibold text-lg">{h.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{h.body}</p>
                  <a href={h.link.href} className="mt-2 inline-block text-primary font-semibold hover:underline break-all">
                    {h.link.label}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 bg-secondary">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="font-headline text-2xl font-bold mb-6">What to send</h2>
            <ul className="space-y-2 max-w-2xl">
              {what.map((w) => (
                <li key={w} className="flex items-start gap-3 bg-card rounded-none p-3 border">
                  <FileText className="mt-0.5 h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-sm">{w}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 className="font-headline text-2xl font-bold text-center mb-2">What to expect from us</h2>
            <p className="text-center text-sm text-muted-foreground mb-8">
              Once a referral lands, our intake coordinator reaches out to the patient within one business day. We send you a confirmation when the patient is on the schedule, and a closing summary when the episode of care is complete.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-none border bg-card p-5 text-center">
                <Clock className="mx-auto h-6 w-6 text-primary" />
                <h3 className="mt-2 font-semibold">Same-day intake</h3>
                <p className="mt-1 text-xs text-muted-foreground">Our team confirms referral intake directly.</p>
              </div>
              <div className="rounded-none border bg-card p-5 text-center">
                <ShieldCheck className="mx-auto h-6 w-6 text-primary" />
                <h3 className="mt-2 font-semibold">HIPAA-secure</h3>
                <p className="mt-1 text-xs text-muted-foreground">All records encrypted in transit and at rest.</p>
              </div>
              <div className="rounded-none border bg-card p-5 text-center">
                <FileText className="mx-auto h-6 w-6 text-primary" />
                <h3 className="mt-2 font-semibold">Closing summary</h3>
                <p className="mt-1 text-xs text-muted-foreground">We send you a discharge note at the end of care.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4 max-w-2xl">
            <h2 className="font-headline text-2xl font-bold text-center mb-2">Or book directly</h2>
            <p className="text-center text-sm text-muted-foreground mb-6">
              If a patient is ready to be seen, the fastest path is for them to fill out the form below.
            </p>
            <div className="rounded-none border bg-card p-6 md:p-8">
              <ContactForm />
            </div>
          </div>
        </section>

        <section className="bg-primary text-primary-foreground py-12">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h2 className="font-headline text-2xl sm:text-3xl font-bold">Need to talk to a clinician first?</h2>
            <p className="mt-2 text-base opacity-90">We are happy to take a quick call to discuss whether we are the right fit for a particular patient.</p>
            <div className="mt-5 flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild size="lg" variant="secondary" className="font-bold">
                <Link href="/contact">Send a message <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="font-bold bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <a href={`tel:${BRAND.phoneE164.replace('+', '')}`}>
                  Call {BRAND.phone}
                </a>
              </Button>
            </div>
          </div>
        </section>
    </div>
  );
}
