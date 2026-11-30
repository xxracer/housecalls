import { ArrowRight, CheckCircle2, MapPin, Star, Phone, ShieldCheck, Activity, Heart, Stethoscope } from 'lucide-react';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { services, generalFaq, providers } from '@/lib/data';
import { EnhancedFaq } from '@/components/enhanced-faq';
import { JsonLd } from '@/components/json-ld';
import { faqPage } from '@/lib/schema';
import { Button } from '@/components/ui/button';
import { GoogleReviews } from '@/components/google-reviews';
import { ScrollAnimation } from '@/components/scroll-animation';
import Image from 'next/image';
import Link from 'next/link';
import { BRAND } from '@/lib/brand-voice';
import { HoustonMap } from '@/components/houston-map';
import { CityMarquee } from '@/components/city-marquee';
import { ServiceIndex } from '@/components/service-index';
import { SectionHeading } from '@/components/section-heading';
import { HeroServiceCarousel } from '@/components/hero-service-carousel';

export const metadata: Metadata = pageMetadata({
  title: 'House Calls & Telehealth in Houston',
  description: 'House calls, telehealth across Texas, and a clinic in Katy. Medical weight loss, testosterone therapy, IV therapy, and primary care. Most insurance accepted.',
  path: '/',
  esPath: '/es',
});

export default function Home() {




  return (
    <div className="flex flex-col items-center">
      <JsonLd id="home-faq" data={faqPage(generalFaq.slice(0, 12))} />
      {/* ==================== HERO ==================== */}
      <section className="relative w-full overflow-hidden bg-secondary/50">
        <HoustonMap className="pointer-events-none absolute -right-24 top-0 h-full w-[620px] text-primary/15" />
                <HeroServiceCarousel lang="en" />
      </section>

      <CityMarquee />

      {/* ==================== SERVICES ==================== */}
      <section id="services" className="w-full py-16 md:py-24">
        <div className="container mx-auto px-4">
          <SectionHeading
            index="01"
            label="Programs"
            title="Five programs. One clinical team."
            intro="Medical weight loss, men's health, IV therapy, primary and transitional care, and remote monitoring — at home, by video, or in Katy."
          />

          <ServiceIndex lang="en" />
        </div>
      </section>

      {/* ==================== WHY HOUSTON PICKS US ==================== */}
      <section className="w-full bg-foreground py-16 text-background md:py-24">
        <div className="container mx-auto px-4">
          <SectionHeading
            index="02"
            label="Why Noble"
            title="A clinician who knows your chart."
            intro="From the Heights to Sugar Land, from the Energy Corridor to Pearland — the difference is continuity, not a call center."
            dark
          />
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <ul className="mt-6 grid gap-5">
                {[
                  {
                    icon: Stethoscope,
                    title: 'A real clinician, not a pharmacy call center',
                    body: 'You see the same clinician each visit. We do the labs. We do the follow-up. We pick up the phone.',
                  },
                  {
                    icon: Activity,
                    title: 'Specialists in what we do',
                    body: 'GLP-1 weight loss and testosterone therapy are the bulk of our practice. Our protocols come from doing this every day for Houston patients.',
                  },
                  {
                    icon: Heart,
                    title: 'Houston-based, not a Delaware LLC',
                    body: 'Our clinic is in Katy. Our clinicians live here. You get a real Houstonian, not a call center in another time zone.',
                  },
                ].map((item) => (
                  <li key={item.title} className="flex items-start gap-4">
                    <div className="flex-shrink-0 border border-background/20 p-2.5 text-background">
                      <item.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{item.title}</h3>
                      <p className="mt-1 text-background/65">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden border border-background/20">
              <Image
                src="/images/sections/clinic.jpg"
                alt="Noble Health clinician with a Houston patient"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ==================== GOOGLE REVIEWS (REAL) ==================== */}
      <section id="reviews" className="w-full py-16 md:py-24">
        <div className="container mx-auto px-4">
          <SectionHeading
            index="03"
            label="Patients"
            title="Words from the people we see."
            intro="Real Google reviews from patients across Greater Houston."
          />
          <div className="mx-auto max-w-4xl">
            <GoogleReviews />
          </div>
        </div>
      </section>

      {/* ==================== PROVIDERS ==================== */}
      <section className="w-full py-16 md:py-24 bg-primary/5">
        <div className="container mx-auto px-4">
          <SectionHeading
            index="04"
            label="Clinicians"
            title="The people who show up."
            intro="Texas-licensed clinicians, physician-supervised, with a real person answering the phone."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {providers.map((p) => (
              <div key={p.name} className="rounded-none border bg-card overflow-hidden flex flex-col sm:flex-row">
                <div className="relative w-full sm:w-40 aspect-square sm:aspect-auto flex-shrink-0">
                  <Image src={p.image} alt={`${p.name}, ${p.credentials} at Noble Health`} fill className="object-cover" sizes="160px" />
                </div>
                <div className="p-5 flex flex-col">
                  <h3 className="font-headline text-xl font-bold">{p.name}, {p.credentials}</h3>
                  <p className="text-xs text-primary font-semibold uppercase tracking-wider mt-0.5">{p.role}</p>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-4">{p.bio}</p>
                  <Button asChild variant="link" className="p-0 h-auto mt-2 self-start text-sm">
                    <Link href="/about">Read full bio <ArrowRight className="ml-1.5 h-3.5 w-3.5" /></Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== SERVICE AREA ==================== */}
      <section className="w-full py-16 md:py-24">
        <div className="container mx-auto px-4">
          <SectionHeading
            index="05"
            label="Geography"
            title="From Katy to Kingwood."
            intro="House calls for homebound patients across Harris, Fort Bend, Montgomery, Brazoria, and Galveston counties. Telehealth anywhere in Texas. Clinic in Katy."
          />
          <div className="mt-8 flex flex-wrap justify-start gap-2">
            {[
              'Houston',
              'Katy',
              'Sugar Land',
              'The Woodlands',
              'Pearland',
              'Cypress',
              'Spring',
              'Tomball',
              'League City',
              'Missouri City',
              'Friendswood',
              'Pasadena',
              'Humble',
              'Kingwood',
              'Stafford',
              'Conroe',
              'Galveston',
              'Fulshear',
              'Richmond',
              'Rosenberg',
            ].map((city) => (
              <Link
                key={city}
                href={`/service-areas/${city.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3 py-1.5 text-sm font-medium hover:bg-secondary hover:border-primary transition-colors"
              >
                <MapPin className="h-3.5 w-3.5 text-primary" /> {city}
              </Link>
            ))}
          </div>
          <Button asChild className="mt-8 font-bold" size="lg">
            <Link href="/service-areas">See all service areas <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>

      {/* ==================== FAQ ==================== */}
      <section id="faq" className="w-full py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <SectionHeading
            index="06"
            label="Questions"
            title="Answers, without the runaround."
            intro="The questions we hear most often from Houston patients."
          />
          <div className="mx-auto max-w-3xl">
            <EnhancedFaq faqData={generalFaq.slice(0, 12)} />
          </div>
          <div className="text-center mt-8">
            <Button asChild variant="outline" className="font-bold">
              <Link href="/contact">Still have a question? Ask us.</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ==================== FINAL CTA ==================== */}
      <section className="w-full py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="font-headline text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">
            Ready to <em className="italic">start?</em>
          </h2>
          <p className="mt-4 text-lg opacity-90">
            Same-day or next-day appointments for Ozempic, semaglutide, testosterone therapy, and more. Most insurance accepted. A real Houston clinician will pick up the phone.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild size="lg" variant="secondary" className="font-bold">
              <Link href="/contact">Book a visit <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="font-bold bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              <a href={`tel:${BRAND.phoneE164.replace('+', '')}`}>
                <Phone className="mr-2 h-5 w-5" /> {BRAND.phone}
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
