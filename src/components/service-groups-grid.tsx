import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SERVICE_GROUPS } from '@/lib/service-groups';
import { serviceBySlug } from '@/lib/data';
import { serviceBySlugEs } from '@/lib/i18n/es/services';

export function ServiceGroupsGrid({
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
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {SERVICE_GROUPS.map((group) => (
        <div key={group.id} className="flex flex-col rounded-none border bg-card p-5">
          <h3 className="font-headline text-lg font-bold">{es ? group.labelEs : group.label}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{es ? group.pitchEs : group.pitch}</p>
          <ul className="mt-4 space-y-1.5 text-sm">
            {group.services.map((slug) => {
              const service = services[slug];
              if (!service) return null;
              return (
                <li key={slug}>
                  <Link
                    href={hrefFor(slug)}
                    className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
                  >
                    {service.shortTitle ?? service.title}
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
