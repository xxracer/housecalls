import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { cities, cityBySlug } from '@/lib/cities';
import { services } from '@/lib/data';
import { BRAND } from '@/lib/brand-voice';
import { Button } from '@/components/ui/button';
import { ServiceCatalog } from '@/components/service-catalog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { JsonLd } from '@/components/json-ld';
import { medicalWebPage, breadcrumbs } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

type Params = { city: string };
type Props = { params: Promise<Params> };

export const dynamic = 'force-static';
export const revalidate = false;
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return cities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: citySlug } = await params;
  const city = cityBySlug[citySlug];
  if (!city) return {};
  return pageMetadata({
    title: `House Calls in ${city.name}, TX`,
    description: city.metaDescription('House calls'),
    path: `/service-areas/${city.slug}`,
    esPath: `/es/areas-de-servicio/${city.slug}`,
  });
}

export default async function CityHubPage({ params }: Props) {
  const { city: citySlug } = await params;
  const city = cityBySlug[citySlug];
  if (!city) notFound();

  const otherCities = cities.filter((c) => c.slug !== city.slug);
  const pageUrl = `${BRAND.domain}/service-areas/${city.slug}`;
  const schema = [
    medicalWebPage({
      name: `Healthcare in ${city.name}, TX`,
      url: pageUrl,
      description: city.metaDescription('House call'),
    }),
    breadcrumbs([
      { name: 'Home', url: BRAND.domain },
      { name: 'Service Areas', url: `${BRAND.domain}/service-areas` },
      { name: city.name, url: pageUrl },
    ]),
  ];

  return (
    <div className="bg-background">
      <JsonLd id={`city-schema-${city.slug}`} data={schema} />
        <section className="bg-primary/5">
          <div className="container mx-auto px-4 py-16 md:py-20 text-center max-w-4xl">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-background px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              <MapPin className="h-3.5 w-3.5" />
              {city.name}, TX &middot; {city.region} County
            </p>
            <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl">
              Healthcare in {city.name}, TX
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">{city.shortHook}</p>
            <p className="mt-3 text-base text-muted-foreground max-w-2xl mx-auto">
              {city.countyLine}. {city.serviceModes.inHome === 'homebound' && <>In-home visits for homebound patients. </>}
              {city.serviceModes.clinic && 'Clinic in nearby Katy. '}
              {city.serviceModes.telehealth && 'Telehealth available anywhere in Texas.'}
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
          <div className="container mx-auto max-w-4xl px-4 space-y-5 text-lg text-muted-foreground">
            <h2 className="font-headline text-3xl font-bold text-foreground">About care in {city.name}</h2>
            {city.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>

        <section className="bg-secondary py-16">
          <div className="container mx-auto px-4">
            <h2 className="font-headline text-3xl font-bold text-center mb-3">
              Services available in {city.name}
            </h2>
            <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">
              Click into any service to see local details for {city.name} — what's included, FAQs, and how to book.
            </p>
            <ServiceCatalog lang="en" citySlug={city.slug} />
          </div>
        </section>

        <section className="bg-secondary py-12">
          <div className="container mx-auto max-w-4xl px-4 text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Noble Connect</p>
            <h2 className="mt-2 font-headline text-2xl font-bold">
              Monitoring between visits in {city.name}
            </h2>
            <p className="mt-3 text-muted-foreground">
              For established patients who need closer follow-up, a clinician sets up connected devices during a
              home visit and reviews the trends between visits. Most insurance accepted.
            </p>
            <Button asChild className="mt-5 font-bold">
              <Link href="/services/remote-patient-monitoring">
                See Noble Connect <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-2xl font-bold mb-6">We also serve</h2>
            <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
              {otherCities.map((c) => (
                <Button key={c.slug} asChild variant="outline" size="sm">
                  <Link href={`/service-areas/${c.slug}`}>
                    <MapPin className="mr-1.5 h-3.5 w-3.5" /> {c.name}
                  </Link>
                </Button>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-primary text-primary-foreground py-16">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h2 className="font-headline text-3xl sm:text-4xl font-bold">
              Ready to book your {city.name} visit?
            </h2>
            <p className="mt-3 text-lg opacity-90">
              Same-day or next-day appointments. Most insurance accepted.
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
            <p className="mt-6 flex items-center justify-center gap-2 text-xs opacity-90">
              <ShieldCheck className="h-4 w-4" /> HIPAA-compliant &middot; Texas-licensed
            </p>
          </div>
        </section>
    </div>
  );
}
