import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { servicesEs } from '@/lib/i18n/es/services';
import { esPageMetadata } from '@/lib/i18n/es/seo';
import { ServiceCatalog } from '@/components/service-catalog';

export const metadata: Metadata = esPageMetadata({
  title: 'Servicios en Houston y Katy',
  description:
    'Pérdida de peso, testosterona, terapia IV, cuidado primario y telesalud en Houston. Visitas a domicilio o clínica en Katy. Aceptamos la mayoría de seguros.',
  path: '/es/servicios',
  enPath: '/services',
});

export default function EsServicesPage() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl">Servicios</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Programas médicos con seguimiento real, en casa, por video o en nuestra clínica de Katy. Aceptamos la
          mayoría de seguros.
        </p>
      </div>
      <section className="mx-auto mt-12 flex max-w-6xl flex-col justify-between gap-4 rounded-none border bg-primary/5 p-6 md:flex-row md:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">Noble Connect</p>
          <h2 className="mt-1 font-headline text-2xl font-bold">Monitoreo remoto de pacientes</h2>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            Un clínico instala los dispositivos durante una visita a domicilio y revisa las tendencias entre
            visitas. Para pacientes establecidos que necesitan un seguimiento más cercano.
          </p>
        </div>
        <Link
          href="/es/servicios/remote-patient-monitoring"
          className="inline-flex items-center gap-1 rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground"
        >
          Ver Noble Connect <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      <div className="mx-auto mt-8 max-w-6xl">
        <ServiceCatalog lang="es" />
      </div>
    </div>
  );
}
