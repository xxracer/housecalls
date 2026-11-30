import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, CheckCircle2, MapPin, Phone, ShieldCheck, Stethoscope, Clock, Home } from 'lucide-react';
import { BRAND } from '@/lib/brand-voice';
import { Button } from '@/components/ui/button';
import { JsonLd } from '@/components/json-ld';
import { serviceNode, faqPage, breadcrumbs } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'House Call Doctor in Houston',
  description:
    'House calls for homebound patients across Greater Houston. A clinician comes to you for primary care, transitional care, and follow-ups. Insurance accepted.',
  path: '/house-call-doctor-houston',
  esPath: '/es/medico-a-domicilio-houston',
});

const faq = [
  {
    question: 'What is a house call doctor?',
    answer:
      'A house call doctor is a clinician who provides medical care in your home instead of a clinic. At Noble Health House Calls, a Texas-licensed clinician visits homebound patients across Greater Houston for exams, medication management, chronic care, transitional care, and follow-up.',
  },
  {
    question: 'Who qualifies for a house call in Houston?',
    answer:
      'House calls are for patients who have difficulty leaving home because of illness, mobility limits, recovery from surgery, or frailty. If you can safely travel to a clinic, telehealth or our Katy clinic is usually the better fit.',
  },
  {
    question: 'Which areas do you cover?',
    answer:
      'We serve Houston, Katy, Sugar Land, The Woodlands, Pearland, Cypress, Spring, Tomball, League City, Missouri City, Friendswood, Pasadena, Humble, Kingwood, Stafford, Conroe, Galveston, Fulshear, Richmond, Rosenberg, and Baytown. Telehealth is available anywhere in Texas.',
  },
  {
    question: 'What happens during the visit?',
    answer:
      'The clinician reviews your history and medications, performs an exam, checks vitals, orders labs when needed, and updates your care plan. Visits usually last 45 to 60 minutes. We coordinate with your pharmacy, labs, and other providers.',
  },
  {
    question: 'Do you accept insurance?',
    answer:
      'Most insurance accepted. We verify your benefits before the visit and explain any cost before care begins.',
  },
  {
    question: 'Can you help after a hospital discharge?',
    answer:
      'Yes. Transitional care visits focus on medication reconciliation, warning signs, follow-up appointments, and the first weeks after discharge, when the risk of readmission is highest.',
  },
  {
    question: 'Do you provide urgent or emergency care?',
    answer:
      'No. House calls are scheduled primary and transitional care, not emergency care. For chest pain, trouble breathing, stroke symptoms, or severe injury, call 911.',
  },
  {
    question: 'How do I request a house call?',
    answer: `Call ${BRAND.phone} or book online. We confirm eligibility, verify insurance, and schedule the next available visit.`,
  },
];

const steps = [
  { title: 'Tell us about the patient', body: 'Call or book online. We ask about mobility, medications, insurance, and the reason for the visit.' },
  { title: 'We verify benefits', body: 'Our team checks coverage and explains any cost before the visit is scheduled.' },
  { title: 'The clinician comes to you', body: 'A Texas-licensed clinician arrives with the equipment needed for the exam and coordinates labs if required.' },
  { title: 'We follow up', body: 'You get a care plan, medication changes, and a follow-up by phone, video, or another home visit.' },
];

export default function HouseCallHubPage() {
  const url = `${BRAND.domain}/house-call-doctor-houston`;
  const schema = [
    serviceNode({
      name: 'House call doctor in Houston',
      description:
        'In-home medical visits for homebound patients across Greater Houston, plus telehealth statewide and a clinic in Katy.',
      url,
      areaServed: ['Houston', 'Katy', 'Sugar Land', 'The Woodlands', 'Pearland'],
    }),
    faqPage(faq),
    breadcrumbs([
      { name: 'Home', url: BRAND.domain },
      { name: 'House call doctor in Houston', url },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: 'How to request a house call in Houston',
      step: steps.map((s, i) => ({
        '@type': 'HowToStep',
        position: i + 1,
        name: s.title,
        text: s.body,
      })),
    },
  ];

  return (
    <div className="bg-background">
      <JsonLd id="house-call-schema" data={schema} />

      <section className="bg-secondary/50">
        <div className="container mx-auto grid gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              <Home className="h-3.5 w-3.5" /> Greater Houston
            </p>
            <h1 className="mt-4 font-headline text-4xl font-extrabold tracking-tight sm:text-5xl">
              House call doctor in Houston
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              A Texas-licensed clinician comes to your home for primary care, transitional care, and follow-up
              visits. Built for homebound patients from Katy to Kingwood.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="font-bold">
                <Link href="/contact">Request a visit <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="font-bold">
                <a href={`tel:${BRAND.phoneE164.replace('+', '')}`}>
                  <Phone className="mr-2 h-4 w-4" /> {BRAND.phone}
                </a>
              </Button>
            </div>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-green-600" /> Most insurance accepted</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-green-600" /> Homebound patients</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-green-600" /> Telehealth statewide</span>
            </div>
          </div>
          <div className="rounded-none border bg-card p-6">
            <h2 className="font-headline text-xl font-bold">What a house call covers</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              {[
                'History, medication review, and physical exam',
                'Vital signs and chronic-condition checks',
                'Lab orders at Quest or LabCorp',
                'Prescriptions and dose adjustments',
                'Transitional care after a hospital stay',
                'Coordination with family, pharmacies, and home health',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" /> {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-muted-foreground">
              House calls are scheduled care, not emergency care. For emergencies, call 911.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto max-w-4xl px-4">
          <h2 className="font-headline text-3xl font-bold">Who a house call is for</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            House calls are for patients who have real difficulty leaving home. That usually means a mobility
            limitation, frailty, a recent hospitalization, or a condition that makes a clinic waiting room risky.
            If you can travel comfortably, telehealth or our Katy clinic will usually get you seen faster.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              { icon: Stethoscope, title: 'Chronic care at home', body: 'Diabetes, blood pressure, heart failure, COPD, and medication management for patients who cannot easily travel.' },
              { icon: Clock, title: 'After a hospital stay', body: 'Medication reconciliation, warning signs, and follow-up in the first weeks after discharge.' },
              { icon: MapPin, title: 'Across Greater Houston', body: 'Harris, Fort Bend, Montgomery, Brazoria, and Galveston counties, with telehealth anywhere in Texas.' },
            ].map((item) => (
              <div key={item.title} className="rounded-none border bg-card p-5">
                <item.icon className="h-6 w-6 text-primary" />
                <h3 className="mt-3 font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary py-16">
        <div className="container mx-auto max-w-4xl px-4">
          <h2 className="font-headline text-3xl font-bold">How it works</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-2">
            {steps.map((step, i) => (
              <li key={step.title} className="rounded-none border bg-card p-5">
                <span className="font-headline text-2xl font-extrabold text-primary">{i + 1}</span>
                <h3 className="mt-1 font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="font-headline text-3xl font-bold">Questions about house calls</h2>
          <div className="mt-6 divide-y rounded-none border bg-card">
            {faq.map((item) => (
              <details key={item.question} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <span aria-hidden="true" className="text-primary transition-transform group-open:rotate-45">+</span>
                </summary>
                <div className="px-5 pb-5 text-muted-foreground">{item.answer}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary py-16 text-primary-foreground">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <h2 className="font-headline text-3xl font-extrabold sm:text-4xl">Request a house call</h2>
          <p className="mt-3 text-lg opacity-90">
            Tell us where the patient is and what they need. We will confirm eligibility and insurance before we schedule.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" variant="secondary" className="font-bold">
              <Link href="/contact">Book a visit <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary-foreground bg-transparent font-bold text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              <a href={`tel:${BRAND.phoneE164.replace('+', '')}`}>
                <Phone className="mr-2 h-4 w-4" /> {BRAND.phone}
              </a>
            </Button>
          </div>
          <p className="mt-4 flex items-center justify-center gap-2 text-xs opacity-80">
            <ShieldCheck className="h-4 w-4" /> HIPAA-compliant. Texas-licensed clinicians.
          </p>
        </div>
      </section>
    </div>
  );
}
