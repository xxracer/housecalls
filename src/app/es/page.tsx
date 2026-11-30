import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle2, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { JsonLd } from '@/components/json-ld';
import { faqPage } from '@/lib/schema';
import { servicesEs } from '@/lib/i18n/es/services';
import { citiesEs } from '@/lib/i18n/es/cities';
import { generalFaqEs } from '@/lib/i18n/es/ui';
import { esPageMetadata } from '@/lib/i18n/es/seo';
import { BRAND } from '@/lib/brand-voice';
import { HoustonMap } from '@/components/houston-map';
import { CityMarquee } from '@/components/city-marquee';
import { ServiceIndex } from '@/components/service-index';
import { SectionHeading } from '@/components/section-heading';
import { HeroServiceCarousel } from '@/components/hero-service-carousel';
import type { Metadata } from 'next';

export const metadata: Metadata = esPageMetadata({
  title: 'Visitas médicas a domicilio en Houston',
  description:
    'Visitas a domicilio, telesalud y una clínica en Katy. Pérdida de peso, testosterona, terapia IV y cuidado primario. Aceptamos la mayoría de seguros.',
  path: '/es',
  enPath: '/',
});

const featured = ['ozempic', 'testosterone-therapy', 'remote-patient-monitoring'];

export default function EsHomePage() {
  const faq = generalFaqEs.slice(0, 12);
  return (
    <div className="flex flex-col items-center">
      <JsonLd id="es-home-faq" data={faqPage(faq)} />

      <section className="relative w-full overflow-hidden bg-secondary/50">
        <HoustonMap className="pointer-events-none absolute -right-24 top-0 h-full w-[620px] text-primary/15" />
                <HeroServiceCarousel lang="es" />
      </section>

      <CityMarquee />

      <section className="w-full py-16 md:py-24">
        <div className="container mx-auto px-4">
          <SectionHeading
            index="01"
            label="Programas"
            title="Cinco programas. Un equipo clínico."
            intro="Pérdida de peso, salud masculina, terapia IV, cuidado primario y transicional, y monitoreo remoto — en casa, por video o en Katy."
            centered
          />
          <ServiceIndex lang="es" />
        </div>
      </section>

      <section className="w-full bg-secondary py-16 md:py-20">
        <div className="container mx-auto grid gap-8 px-4 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Visitas a domicilio</p>
            <h2 className="mt-2 font-headline text-4xl font-semibold leading-[0.98] tracking-[-0.03em] sm:text-5xl">El cuidado va a tu casa.</h2>
            <p className="mt-3 text-lg text-muted-foreground">
              Para pacientes que no pueden salir de casa por enfermedad, movilidad o recuperación. El clínico
              revisa historia y medicamentos, hace el examen, ordena laboratorios y coordina el seguimiento.
            </p>
            <Button asChild className="mt-5 font-bold">
              <Link href="/es/medico-a-domicilio-houston">Cómo funcionan las visitas <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
          <div className="rounded-none border bg-card p-6">
            <h3 className="font-headline text-xl font-bold">Noble Connect</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Monitoreo remoto para pacientes establecidos: el clínico instala los dispositivos en una visita y
              revisa las tendencias entre visitas. No es un servicio de emergencia.
            </p>
            <Button asChild variant="outline" className="mt-4 font-bold">
              <Link href="/es/servicios/remote-patient-monitoring">Ver Noble Connect</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="w-full py-16">
        <div className="container mx-auto px-4">
          <SectionHeading
            index="02"
            label="Geografía"
            title="De Katy a Kingwood."
            intro="Visitas a domicilio en los condados de Harris, Fort Bend, Montgomery, Brazoria y Galveston. Telesalud en todo Texas. Clínica en Katy."
            centered
          />
          <div className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-2">
            {citiesEs.map((city) => (
              <Link
                key={city.slug}
                href={`/es/areas-de-servicio/${city.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3 py-1.5 text-sm font-medium transition-colors hover:border-primary hover:bg-secondary"
              >
                <MapPin className="h-3.5 w-3.5 text-primary" /> {city.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-secondary py-16">
        <div className="container mx-auto max-w-3xl px-4">
          <SectionHeading
            index="03"
            label="Preguntas"
            title="Respuestas claras, sin rodeos."
            intro="Las preguntas que más escuchamos de pacientes en Houston."
            centered
          />
          <div className="mt-8 divide-y rounded-none border bg-card">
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

      <section className="w-full bg-primary py-16 text-primary-foreground">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <h2 className="font-headline text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">¿Empezamos?</h2>
          <p className="mt-4 text-lg opacity-90">
            Citas el mismo día o al siguiente. Aceptamos la mayoría de seguros. Un clínico de Houston contesta el
            teléfono.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" variant="secondary" className="font-bold">
              <Link href="/es/contacto">Reservar una visita <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary-foreground bg-transparent font-bold text-primary-foreground hover:bg-primary-foreground hover:text-primary">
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
