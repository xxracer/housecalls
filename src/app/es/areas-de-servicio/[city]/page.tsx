import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { citiesEs, cityBySlugEs } from '@/lib/i18n/es/cities';
import { servicesEs } from '@/lib/i18n/es/services';
import { esPageMetadata } from '@/lib/i18n/es/seo';
import { neighborhoodToCity } from '@/lib/neighborhoods';
import { JsonLd } from '@/components/json-ld';
import { medicalWebPage, breadcrumbs } from '@/lib/schema';
import { BRAND } from '@/lib/brand-voice';
import { Button } from '@/components/ui/button';
import { ServiceCatalog } from '@/components/service-catalog';

type Props = { params: Promise<{ city: string }> };

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return citiesEs.map((city) => ({ city: city.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: citySlug } = await params;
  const city = cityBySlugEs[citySlug];
  if (!city) return {};
  return esPageMetadata({
    title: `Visitas a domicilio en ${city.name}, TX`,
    description: city.metaDescription('Atención médica'),
    path: `/es/areas-de-servicio/${city.slug}`,
    enPath: `/service-areas/${city.slug}`,
  });
}

export default async function EsCityPage({ params }: Props) {
  const { city: citySlug } = await params;
  const city = cityBySlugEs[citySlug];
  if (!city) notFound();

  const url = `${BRAND.domain}/es/areas-de-servicio/${city.slug}`;
  const schema = [
    medicalWebPage({
      name: `Atención médica en ${city.name}, TX`,
      url,
      description: city.metaDescription('Atención médica'),
    }),
    breadcrumbs([
      { name: 'Inicio', url: `${BRAND.domain}/es` },
      { name: 'Áreas de servicio', url: `${BRAND.domain}/es/areas-de-servicio` },
      { name: city.name, url },
    ]),
  ];

  return (
    <div className="bg-background">
      <JsonLd id={`es-city-${city.slug}`} data={schema} />

      <section className="bg-secondary/50">
        <div className="container mx-auto max-w-4xl px-4 py-16 text-center md:py-20">
          <p className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            <MapPin className="h-3.5 w-3.5" /> {city.name}, TX · Condado de {city.region}
          </p>
          <h1 className="mt-4 font-headline text-4xl font-extrabold tracking-tight sm:text-5xl">
            Atención médica en {city.name}, TX
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">{city.shortHook}</p>
          <p className="mx-auto mt-3 max-w-2xl text-base text-muted-foreground">{city.countyLine}.</p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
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
      </section>

      <section className="py-16">
        <div className="container mx-auto max-w-4xl space-y-5 px-4 text-lg text-muted-foreground">
          <h2 className="font-headline text-3xl font-bold text-foreground">Cómo es la atención en {city.name}</h2>
          {city.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="bg-secondary py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center font-headline text-3xl font-bold">Servicios en {city.name}</h2>
          <ServiceCatalog lang="es" citySlug={city.slug} />
        </div>
      </section>

      <section className="bg-secondary py-12">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">Noble Connect</p>
          <h2 className="mt-2 font-headline text-2xl font-bold">Monitoreo entre visitas en {city.name}</h2>
          <p className="mt-3 text-muted-foreground">
            Para pacientes establecidos que necesitan un seguimiento más cercano, un clínico instala los
            dispositivos durante una visita y revisa las tendencias entre visitas. Aceptamos la mayoría de seguros.
          </p>
          <Button asChild className="mt-5 font-bold">
            <Link href="/es/servicios/remote-patient-monitoring">Ver Noble Connect <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <h2 className="font-headline text-2xl font-bold">También servimos</h2>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {city.nearby.map((nearby) => (
              <Link
                key={nearby}
                href={`/es/areas-de-servicio/${neighborhoodToCity[nearby] ?? city.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3 py-1.5 text-sm hover:border-primary"
              >
                <MapPin className="h-3.5 w-3.5 text-primary" /> {nearby}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
