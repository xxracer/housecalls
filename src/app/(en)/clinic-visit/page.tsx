import Image from 'next/image';
import { MapPin, Phone, Clock, Car, Stethoscope, TestTube, ShieldCheck, ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { BRAND } from '@/lib/brand-voice';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { JsonLd } from '@/components/json-ld';
import { medicalWebPage } from '@/lib/schema';

const clinicSchema = medicalWebPage({
  name: `${BRAND.legalName} — Katy Clinic`,
  url: `${BRAND.domain}/clinic-visit`,
  description: `${BRAND.legalName} clinic in Katy, Texas. In-person appointments for medical weight loss, testosterone therapy, IV vitamin therapy, and primary care. Serving Houston and Greater Houston.`,
});

export const metadata: Metadata = pageMetadata({
  title: 'Katy Clinic & Hours',
  description: 'Visit our Katy clinic at 1618 S Mason Rd for medical weight loss, testosterone therapy, IV therapy, and primary care. Open Mon-Thu 9-5 and Fri 9-12.',
  path: '/clinic-visit',
  esPath: '/es/clinica',
});

const visitDetails = [
  {
    icon: MapPin,
    title: '1618 S Mason Rd, Katy, TX 77450',
    body: 'Mason Creek Shopping Center — right off I-10 at Exit 743 (FM 1463 / S Mason Rd).',
  },
  {
    icon: Clock,
    title: 'Mon–Thu 9–5 · Fri 9–12',
    body: 'Closed weekends. After hours we still answer messages — leave a voicemail and we will get back to you.',
  },
  {
    icon: Car,
    title: 'Free parking, easy access',
    body: 'Same lot as H-E-B and Walmart. Pull up, walk in, we are on the first floor.',
  },
  {
    icon: Stethoscope,
    title: 'Private exam rooms',
    body: 'Every visit is one-on-one with your clinician. No crowded waiting room, no rushed 7-minute appointments.',
  },
  {
    icon: TestTube,
    title: 'On-site lab draw',
    body: 'We draw blood work in the clinic. Results usually back in 2–3 business days.',
  },
  {
    icon: ShieldCheck,
    title: 'HIPAA-compliant · physician supervised',
    body: 'Your records stay between you and your clinician. Encrypted everywhere, never sold.',
  },
];

export default function ClinicVisitPage() {
  return (
    <div className="bg-background">
      <JsonLd id="clinic-schema" data={clinicSchema} />

        <section className="bg-primary/5 py-16 md:py-20">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl">
              Visit our Katy clinic
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Our clinic is on South Mason Road, right off I-10. Most patients drive in from Katy, Houston, Sugar Land, Cypress, Fulshear, or Richmond. Some drive in from The Woodlands. All of them park for free.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild size="lg" className="font-bold">
                <Link href="/contact">Book a visit <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="font-bold">
                <a href={`tel:${BRAND.phoneE164.replace('+', '')}`}>
                  <Phone className="mr-2 h-4 w-4" /> {BRAND.phone}
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div className="relative aspect-[4/3] overflow-hidden rounded-none shadow-xl">
                <Image
                  src="https://static.wixstatic.com/media/c5947c_a3ede859582143fbb81ce4775f1eb29d~mv2.webp"
                  alt={`The entrance to the ${BRAND.legalName} clinic in Katy, TX`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div>
                <h2 className="font-headline text-3xl font-bold">What you will find when you get here</h2>
                <p className="mt-3 text-base text-muted-foreground">
                  A small clinic — not a hospital atrium. The kind of place where the front desk person knows your name by the second visit. We built it to feel like the clinic we would want to walk into ourselves.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 bg-secondary">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="font-headline text-2xl font-bold mb-8 text-center">Plan your visit</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {visitDetails.map((d) => (
                <div key={d.title} className="rounded-none border bg-card p-5">
                  <d.icon className="h-6 w-6 text-primary" />
                  <h3 className="mt-3 font-semibold text-base">{d.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{d.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4 max-w-3xl text-center">
            <h2 className="font-headline text-3xl font-bold mb-4">Insurance &amp; billing</h2>
            <p className="text-lg text-muted-foreground">
              Most insurance accepted. We verify your benefits before your visit and quote you before anything is dispensed.
            </p>
            <ul className="mt-6 grid gap-3 text-left sm:grid-cols-2">
              {[
                'Evaluation and care plan',
                'Labs ordered at Quest or LabCorp',
                'Medication sent to a US pharmacy',
                'Monthly follow-up and dose adjustments',
              ].map((item) => (
                <li key={item} className="rounded-none border bg-card px-4 py-3 text-sm">
                  {item}
                </li>
              ))}
            </ul>
            <Button asChild size="lg" className="mt-8 font-bold">
              <Link href="/contact">Check my insurance <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </section>

        <section className="pb-16">
          <div className="container mx-auto px-4">
            <h2 className="font-headline text-2xl font-bold text-center mb-6">Find us</h2>
            <div className="w-full h-[450px] overflow-hidden rounded-none border shadow-md">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3463.675431840548!2d-95.7530859!3d29.758105200000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86412744a7f3b26d%3A0x2f2a38ca1b003bcd!2sNoble%20Health%20House%20Calls!5e0!3m2!1sen!2sus!4v1755983875879!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Map showing ${BRAND.legalName} clinic at 1618 S Mason Rd, Katy, TX`}
              />
            </div>
          </div>
        </section>

        <section className="bg-primary text-primary-foreground py-16">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h2 className="font-headline text-3xl sm:text-4xl font-bold">Come see us</h2>
            <p className="mt-3 text-lg opacity-90">
              Same-day or next-day visits. Most insurance accepted. Or stay home and we will see you on video.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild size="lg" variant="secondary" className="font-bold">
                <Link href="/contact">Book a visit <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="font-bold bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <a href={`tel:${BRAND.phoneE164.replace('+', '')}`}>
                  <Phone className="mr-2 h-4 w-4" /> {BRAND.phone}
                </a>
              </Button>
            </div>
          </div>
        </section>
    </div>
  );
}
