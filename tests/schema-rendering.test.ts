import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';

const read = (p: string) => readFileSync(p, 'utf8');

const templates = [
  'src/app/(en)/layout.tsx',
  'src/app/(en)/services/page.tsx',
  'src/app/(en)/services/[slug]/page.tsx',
  'src/app/(en)/service-areas/[city]/page.tsx',
  'src/app/(en)/service-areas/[city]/[service]/page.tsx',
  'src/app/(en)/clinic-visit/page.tsx',
  'src/app/(en)/contact/page.tsx',
  'src/app/(en)/blog/[slug]/page.tsx',
];

describe('server-rendered schema', () => {
  it('does not import next/script for JSON-LD', () => {
    for (const file of templates) {
      expect(read(file), file).not.toContain("from 'next/script'");
    }
  });

  it('renders JsonLd in every template', () => {
    for (const file of templates) {
      expect(read(file), file).toContain('<JsonLd');
    }
  });

  it('does not invent per-city LocalBusiness entities', () => {
    expect(read('src/app/(en)/service-areas/[city]/[service]/page.tsx')).not.toContain('LocalBusiness');
  });

  it('does not redefine the medical business outside the layout', () => {
    for (const file of [
      'src/app/(en)/services/page.tsx',
      'src/app/(en)/clinic-visit/page.tsx',
      'src/app/(en)/contact/page.tsx',
    ]) {
      expect(read(file), file).not.toContain("'@type': 'MedicalBusiness'");
    }
  });
});
