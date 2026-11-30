import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, CheckCircle2, Home, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { JsonLd } from '@/components/json-ld';
import { serviceNode, faqPage, breadcrumbs } from '@/lib/schema';
import { esPageMetadata } from '@/lib/i18n/es/seo';
import { BRAND } from '@/lib/brand-voice';

export const metadata: Metadata = esPageMetadata({
  title: 'Médico a domicilio en Houston',
  description:
    'Visitas a domicilio para pacientes con dificultad para salir de casa. Cuidado primario, transicional y seguimiento en Houston. Aceptamos la mayoría de seguros.',
  path: '/es/medico-a-domicilio-houston',
  enPath: '/house-call-doctor-houston',
});

const faq = [
  { question: '¿Qué es un médico a domicilio?', answer: 'Es un clínico con licencia en Texas que atiende en tu casa en lugar de una clínica. Hacemos examen, revisión de medicamentos, cuidado crónico, cuidado transicional y seguimiento para pacientes que no pueden salir fácilmente.' },
  { question: '¿Quién califica para una visita a domicilio?', answer: 'Pacientes con dificultad real para salir de casa por enfermedad, movilidad limitada, recuperación de cirugía o fragilidad. Si puedes trasladarte con seguridad, la telesalud o la clínica de Katy suelen ser más rápidas.' },
  { question: '¿Qué áreas cubren?', answer: 'Houston, Katy, Sugar Land, The Woodlands, Pearland, Cypress, Spring, Tomball, League City, Missouri City, Friendswood, Pasadena, Humble, Kingwood, Stafford, Conroe, Galveston, Fulshear, Richmond, Rosenberg y Baytown. Telesalud en todo Texas.' },
  { question: '¿Qué pasa durante la visita?', answer: 'El clínico revisa historia y medicamentos, hace el examen, toma signos vitales, ordena laboratorios si hace falta y actualiza el plan. La visita suele durar entre 45 y 60 minutos.' },
  { question: '¿Aceptan seguros?', answer: 'Aceptamos la mayoría de seguros. Verificamos tus beneficios antes de la visita y explicamos cualquier costo antes de empezar.' },
  { question: '¿Es para emergencias?', answer: 'No. Las visitas a domicilio son cuidado programado, no emergencias. Para dolor de pecho, dificultad para respirar, síntomas de derrame o lesión grave, llama al 911.' },
];

const steps = [
  { title: 'Cuéntanos del paciente', body: 'Llama o reserva en línea. Preguntamos por movilidad, medicamentos, seguro y el motivo de la visita.' },
  { title: 'Verificamos beneficios', body: 'Revisamos la cobertura y explicamos cualquier costo antes de agendar.' },
  { title: 'El clínico va a tu casa', body: 'Llega con el equipo necesario para el examen y coordina laboratorios si hace falta.' },
  { title: 'Seguimiento', body: 'Recibes un plan, cambios de medicamentos y seguimiento por teléfono, video u otra visita.' },
];

export default function EsHouseCallPage() {
  const url = `${BRAND.domain}/es/medico-a-domicilio-houston`;
  const schema = [
    serviceNode({ name: 'Médico a domicilio en Houston', description: 'Visitas médicas a domicilio para pacientes con dificultad para salir de casa en Greater Houston.', url, areaServed: ['Houston', 'Katy', 'Sugar Land', 'The Woodlands', 'Pearland'] }),
    faqPage(faq),
    breadcrumbs([{ name: 'Inicio', url: `${BRAND.domain}/es` }, { name: 'Médico a domicilio en Houston', url }]),
  ];

  return (
    <div className="bg-background">
      <JsonLd id="es-house-call-schema" data={schema} />
      <section className="bg-secondary/50">
        <div className="container mx-auto grid gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              <Home className="h-3.5 w-3.5" /> Greater Houston
            </p>
            <h1 className="mt-4 font-headline text-4xl font-extrabold tracking-tight sm:text-5xl">Médico a domicilio en Houston</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Un clínico con licencia en Texas va a tu casa para cuidado primario, cuidado transicional y
              seguimiento. Para pacientes con dificultad para salir de casa, de Katy a Kingwood.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="font-bold">
                <Link href="/es/contacto">Solicitar una visita <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="font-bold">
                <a href={`tel:${BRAND.phoneE164.replace('+', '')}`}><Phone className="mr-2 h-4 w-4" /> {BRAND.phone}</a>
              </Button>
            </div>
          </div>
          <div className="rounded-none border bg-card p-6">
            <h2 className="font-headline text-xl font-bold">Qué cubre una visita</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              {[
                'Historia, revisión de medicamentos y examen físico',
                'Signos vitales y control de condiciones crónicas',
                'Órdenes de laboratorio en Quest o LabCorp',
                'Recetas y ajustes de dosis',
                'Cuidado transicional después de una hospitalización',
                'Coordinación con familia, farmacia y home health',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" /> {item}</li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-muted-foreground">No es un servicio de emergencia. Para emergencias, llama al 911.</p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto max-w-4xl px-4">
          <h2 className="font-headline text-3xl font-bold">Cómo funciona</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-2">
            {steps.map((step, i) => (
              <li key={step.title} className="rounded-none border bg-card p-5">
                <span className="font-headline text-2xl font-extrabold text-primary">{i + 1}</span>
                <h3 className="mt-1 font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-secondary py-16">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="text-center font-headline text-3xl font-bold">Preguntas frecuentes</h2>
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

      <section className="bg-primary py-16 text-primary-foreground">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <h2 className="font-headline text-3xl font-extrabold sm:text-4xl">Solicita una visita</h2>
          <p className="mt-3 text-lg opacity-90">Dinos dónde está el paciente y qué necesita. Confirmamos elegibilidad y seguro antes de agendar.</p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" variant="secondary" className="font-bold"><Link href="/es/contacto">Reservar una visita <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
            <Button asChild size="lg" variant="outline" className="border-primary-foreground bg-transparent font-bold text-primary-foreground hover:bg-primary-foreground hover:text-primary"><a href={`tel:${BRAND.phoneE164.replace('+', '')}`}><Phone className="mr-2 h-4 w-4" /> {BRAND.phone}</a></Button>
          </div>
          <p className="mt-4 flex items-center justify-center gap-2 text-xs opacity-80"><ShieldCheck className="h-4 w-4" /> Cumplimiento HIPAA. Clínicos con licencia en Texas.</p>
        </div>
      </section>
    </div>
  );
}
