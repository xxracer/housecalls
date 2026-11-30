import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { services } from '@/lib/data';
import { servicesEs } from '@/lib/i18n/es/services';

export function ServiceCatalog({
  lang = 'en',
  citySlug,
}: {
  lang?: 'en' | 'es';
  citySlug?: string;
}) {
  const es = lang === 'es';
  const list = es ? servicesEs : services;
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
      {list.map((service, index) => (
        <Link
          key={service.slug}
          href={hrefFor(service.slug)}
          className="group grid gap-5 border-b border-border py-7 md:grid-cols-12 md:items-center md:gap-8"
        >
          <span className="font-mono text-[11px] tracking-[0.2em] text-primary md:col-span-1">
            {String(index + 1).padStart(2, '0')}
          </span>

          <div className="md:col-span-6">
            <h2 className="font-headline text-2xl font-semibold leading-[1.05] tracking-tight transition-colors group-hover:text-primary md:text-3xl">
              {service.title}
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-7 text-muted-foreground md:text-base">
              {service.pitch}
            </p>
            <span className="mt-3 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/70 transition-colors group-hover:text-primary">
              {es ? 'Ver detalles' : 'See details'}
              <ArrowRight className="h-3 w-3" />
            </span>
          </div>

          <div className="relative aspect-[16/10] overflow-hidden border border-border bg-secondary md:col-span-5">
            <Image
              src={service.image}
              alt={service.alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>
        </Link>
      ))}
    </div>
  );
}
