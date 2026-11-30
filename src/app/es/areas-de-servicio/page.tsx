import Link from 'next/link';
import type { Metadata } from 'next';
import { MapPin, Phone } from 'lucide-react';
import { citiesEs } from '@/lib/i18n/es/cities';
import { esPageMetadata } from '@/lib/i18n/es/seo';
import { BRAND } from '@/lib/brand-voice';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = esPageMetadata({
  title: 'Áreas de servicio en Houston',
  description:
    'Visitas a domicilio y telesalud en Houston, Katy, Sugar Land, The Woodlands, Pearland, Cypress, Spring, Tomball, League City. Aceptamos la mayoría de seguros.',
  path: '/es/areas-de-servicio',
  enPath: '/service-areas',
});

export default function EsAreasPage() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl">Áreas de servicio</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Visitas a domicilio para pacientes con dificultad para salir de casa, telesalud en todo Texas y una
          clínica en Katy.
        </p>
      </div>
      <div className="mx-auto mt-12 grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {citiesEs.map((city) => (
          <Link
            key={city.slug}
            href={`/es/areas-de-servicio/${city.slug}`}
            className="rounded-none border bg-card p-5 transition-colors hover:border-primary hover:bg-secondary"
          >
            <h2 className="flex items-center gap-2 font-headline text-lg font-bold">
              <MapPin className="h-4 w-4 text-primary" /> {city.name}, TX
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">{city.shortHook}</p>
          </Link>
        ))}
      </div>
      <div className="mt-12 text-center">
        <Button asChild size="lg" className="font-bold">
          <a href={`tel:${BRAND.phoneE164.replace('+', '')}`}>
            <Phone className="mr-2 h-4 w-4" /> {BRAND.phone}
          </a>
        </Button>
      </div>
    </div>
  );
}
