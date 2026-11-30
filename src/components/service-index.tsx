import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { SERVICE_GROUPS } from '@/lib/service-groups';
import { serviceBySlug } from '@/lib/data';
import { serviceBySlugEs } from '@/lib/i18n/es/services';
import { HERO_IMAGES, SECTION_IMAGES } from '@/lib/site-images';

const DISPLAY_LABELS: Record<string, { en: string; es: string }> = {
  ozempic: { en: 'Medical Weight Loss Programs', es: 'Programas médicos de pérdida de peso' },
  'weight-loss-injections': { en: 'Weight-Loss Shots', es: 'Inyecciones para bajar de peso' },
  'testosterone-therapy': { en: 'Testosterone Therapy', es: 'Terapia de testosterona' },
  'mens-health': { en: "Men's Health", es: 'Salud masculina' },
  'iv-therapy': { en: 'IV Therapy', es: 'Terapia IV' },
  'primary-care': { en: 'Primary Care', es: 'Cuidado primario' },
  'transitional-care': { en: 'Home Health Coordination of Care', es: 'Coordinación de cuidado en el hogar' },
  telehealth: { en: 'Telehealth / Virtual Visits', es: 'Telesalud / visitas virtuales' },
  'remote-patient-monitoring': { en: 'Noble Connect (RPM)', es: 'Noble Connect (monitoreo remoto)' },
};

export function ServiceIndex({
  lang = 'en',
  citySlug,
}: {
  lang?: 'en' | 'es';
  citySlug?: string;
}) {
  const es = lang === 'es';
  const services = es ? serviceBySlugEs : serviceBySlug;
  const hrefFor = (slug: string) => {
    if (citySlug) {
      return es
        ? `/es/areas-de-servicio/${citySlug}/${slug}`
        : `/service-areas/${citySlug}/${slug}`;
    }
    return es ? `/es/servicios/${slug}` : `/services/${slug}`;
  };

  return (
    <div className="border-t border-border">
      {SERVICE_GROUPS.map((group, index) => (
        <article key={group.id} className="grid gap-6 border-b border-border py-8 md:grid-cols-12 md:gap-8 md:py-10">
          <div className="md:col-span-1">
            <span className="font-mono text-[11px] tracking-[0.2em] text-primary">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>

          <div className="md:col-span-5">
            <h3 className="font-headline text-3xl font-semibold leading-[1.02] tracking-tight md:text-4xl">
              {es ? group.labelEs : group.label}
            </h3>
            <p className="mt-3 max-w-md text-sm leading-7 text-muted-foreground md:text-base">
              {es ? group.pitchEs : group.pitch}
            </p>
            <ul className="mt-5 space-y-2">
              {group.services.map((slug) => {
                const service = services[slug];
                if (!service) return null;
                return (
                  <li key={slug}>
                    <Link
                      href={hrefFor(slug)}
                      className="group/link inline-flex items-center gap-2 text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
                    >
                      <span className="h-1 w-1 rounded-full bg-primary" />
                      {DISPLAY_LABELS[slug]?.[es ? 'es' : 'en'] ?? service.shortTitle ?? service.title}
                      <ArrowRight className="h-3.5 w-3.5 opacity-60" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="relative aspect-[16/10] overflow-hidden border border-border bg-secondary md:col-span-6">
            <Image
              src={SECTION_IMAGES[group.id]}
              alt={HERO_IMAGES[group.id].alt}
              fill
              className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </article>
      ))}
    </div>
  );
}
