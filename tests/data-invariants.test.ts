import { describe, it, expect } from 'vitest';
import { services, providers } from '@/lib/data';
import { cities } from '@/lib/cities';

describe('data invariants', () => {
  it('has unique service slugs', () => {
    const slugs = services.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('has unique city slugs', () => {
    const slugs = cities.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('has at least one FAQ entry per service', () => {
    for (const s of services) expect(s.faq.length).toBeGreaterThan(0);
  });

  it('has at least one provider', () => {
    expect(providers.length).toBeGreaterThan(0);
  });
});
