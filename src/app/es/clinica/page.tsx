import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Car, Clock, MapPin, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { esPageMetadata } from '@/lib/i18n/es/seo';
import { BRAND } from '@/lib/brand-voice';

export const metadata: Metadata = esPageMetadata({
  title: 'Clínica en Katy',
  description:
    'Visita nuestra clínica en Katy, TX. Atención en persona para pérdida de peso, testosterona, terapia IV y cuidado primario. Aceptamos la mayoría de seguros.',
  path: '/es/clinica',
  enPath: '/clinic-visit',
});

export default function EsClinicPage() {
  return (
    <div className="bg-background">
      <section className="bg-secondary/50 py-16 md:py-20">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl">Clínica en Katy</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Nuestra clínica está en South Mason Road, cerca de I-10. La mayoría de pacientes llega desde Katy,
            Houston, Sugar Land, Cypress, Fulshear y Richmond. Estacionamiento gratis.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="font-bold">
              <Link href="/es/contacto">Reservar una visita <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="font-bold">
              <a href={`tel:${BRAND.phoneE164.replace('+', '')}`}><Phone className="mr-2 h-4 w-4" /> {BRAND.phone}</a>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto grid max-w-4xl gap-4 px-4 md:grid-cols-3">
          <div className="rounded-none border bg-card p-5">
            <MapPin className="h-6 w-6 text-primary" />
            <h2 className="mt-3 font-semibold">Dirección</h2>
            <p className="mt-1 text-sm text-muted-foreground">{BRAND.clinic.street}<br />{BRAND.clinic.city}, {BRAND.clinic.region} {BRAND.clinic.postal}</p>
          </div>
          <div className="rounded-none border bg-card p-5">
            <Clock className="h-6 w-6 text-primary" />
            <h2 className="mt-3 font-semibold">Horario</h2>
            <p className="mt-1 text-sm text-muted-foreground">Lunes a jueves: 9:00-17:00<br />Viernes: 9:00-12:00</p>
          </div>
          <div className="rounded-none border bg-card p-5">
            <Car className="h-6 w-6 text-primary" />
            <h2 className="mt-3 font-semibold">Estacionamiento</h2>
            <p className="mt-1 text-sm text-muted-foreground">Gratis, frente a la clínica. Sin sala de espera llena.</p>
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="h-[420px] w-full overflow-hidden rounded-none border">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3463.675431840548!2d-95.7530859!3d29.758105200000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86412744a7f3b26d%3A0x2f2a38ca1b003bcd!2sNoble%20Health%20House%20Calls!5e0!3m2!1ses!2sus!4v1755983875879!5m2!1ses!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Mapa de la clínica de ${BRAND.legalName} en Katy, TX`}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
