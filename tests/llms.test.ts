import { describe, it, expect } from 'vitest';
import { services } from '@/lib/data';
import { cities } from '@/lib/cities';
import { buildLlmsTxt, buildLlmsFullTxt } from '@/lib/llms';

describe('generated llms.txt', () => {
  it('lists every service and city hub', () => {
    const txt = buildLlmsTxt();
    expect(txt).toContain('# Noble Health House Calls');
    for (const s of services) expect(txt).toContain(`/services/${s.slug}`);
    for (const c of cities) expect(txt).toContain(`/service-areas/${c.slug}`);
  });

  it('contains no prices and no competing brand aliases', () => {
    const txt = buildLlmsTxt() + buildLlmsFullTxt();
    expect(txt).not.toMatch(/\$\s?\d{2,}/);
    expect(txt).not.toContain('Noble Clinic');
    expect(txt).not.toMatch(/Medicare Advantage|traditional Medicare|Medicaid/i);
  });

  it('stays under 200 lines for the short file', () => {
    expect(buildLlmsTxt().split('\n').length).toBeLessThan(200);
  });
});
