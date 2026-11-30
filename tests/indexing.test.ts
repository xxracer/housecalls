import { describe, it, expect } from 'vitest';
import {
  INDEXABLE_CITY_SERVICES,
  isIndexableCityService,
  indexableCityServicePairs,
} from '@/lib/indexing';

describe('programmatic indexing', () => {
  it('indexes only the three commercial services', () => {
    expect(INDEXABLE_CITY_SERVICES).toEqual([
      'ozempic',
      'testosterone-therapy',
      'primary-care',
    ]);
    expect(isIndexableCityService('ozempic')).toBe(true);
    expect(isIndexableCityService('iv-therapy')).toBe(false);
  });

  it('produces 3 services x 21 cities = 63 indexable pairs', () => {
    expect(indexableCityServicePairs()).toHaveLength(63);
  });
});
