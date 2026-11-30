import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { providers } from '@/lib/data';
import { cities } from '@/lib/cities';
import { medicalBusiness } from '@/lib/schema';
import { cityServiceRobots } from '@/lib/indexing';
import sitemap from '@/app/sitemap';

const read = (p: string) => readFileSync(p, 'utf8');

const pageTemplates = [
  'src/app/(en)/about/page.tsx',
  'src/app/(en)/blog/page.tsx',
  'src/app/(en)/blog/[slug]/page.tsx',
  'src/app/(en)/clinic-visit/page.tsx',
  'src/app/(en)/contact/page.tsx',
  'src/app/(en)/referrals/page.tsx',
  'src/app/(en)/service-areas/page.tsx',
  'src/app/(en)/service-areas/[city]/page.tsx',
  'src/app/(en)/service-areas/[city]/[service]/page.tsx',
  'src/app/(en)/services/page.tsx',
  'src/app/(en)/services/[slug]/page.tsx',
];

describe('final review fixes', () => {
  it('does not shadow the generated logo route with a public file', () => {
    expect(existsSync('public/logo.png')).toBe(false);
  });

  it('does not publish a placeholder Search Console token', () => {
    expect(read('src/app/(en)/layout.tsx')).not.toContain('google-site-verification-placeholder');
  });

  it('does not publish an unsourced home-health-agency count', () => {
    expect(read('src/lib/data.ts')).not.toMatch(/over 40 (home health|in the Houston area)/i);
    expect(read('src/lib/data.ts')).not.toMatch(/40\+ home health/i);
  });

  it('never calls a DNP a supervising physician', () => {
    expect(JSON.stringify(providers)).not.toMatch(/supervising physician/i);
  });

  it('removes the unverified heat-and-appetite claim', () => {
    expect(read('src/lib/cities.ts')).not.toMatch(/heat naturally suppresses appetite/i);
  });

  it('renders exactly one main landmark (the layout one)', () => {
    for (const file of pageTemplates) {
      expect(read(file), file).not.toContain('<main');
    }
  });

  it('derives city-service robots from the indexable set', () => {
    expect(cityServiceRobots('ozempic')).toEqual({ index: true, follow: true });
    expect(cityServiceRobots('iv-therapy')).toEqual({ index: false, follow: true });
  });

  it('submits exactly 63 city-service URLs in the sitemap', () => {
    const cityServiceUrls = sitemap().filter((entry) =>
      /\/service-areas\/[^/]+\/[^/]+$/.test(entry.url),
    );
    expect(cityServiceUrls).toHaveLength(63);
  });

  it('publishes no price signal in structured data', () => {
    const schema = JSON.stringify(medicalBusiness());
    expect(schema).not.toContain('priceRange');
    expect(schema).not.toMatch(/\$\s?\d/);
  });

  it('keeps every city in the business areaServed', () => {
    const node = medicalBusiness() as { areaServed: { name: string }[] };
    const names = node.areaServed.map((a) => a.name);
    for (const city of cities) expect(names).toContain(city.name);
  });

  it('does not advertise pricing after prices were removed', () => {
    expect(read('src/app/(en)/service-areas/page.tsx')).not.toMatch(/pricing/i);
    expect(read('src/app/(en)/service-areas/[city]/page.tsx')).not.toMatch(/pricing/i);
  });

  it('does not promise a 24-hour referral turnaround', () => {
    expect(read('src/app/(en)/referrals/page.tsx')).not.toMatch(/within 24 hours/i);
  });

  it('does not use "#1" in metadata', () => {
    expect(read('src/app/(en)/layout.tsx')).not.toContain("#1");
  });

  it('links to the canonical llms files, not the redirect', () => {
    expect(read('src/app/(en)/layout.tsx')).not.toContain('/llm.txt');
    expect(read('src/components/layout/footer.tsx')).not.toContain('/llm.txt');
  });
});
