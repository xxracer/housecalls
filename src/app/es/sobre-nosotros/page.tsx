import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Award, Heart, Stethoscope } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { esPageMetadata } from '@/lib/i18n/es/seo';
import { providers } from '@/lib/data';

export const metadata: Metadata = esPageMetadata({
  title: 'Sobre nuestros clínicos en Houston',
  description:
    'Conoce al equipo de Noble Health House Calls: enfermeras con licencia en Texas, supervisión médica y una práctica alrededor de visitas a domicilio y telesalud.',
  path: '/es/sobre-nosotros',
  enPath: '/about',
});

const roles: Record<string, string> = {
  'Jessica Ives': 'Enfermera de práctica familiar — salud masculina, pérdida de peso y cuidado primario',
  'Vianney Uzoma': 'Enfermera de práctica familiar y salud mental — clínica supervisora',
};

export default function EsAboutPage() {
  return (
    <div className="bg-background">
      <section className="bg-secondary/50 py-16 md:py-24">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl">Sobre nosotros</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Noble Health House Calls nació en Katy con una idea simple: la atención médica debería llegar a donde
            está el paciente, no al revés. Hacemos visitas a domicilio para pacientes con dificultad para salir,
            telesalud en todo Texas y atención en nuestra clínica de Katy.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto grid max-w-4xl gap-4 px-4 md:grid-cols-3">
          {[
            { icon: Stethoscope, title: 'Un clínico, no un centro de llamadas', body: 'Ves al mismo clínico en cada visita. Conoce tu historia y tu plan.' },
            { icon: Heart, title: 'Cuidado con seguimiento', body: 'No desaparecemos después de la receta. Ajustamos dosis y respondemos.' },
            { icon: Award, title: 'Reconocidos en Katy', body: 'Best of Katy — Best Health Clinic. Una práctica local, no una franquicia.' },
          ].map((item) => (
            <div key={item.title} className="rounded-none border bg-card p-5">
              <item.icon className="h-6 w-6 text-primary" />
              <h2 className="mt-3 font-headline text-lg font-bold">{item.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary py-16">
        <div className="container mx-auto max-w-4xl px-4">
          <h2 className="text-center font-headline text-3xl font-bold">Quién te atiende</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {providers.map((provider) => (
              <div key={provider.name} className="rounded-none border bg-card p-6">
                <h3 className="font-headline text-xl font-bold">{provider.name}, {provider.credentials}</h3>
                <p className="mt-1 text-sm font-semibold text-primary">{roles[provider.name] ?? provider.role}</p>
                <p className="mt-3 text-sm text-muted-foreground">
                  Atención con licencia en Texas y supervisión médica. Consultas en la clínica de Katy, telesalud y
                  visitas a domicilio según elegibilidad.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 text-center">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="font-headline text-3xl font-bold">¿Quieres conocernos?</h2>
          <p className="mt-3 text-lg text-muted-foreground">Reserva una visita o llámanos. Aceptamos la mayoría de seguros.</p>
          <Button asChild size="lg" className="mt-6 font-bold">
            <Link href="/es/contacto">Reservar una visita <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
