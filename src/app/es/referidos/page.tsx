import type { Metadata } from 'next';
import { Mail, Printer } from 'lucide-react';
import { esPageMetadata } from '@/lib/i18n/es/seo';
import { BRAND } from '@/lib/brand-voice';

export const metadata: Metadata = esPageMetadata({
  title: 'Referidos de proveedores',
  description:
    'Envía un paciente a Noble Health House Calls para visitas a domicilio, telesalud o clínica. Recibimos fax y correo seguro. Aceptamos la mayoría de seguros.',
  path: '/es/referidos',
  enPath: '/referrals',
});

export default function EsReferralsPage() {
  return (
    <div className="bg-background">
      <section className="bg-secondary/50 py-16 md:py-20">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl">Referidos de proveedores</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Para médicos, gestores de casos, planificadores de alta y agencias de salud en el hogar. Hacemos la transición
            fácil.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto grid max-w-4xl gap-4 px-4 md:grid-cols-2">
          <div className="rounded-none border bg-card p-6">
            <Mail className="h-6 w-6 text-primary" />
            <h2 className="mt-3 font-headline text-lg font-bold">Correo</h2>
            <p className="mt-1 text-sm text-muted-foreground">Envía el face sheet y laboratorios recientes:</p>
            <a href={`mailto:${BRAND.email}`} className="mt-2 inline-block font-semibold text-primary hover:underline">{BRAND.email}</a>
          </div>
          <div className="rounded-none border bg-card p-6">
            <Printer className="h-6 w-6 text-primary" />
            <h2 className="mt-3 font-headline text-lg font-bold">Fax</h2>
            <p className="mt-1 text-sm text-muted-foreground">Línea de fax compatible con HIPAA:</p>
            <a href="tel:8327724013" className="mt-2 inline-block font-semibold text-primary hover:underline">832-772-4013</a>
          </div>
        </div>
      </section>

      <section className="bg-secondary py-16">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="font-headline text-2xl font-bold">Qué incluir</h2>
          <ul className="mt-4 space-y-2 text-muted-foreground">
            {[
              'Hoja de datos del paciente (lo más importante)',
              'Laboratorios recientes (CBC, CMP, perfil lipídico) si están disponibles',
              'Notas de imágenes o especialistas, solo si son relevantes',
              'Método de contacto preferido del paciente',
              'Motivo del referido (TRT, GLP-1, cuidado primario, hospice, etc.)',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" /> {item}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
