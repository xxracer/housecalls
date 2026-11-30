import { describe, it, expect } from 'vitest';
import { canonicalFor, fitTitle, fitDescription, pageMetadata } from '@/lib/seo';

describe('seo metadata', () => {
  it('builds absolute canonicals', () => {
    expect(canonicalFor('/services/ozempic')).toBe(
      'https://www.mynoblehousecalls.com/services/ozempic',
    );
    expect(canonicalFor('/')).toBe('https://www.mynoblehousecalls.com');
  });

  it('rejects titles over 60 characters', () => {
    expect(() => fitTitle('x'.repeat(61))).toThrow();
    expect(fitTitle('x'.repeat(60))).toHaveLength(60);
  });

  it('rejects descriptions outside 140-160 characters', () => {
    expect(() => fitDescription('short')).toThrow();
    expect(() => fitDescription('x'.repeat(161))).toThrow();
    expect(fitDescription('x'.repeat(150))).toHaveLength(150);
  });

  it('returns an absolute title, canonical and description', () => {
    const meta = pageMetadata({
      title: 'House calls in Houston',
      description: 'x'.repeat(150),
      path: '/house-call-doctor-houston',
    });
    expect(meta.title).toEqual({ absolute: 'House calls in Houston | Noble Health' });
    expect(meta.alternates?.canonical).toBe('/house-call-doctor-houston');
    expect(meta.description).toHaveLength(150);
  });
});
