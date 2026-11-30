import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { ArrowRight, Check, MapPin, Phone } from 'lucide-react';
import { citiesEs, cityBySlugEs } from '@/lib/i18n/es/cities';
import { servicesEs, serviceBySlugEs } from '@/lib/i18n/es/services';
import { esPageMetadata } from '@/lib/i18n/es/seo';
import { isIndexableCityService } from '@/lib/indexing';
import { JsonLd } from '@/components/json-ld';
import { serviceNode, faqPage, breadcrumbs } from '@/lib/schema';
import { BRAND } from '@/lib/brand-voice';
import { Button } from '@/components/ui/button';

type Props = { params: Promise<{ city: string; service: string }> };

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return citiesEs.flatMap((city) => servicesEs.map((service) => ({ city: city.slug, service: service.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: citySlug, service: serviceSlug } = await params;
  const city = cityBySlugEs[citySlug];
  const service = serviceBySlugEs[serviceSlug];
  if (!city || !service) return {};
  const label = service.shortTitle ?? service.title;
  return {
    ...esPageMetadata({
      title: `${label} en ${city.name}, TX`,
      description: city.metaDescription(label),
      path: `/es/areas-de-servicio/${city.slug}/${service.slug}`,
      enPath: `/service-areas/${city.slug}/${service.slug}`,
      image: service.image,
    }),
    robots: { index: isIndexableCityService(service.slug), follow: true },
  };
}

export default async function EsCityServicePage({ params }: Props) {
  const { city: citySlug, service: serviceSlug } = await params;
  const city = cityBySlugEs[citySlug];
  const service = serviceBySlugEs[serviceSlug];
  if (!city || !service) notFound();

  const url = `${BRAND.domain}/es/areas-de-servicio/${city.slug}/${service.slug}`;
  const schema = [
    serviceNode({
      name: `${service.title} en ${city.name}, TX`,
      description: service.summary,
      url,
      areaServed: [city.name],
    }),
    faqPage(service.faq.slice(0, 6)),
    breadcrumbs([
      { name: 'Inicio', url: `${BRAND.domain}/es` },
      { name: 'Áreas de servicio', url: `${BRAND.domain}/es/areas-de-servicio` },
      { name: city.name, url: `${BRAND.domain}/es/areas-de-servicio/${city.slug}` },
      { name: service.title, url },
    ]),
  ];

  return (
    <div className="bg-background">
      <JsonLd id={`es-cs-${city.slug}-${service.slug}`} data={schema} />

      <section className="bg-secondary/50">
        <div className="container mx-auto grid items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              <MapPin className="h-3.5 w-3.5" /> {city.name}, TX
            </p>
            <h1 className="mt-4 font-headline text-4xl font-extrabold tracking-tight sm:text-5xl">
              {service.title} en {city.name}
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">{service.pitch}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="font-bold">
                <Link href="/es/contacto">Reservar una visita <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="font-bold">
                <a href={`tel:${BRAND.phoneE164.replace('+', '')}`}>
                  <Phone className="mr-2 h-4 w-4" /> {BRAND.phone}
                </a>
              </Button>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-none">
            <Image src={service.image} alt={service.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto max-w-4xl space-y-5 px-4 text-lg text-muted-foreground">
          <h2 className="font-headline text-3xl font-bold text-foreground">{service.shortTitle ?? service.title} cerca de {city.name}</h2>
          {city.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>{service.summary}</p>
        </div>
      </section>

      <section className="bg-secondary py-16">
        <div className="container mx-auto max-w-4xl px-4">
          <h2 className="mb-6 text-center font-headline text-3xl font-bold">Qué incluye</h2>
          <ul className="grid gap-3 md:grid-cols-2">
            {service.benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3 rounded-none border bg-card p-4">
                <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="mb-8 text-center font-headline text-3xl font-bold">Preguntas frecuentes</h2>
          <div className="divide-y rounded-none border bg-card">
            {service.faq.slice(0, 6).map((item) => (
              <details key={item.question} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <span aria-hidden="true" className="text-primary transition-transform group-open:rotate-45">+</span>
                </summary>
                <div className="px-5 pb-5 text-muted-foreground">{item.answer}</div>
              </details>
            ))}
          </div>
          <p className="mt-6 text-center">
            <Link href={`/es/servicios/${service.slug}`} className="font-semibold text-primary hover:underline">
              Ver la guía completa de {service.shortTitle ?? service.title}
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
