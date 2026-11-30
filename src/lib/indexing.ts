import { cities } from '@/lib/cities';

/**
 * City x service pages are only indexable while they carry genuinely
 * unique local copy. The other combinations stay crawlable
 * (noindex, follow) until the content exists.
 */
export const INDEXABLE_CITY_SERVICES = [
  'ozempic',
  'testosterone-therapy',
  'primary-care',
] as const;

export type IndexableCityService = (typeof INDEXABLE_CITY_SERVICES)[number];

export function isIndexableCityService(slug: string): boolean {
  return (INDEXABLE_CITY_SERVICES as readonly string[]).includes(slug);
}

export function indexableCityServicePairs(): { city: string; service: string }[] {
  return cities.flatMap((city) =>
    INDEXABLE_CITY_SERVICES.map((service) => ({ city: city.slug, service })),
  );
}

export function cityServiceRobots(slug: string): { index: boolean; follow: boolean } {
  return { index: isIndexableCityService(slug), follow: true };
}
