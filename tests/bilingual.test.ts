import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { services } from '@/lib/data';
import { cities } from '@/lib/cities';
import { servicesEs, serviceBySlugEs } from '@/lib/i18n/es/services';
import { citiesEs, cityBySlugEs } from '@/lib/i18n/es/cities';
import { generalFaqEs } from '@/lib/i18n/es/ui';
import { blogPostsEs } from '@/lib/i18n/es/blog';
import sitemap from '@/app/sitemap';

describe('Spanish site', () => {
  it('mirrors every English service slug and structure', () => {
    expect(servicesEs.map((s) => s.slug)).toEqual(services.map((s) => s.slug));
    for (const service of servicesEs) {
      expect(serviceBySlugEs[service.slug]).toBeDefined();
      expect(service.faq.length).toBeGreaterThan(0);
      expect(service.longDescription.length).toBeGreaterThan(500);
    }
  });

  it('mirrors every English city slug', () => {
    expect(citiesEs.map((c) => c.slug)).toEqual(cities.map((c) => c.slug));
    for (const city of citiesEs) expect(cityBySlugEs[city.slug]).toBeDefined();
  });

  it('keeps every Spanish city description between 140 and 160 characters', () => {
    for (const city of citiesEs) {
      for (const service of servicesEs) {
        const text = city.metaDescription(service.shortTitle ?? service.title);
        expect(text.length, `${city.slug}/${service.slug}`).toBeGreaterThanOrEqual(140);
        expect(text.length, `${city.slug}/${service.slug}`).toBeLessThanOrEqual(160);
      }
    }
  });

  it('publishes the Spanish surface in the sitemap', () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toContain('https://www.mynoblehousecalls.com/es');
    expect(urls.filter((url) => url.includes('/es/')).length).toBeGreaterThan(90);
  });

  it('declares Spanish as the document language', () => {
    expect(readFileSync('src/app/es/layout.tsx', 'utf8')).toContain('lang="es"');
  });

  it('ships Spanish FAQ and blog content with no prices', () => {
    expect(generalFaqEs.length).toBeGreaterThanOrEqual(10);
    expect(blogPostsEs.length).toBe(11);
    expect(JSON.stringify({ generalFaqEs, blogPostsEs })).not.toMatch(/\$\s?\d{2,}/);
  });

  it('has a file for every Spanish route', () => {
    for (const file of [
      'src/app/es/page.tsx',
      'src/app/es/servicios/page.tsx',
      'src/app/es/servicios/[slug]/page.tsx',
      'src/app/es/areas-de-servicio/page.tsx',
      'src/app/es/areas-de-servicio/[city]/page.tsx',
      'src/app/es/areas-de-servicio/[city]/[service]/page.tsx',
      'src/app/es/medico-a-domicilio-houston/page.tsx',
      'src/app/es/sobre-nosotros/page.tsx',
      'src/app/es/contacto/page.tsx',
      'src/app/es/clinica/page.tsx',
      'src/app/es/referidos/page.tsx',
      'src/app/es/blog/page.tsx',
      'src/app/es/blog/[slug]/page.tsx',
    ]) {
      expect(existsSync(file), file).toBe(true);
    }
  });
});
