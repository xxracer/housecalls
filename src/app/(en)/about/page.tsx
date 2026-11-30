import Image from 'next/image';
import { Heart, Users, Award, Stethoscope } from 'lucide-react';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { BRAND } from '@/lib/brand-voice';
import { providers } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Phone, ArrowRight } from 'lucide-react';

export const metadata: Metadata = pageMetadata({
  title: 'About Our Houston Clinicians',
  description: 'Meet the Texas-licensed clinicians behind Noble Health House Calls, our approach to care, and why Houston patients choose us for weight loss and testosterone.',
  path: '/about',
  esPath: '/es/sobre-nosotros',
});

const values = [
  {
    icon: Heart,
    title: 'Patient-first',
    body: 'Your needs, your comfort, your goals. Every plan starts with you, not a protocol.',
  },
  {
    icon: Stethoscope,
    title: 'Clinical excellence',
    body: 'We follow the evidence. We follow up. We adjust. We do the boring middle of medicine, which is where outcomes actually come from.',
  },
  {
    icon: Users,
    title: 'Real relationships',
    body: "You see the same clinician each visit. We pick up the phone. We're Houstonians, not a call center.",
  },
  {
    icon: Award,
    title: 'Houston-grown',
    body: 'Best of Katy winner. Local. Independent. Not a pharmacy, not a med-spa, not a franchise.',
  },
];

export default function AboutPage() {
  return (
    <div className="bg-background">
        <section className="bg-primary/5 py-16 md:py-20">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl">
              Modern medicine. Old-school doctoring.
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              We started Noble Health because Houstonians deserved a clinic that did both things well: excellent medicine, and the kind of follow-up that makes it actually work.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4 max-w-3xl space-y-5 text-lg text-muted-foreground">
            <p>
              We are a nurse practitioner group operating under physician supervision, in accordance with Texas state law. Our clinicians are specialists in two areas: medical weight loss with GLP-1 medications (semaglutide, tirzepatide), and testosterone replacement therapy. We also provide the rest of what you'd expect from a primary care practice — IV therapy, telehealth, home visits for homebound patients, and post-hospital transitional care.
            </p>
            <p>
              We work in three modes: in-home visits (for homebound patients in Greater Houston), telehealth (statewide Texas), and a clinic in Katy. Most patients use a mix — telehealth for the first visit and monthly follow-ups, and the clinic or house call when something requires in-person care.
            </p>
            <p>
              We are Houston-based. We live here. We know the schools, the traffic on I-10, the IAH terminals, and what it's like to commute from Cypress to the Medical Center. We are not a Delaware LLC with a 1-800 number.
            </p>
          </div>
        </section>

        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <h2 className="font-headline text-3xl font-bold text-center mb-12">Our values</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {values.map((v) => (
                <div key={v.title} className="text-center p-4">
                  <v.icon className="mx-auto h-10 w-10 text-primary" />
                  <h3 className="mt-3 font-headline text-lg font-semibold">{v.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{v.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <h2 className="font-headline text-3xl font-bold text-center mb-12">Meet the team</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {providers.map((p) => (
                <article key={p.name} className="rounded-none border bg-card overflow-hidden">
                  <div className="relative aspect-[4/3] md:aspect-[3/2]">
                    <Image
                      src={p.image}
                      alt={`${p.name}, ${p.credentials}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-headline text-2xl font-bold">{p.name}, {p.credentials}</h3>
                    <p className="mt-1 text-sm text-primary font-semibold uppercase tracking-wider">{p.role}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {p.specialties.map((s) => (
                        <span key={s} className="text-xs font-semibold rounded-full bg-secondary px-2.5 py-0.5">
                          {s}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4 text-base text-muted-foreground whitespace-pre-line">
                      {p.bio}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h2 className="font-headline text-3xl sm:text-4xl font-bold">Have a question for the team?</h2>
            <p className="mt-3 text-lg opacity-90">Call us. Email us. Or book a visit and we'll talk in person.</p>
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
