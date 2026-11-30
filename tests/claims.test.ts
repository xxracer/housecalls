import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { providers } from '@/lib/data';

const read = (p: string) => readFileSync(p, 'utf8');

describe('claims and credentials', () => {
  it('does not call itself "most trusted"', () => {
    expect(read('src/lib/brand-voice.ts')).not.toMatch(/most trusted/i);
    expect(read('src/components/layout/footer.tsx')).not.toMatch(/most trusted/i);
  });

  it('does not publish unverified NPIs', () => {
    expect(JSON.stringify(providers)).not.toContain('npi');
    expect(read('src/app/(en)/about/page.tsx')).not.toContain('npiregistry');
  });

  it('does not hardcode review counts', () => {
    expect(read('src/components/hero-google-reviews.tsx')).not.toContain('50+');
    expect(read('src/components/hero-google-reviews.tsx')).not.toContain('5.0 Excellent');
  });

  it('does not enumerate insurance payers', () => {
    const data = read('src/lib/data.ts');
    expect(data).not.toMatch(/Medicare Advantage/i);
    expect(data).not.toMatch(/traditional Medicare/i);
    expect(data).not.toMatch(/Medicaid/i);
  });

  it('does not publish unsourced patient or ZIP counts', () => {
    const home = read('src/app/(en)/page.tsx');
    expect(home).not.toContain('1,200+');
    expect(home).not.toContain('180+');
  });
});
