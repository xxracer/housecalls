import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { cities, cityBySlug } from '@/lib/cities';
import { siblingCities, neighborhoodToCity } from '@/lib/neighborhoods';
import { services, serviceBySlug, type Service } from '@/lib/data';
import { BRAND } from '@/lib/brand-voice';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, ArrowRight, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { EnhancedFaq } from '@/components/enhanced-faq';
import { JsonLd } from '@/components/json-ld';
import { serviceNode, faqPage, breadcrumbs } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';
import { cityServiceRobots } from '@/lib/indexing';

type Params = { city: string; service: string };
type Props = { params: Promise<Params> };

export const dynamic = 'force-static';
export const revalidate = false;
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return cities.flatMap((c) => services.map((s) => ({ city: c.slug, service: s.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: citySlug, service: serviceSlug } = await params;
  const city = cityBySlug[citySlug];
  const service = serviceBySlug[serviceSlug];
  if (!city || !service) return {};
  const label = service.shortTitle ?? service.title;
  return {
    ...pageMetadata({
      title: `${label} in ${city.name}, TX`,
      description: city.metaDescription(label),
      path: `/service-areas/${city.slug}/${service.slug}`,
      esPath: `/es/areas-de-servicio/${city.slug}/${service.slug}`,
      image: service.image,
    }),
    robots: cityServiceRobots(service.slug),
  };
}

export default async function CityServicePage({ params }: Props) {
  const { city: citySlug, service: serviceSlug } = await params;
  const city = cityBySlug[citySlug];
  const service = serviceBySlug[serviceSlug];
  if (!city || !service) notFound();

  const pageUrl = `${BRAND.domain}/service-areas/${city.slug}/${service.slug}`;
  const schema = [
    serviceNode({
      name: `${service.title} in ${city.name}, TX`,
      description: service.summary,
      url: pageUrl,
      areaServed: [city.name],
    }),
    faqPage(service.faq.slice(0, 6)),
    breadcrumbs([
      { name: 'Home', url: BRAND.domain },
      { name: 'Service Areas', url: `${BRAND.domain}/service-areas` },
      { name: city.name, url: `${BRAND.domain}/service-areas/${city.slug}` },
      { name: service.title, url: pageUrl },
    ]),
  ];

  const siblings = siblingCities(city.slug, 6);

  return (
    <div className="bg-background">
      <JsonLd id={`cs-schema-${city.slug}-${service.slug}`} data={schema} />

        <nav aria-label="Breadcrumb" className="container mx-auto px-4 pt-6 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-primary">Home</Link>
          {' / '}
          <Link href="/service-areas" className="hover:text-primary">Service Areas</Link>
          {' / '}
          <Link href={`/service-areas/${city.slug}`} className="hover:text-primary">{city.name}</Link>
          {' / '}
          <span>{service.shortTitle ?? service.title}</span>
        </nav>

        {/* Hero */}
        <section className="bg-primary/5">
          <div className="container mx-auto px-4 py-16 md:py-20">
            <div className="grid items-center gap-10 md:grid-cols-2">
              <div>
                <p className="mb-2 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-background px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                  <MapPin className="h-3.5 w-3.5" />
                  {city.name}, TX
                </p>
                <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl">
                  {service.title} in {city.name}
                </h1>
                <p className="mt-3 text-lg text-muted-foreground">{city.shortHook}</p>
                <p className="mt-4 max-w-xl text-base text-muted-foreground">
                  {service.summary}
                </p>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <Button asChild size="lg" className="font-bold">
                    <Link href="/contact">Book a visit <ArrowRight className="ml-2 h-4 w-4" /></Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="font-bold">
                    <a href={`tel:${BRAND.phoneE164.replace('+', '')}`}>
                      <Phone className="mr-2 h-4 w-4" /> {BRAND.phone}
                    </a>
                  </Button>
                </div>
                <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  HIPAA-compliant &middot; Texas-licensed NP & physician supervised &middot; Most insurance accepted
                </p>
                <Link href={`/services/${service.slug}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                  See the full {service.shortTitle ?? service.title} program <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-none shadow-xl">
                <Image
                  src={service.image}
                  alt={`${service.title} in ${city.name}, TX at ${BRAND.legalName}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </section>

        {/* City-specific copy */}
        <section className="py-16">
          <div className="container mx-auto max-w-4xl px-4 space-y-5 text-lg text-muted-foreground">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground">
              {service.title} near {city.name}
            </h2>
            {city.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <p>
              Most {city.name} patients start with a {service.modes.telehealth ? '30-minute telehealth visit' : 'visit at our Katy clinic'}. We {service.modes.telehealth ? 'order labs at a local Quest or LabCorp and ship medications directly to your home' : 'do labs and a full exam at the clinic'}.{' '}
              {service.modes.inHome === 'homebound' && (
                <>For homebound patients, we can also come to your home in {city.name}.</>
              )}
            </p>
          </div>
        </section>

        {/* Service benefits */}
        <section className="bg-secondary py-16">
          <div className="container mx-auto px-4">
            <h2 className="font-headline text-3xl font-bold text-center mb-10">
              What's included with our {service.shortTitle ?? service.title} program
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
              {service.benefits.map((b) => (
                <div key={b} className="flex items-start gap-3 bg-card rounded-none p-4 border">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-base text-foreground">{b}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Who is this for */}
        <section className="py-16">
          <div className="container mx-auto max-w-4xl px-4">
            <h2 className="font-headline text-3xl font-bold mb-6">Is this right for you?</h2>
            <ul className="space-y-3">
              {service.whoIsThisFor.map((w) => (
                <li key={w} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-base">{w}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Service mode explainer */}
        <section className="bg-primary/5 py-16">
          <div className="container mx-auto max-w-4xl px-4">
            <h2 className="font-headline text-3xl font-bold mb-6">
              How we serve patients in {city.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <ServiceModeCard
                title="Telehealth"
                body={`Video visit from anywhere in Texas. Most ${city.name} patients do their first visit on telehealth.`}
                available={service.modes.telehealth}
              />
              <ServiceModeCard
                title="Clinic in Katy"
                body="1618 S Mason Rd, Katy, TX 77450. 20-60 minutes from most Houston neighborhoods."
                available={service.modes.clinic}
              />
              <ServiceModeCard
                title="In-home visit"
                body={service.modes.inHome === 'homebound'
                  ? `Available for homebound patients in ${city.name} and surrounding areas.`
                  : service.modes.inHome === 'yes'
                    ? `Available in your home anywhere in Greater Houston.`
                    : 'Not typically offered for this service — telehealth and clinic cover everything.'}
                available={service.modes.inHome !== 'no'}
              />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16">
          <div className="container mx-auto max-w-3xl px-4">
            <h2 className="font-headline text-3xl font-bold text-center mb-8">
              {service.title} in {city.name} — FAQ
            </h2>
            <EnhancedFaq faqData={service.faq.slice(0, 6)} />
          </div>
        </section>

        {/* All services in this city */}
        <section className="py-12">
          <div className="container mx-auto max-w-4xl px-4">
            <h2 className="font-headline text-2xl font-bold mb-4">All services in {city.name}</h2>
            <div className="grid gap-2 sm:grid-cols-2">
              {services.filter((s) => s.slug !== service.slug).map((s) => (
                <Link
                  key={s.slug}
                  href={`/service-areas/${city.slug}/${s.slug}`}
                  className="flex items-center justify-between rounded-none border bg-card px-4 py-3 text-sm font-medium hover:border-primary"
                >
                  {s.shortTitle ?? s.title}
                  <ArrowRight className="h-4 w-4 text-primary" />
                </Link>
              ))}
            </div>
            <Link href={`/service-areas/${city.slug}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
              See all care in {city.name} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        {/* Cross-links: nearby cities */}
        <section className="bg-secondary py-16">
          <div className="container mx-auto px-4">
            <h2 className="font-headline text-2xl font-bold text-center mb-2">
              We also serve {city.name}'s neighbors
            </h2>
            <p className="text-center text-muted-foreground mb-8">
              Patients in {city.name} often visit us from these nearby areas:
            </p>
            <div className="flex flex-wrap justify-center gap-2 max-w-3xl mx-auto">
              {city.nearby.map((n) => (
                <Link
                  key={n}
                  href={`/service-areas/${neighborhoodToCity[n] ?? city.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1.5 text-sm font-medium hover:border-primary hover:bg-secondary"
                >
                  <MapPin className="h-3.5 w-3.5 text-primary" /> {n}
                </Link>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {siblings.map((c2) => (
                <Button key={c2.slug} asChild variant="outline" size="sm">
                  <Link href={`/service-areas/${c2.slug}/${service.slug}`}>
                    {service.shortTitle ?? service.title} in {c2.name}
                  </Link>
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-16 md:py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h2 className="font-headline text-3xl sm:text-4xl font-bold">
              Ready to start {service.title.toLowerCase()} in {city.name}?
            </h2>
            <p className="mt-3 text-lg opacity-90">
              Same-day or next-day appointments. Most insurance accepted. Real clinician, real follow-up.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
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

function ServiceModeCard({ title, body, available }: { title: string; body: string; available: boolean }) {
  return (
    <div className="rounded-none border bg-card p-5">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-headline text-lg font-bold">{title}</h3>
        {available ? (
          <span className="text-xs font-semibold text-primary">Available</span>
        ) : (
          <span className="text-xs font-semibold text-muted-foreground">N/A</span>
        )}
      </div>
      <p className="text-sm text-muted-foreground">{body}</p>
    </div>
  );
}
