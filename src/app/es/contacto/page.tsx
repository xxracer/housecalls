import type { Metadata } from 'next';
import { Clock, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { ContactForm } from '@/components/contact-form';
import { BRAND } from '@/lib/brand-voice';
import { esPageMetadata } from '@/lib/i18n/es/seo';

export const metadata: Metadata = esPageMetadata({
  title: 'Contacto y citas',
  description:
    'Reserva una visita a domicilio, consulta de telesalud o cita en nuestra clínica. Citas el mismo día o al siguiente. Aceptamos la mayoría de seguros.',
  path: '/es/contacto',
  enPath: '/contact',
});

export default async function EsContactPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  return (
    <div className="bg-background">
      <section className="bg-secondary/50 py-16 md:py-20">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl">Reserva una visita</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            La mayoría de pacientes consigue cita el mismo día o al siguiente. Completa el formulario o llama; un
            clínico de Houston contesta el teléfono.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-5">
          <div className="md:col-span-2 space-y-6">
            <div className="rounded-none border bg-card p-6">
              <h2 className="font-headline text-xl font-bold">Contacto directo</h2>
              <div className="mt-4 space-y-3 text-sm">
                <a href={`tel:${BRAND.phoneE164.replace('+', '')}`} className="flex items-center gap-2 hover:text-primary">
                  <Phone className="h-4 w-4 text-primary" /> {BRAND.phone}
                </a>
                <a href={`mailto:${BRAND.email}`} className="flex items-center gap-2 hover:text-primary">
                  <Mail className="h-4 w-4 text-primary" /> {BRAND.email}
                </a>
                <div className="flex items-start gap-2 text-muted-foreground">
                  <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                  <span>{BRAND.clinic.street}<br />{BRAND.clinic.city}, {BRAND.clinic.region} {BRAND.clinic.postal}</span>
                </div>
                <div className="flex items-start gap-2 text-muted-foreground">
                  <Clock className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                  <span>Clínica: lun-jue 9:00-17:00, vie 9:00-12:00<br />Telesalud: mismo día o siguiente día</span>
                </div>
              </div>
            </div>
            <div className="rounded-none border bg-card p-6 text-sm text-muted-foreground">
              <p className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                Cumplimiento HIPAA. Para emergencias, llama al 911. No uses este formulario para una urgencia.
              </p>
            </div>
          </div>
          <div id="booking" className="scroll-mt-28 md:col-span-3">
            <ContactForm lang="es" initialService={service ?? ''} />
          </div>
        </div>
      </section>
    </div>
  );
}
