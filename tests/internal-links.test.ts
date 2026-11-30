import { describe, it, expect } from 'vitest';
import { cities } from '@/lib/cities';
import { neighborhoodToCity, siblingCities } from '@/lib/neighborhoods';

describe('internal linking data', () => {
  it('maps every nearby neighborhood to a real city hub', () => {
    const slugs = new Set(cities.map((c) => c.slug));
    for (const city of cities) {
      for (const nearby of city.nearby) {
        const target = neighborhoodToCity[nearby];
        expect(target, `${city.slug} -> ${nearby}`).toBeTruthy();
        expect(slugs.has(target), `${nearby} -> ${target}`).toBe(true);
      }
    }
  });

  it('returns six siblings with the same region first', () => {
    const siblings = siblingCities('katy', 6);
    expect(siblings).toHaveLength(6);
    expect(siblings[0].region).toBe('Harris');
    expect(siblings.some((c) => c.slug === 'katy')).toBe(false);
  });
});
