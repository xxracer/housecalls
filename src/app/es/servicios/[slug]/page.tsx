import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Check, Phone, ShieldCheck } from 'lucide-react';
import { servicesEs } from '@/lib/i18n/es/services';
import { serviceSeoDescriptionEs, esPageMetadata } from '@/lib/i18n/es/seo';
import { serviceBySlugEs } from '@/lib/i18n/es/services';
import { JsonLd } from '@/components/json-ld';
import { serviceNode, faqPage, breadcrumbs } from '@/lib/schema';
import { longDescriptionToHtml } from '@/lib/markdown';
import { BRAND } from '@/lib/brand-voice';
import { Button } from '@/components/ui/button';

type Props = { params: Promise<{ slug: string }> };

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return servicesEs.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceBySlugEs[slug];
  if (!service) return { title: 'Servicio no encontrado' };
  return esPageMetadata({
    title: `${service.shortTitle ?? service.title} en Houston`,
    description: serviceSeoDescriptionEs[service.slug],
    path: `/es/servicios/${service.slug}`,
    enPath: `/services/${service.slug}`,
    image: service.image,
  });
}

export default async function EsServicePage({ params }: Props) {
  const { slug } = await params;
  const service = serviceBySlugEs[slug];
  if (!service) notFound();

  const url = `${BRAND.domain}/es/servicios/${service.slug}`;
  const schema: unknown[] = [
    serviceNode({
      name: `${service.title} en Houston`,
      description: service.summary,
      url,
      areaServed: ['Houston', 'Katy', 'Sugar Land', 'The Woodlands', 'Pearland'],
    }),
    faqPage(service.faq),
    breadcrumbs([
      { name: 'Inicio', url: `${BRAND.domain}/es` },
      { name: 'Servicios', url: `${BRAND.domain}/es/servicios` },
      { name: service.title, url },
    ]),
  ];

  if (service.slug === 'remote-patient-monitoring') {
    schema.push({
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: 'Cómo funciona Noble Connect',
      step: [
        { '@type': 'HowToStep', position: 1, name: 'Instalación en una visita', text: 'Un clínico lleva los dispositivos, los configura y le enseña a usarlos.' },
        { '@type': 'HowToStep', position: 2, name: 'Lecturas diarias en casa', text: 'Usted toma una lectura breve como parte de su rutina y los datos se transmiten de forma segura.' },
        { '@type': 'HowToStep', position: 3, name: 'Revisión y escalamiento', text: 'Su equipo clínico revisa las tendencias y lo llama o agenda otra visita si algo cambia.' },
      ],
    });
  }

  return (
    <div className="bg-background">
      <JsonLd id={`es-svc-${service.slug}`} data={schema} />

      <section className="bg-secondary/50">
        <div className="container mx-auto grid items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-20">
          <div>
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.24em] text-primary">Program</p>
                <h1 className="font-headline text-[clamp(2.4rem,5.4vw,4.6rem)] font-semibold leading-[0.95] tracking-[-0.03em]">{service.title}</h1>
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
            <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-primary" />
              Enfermera con licencia en Texas · Supervisión médica · Cumplimiento HIPAA
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-none">
            <Image src={service.image} alt={service.alt} fill className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw" priority />
          </div>
        </div>
      </section>

      <section className="border-y bg-background py-10">
        <div className="container mx-auto max-w-3xl px-4">
          <p className="text-xl leading-relaxed text-foreground">{service.summary}</p>
          <p className="mt-4 text-xs text-muted-foreground">
            Revisado por el equipo clínico de Noble Health · Última revisión: noviembre de 2026
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto max-w-3xl px-4">
          <div className="prose prose-lg max-w-none font-serif prose-headings:font-headline prose-headings:text-foreground prose-headings:tracking-tight prose-p:text-foreground/80 prose-p:leading-8 prose-p:my-5 prose-h2:mt-12 prose-h2:mb-4 prose-h2:text-3xl prose-h3:mt-8 prose-h3:text-xl prose-strong:text-foreground prose-li:text-foreground/80 prose-li:leading-7">
            <div dangerouslySetInnerHTML={{ __html: longDescriptionToHtml(service.longDescription) }} />
          </div>
        </div>
      </section>

      <section className="bg-secondary py-16">
        <div className="container mx-auto max-w-4xl px-4">
          <h2 className="mb-6 text-center font-headline text-3xl font-bold">Qué incluye</h2>
          <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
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
          <h2 className="mb-6 font-headline text-3xl font-bold">¿Es para ti?</h2>
          <ul className="space-y-3">
            {service.whoIsThisFor.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-secondary py-16">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="mb-8 text-center font-headline text-3xl font-bold">Preguntas frecuentes</h2>
          <div className="divide-y rounded-none border bg-card">
            {service.faq.map((item) => (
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
          <h2 className="font-headline text-3xl font-extrabold sm:text-4xl">¿Empezamos?</h2>
          <p className="mt-3 text-lg opacity-90">Citas el mismo día o al siguiente. Aceptamos la mayoría de seguros.</p>
          <Button asChild size="lg" variant="secondary" className="mt-6 font-bold">
            <Link href="/es/contacto">Reservar una visita <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
