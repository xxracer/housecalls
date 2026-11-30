import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { services } from '@/lib/data';

const priceSources = [
  'src/lib/data.ts',
  'src/app/(en)/clinic-visit/page.tsx',
  'src/app/(en)/page.tsx',
  'src/app/(en)/services/page.tsx',
  'src/app/(en)/services/[slug]/page.tsx',
];

describe('no published prices', () => {
  it('has no dollar figures in page copy or data', () => {
    for (const file of priceSources) {
      expect(readFileSync(file, 'utf8'), file).not.toMatch(/\$\s?\d{2,}/);
    }
  });

  it('has no monthly price phrasing', () => {
    expect(JSON.stringify(services)).not.toMatch(/\b\d{2,4}\s?(per month|\/mo)\b/i);
  });

  it('no longer ships the old public llms/price files', () => {
    for (const file of ['public/llms.txt', 'public/llms-full.txt', 'public/llm.txt', 'public/keywords.txt']) {
      expect(existsSync(file), file).toBe(false);
    }
  });
});
