import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { services } from '@/lib/data';
import { servicesEs } from '@/lib/i18n/es/services';
import { citiesEs } from '@/lib/i18n/es/cities';
import { esPageMetadata } from '@/lib/i18n/es/seo';

const read = (p: string) => readFileSync(p, 'utf8');

describe('phase 2 review fixes', () => {
  it('renders consent and privacy text, not placeholder tokens', () => {
    const form = read('src/components/contact-form.tsx');
    expect(form).not.toContain('"{T.consent}"');
    expect(form).not.toContain("'{T.privacy}'");
  });

  it('does not claim a clinic in every Spanish city', () => {
    for (const city of citiesEs) {
      const text = city.metaDescription('Ozempic');
      expect(text, city.slug).toContain('clínica en Katy');
      expect(text, city.slug).not.toMatch(/clínica en (Houston|Sugar Land|Katy, TX,)/);
    }
  });

  it('marks Spanish Open Graph locale as es_US', () => {
    const meta = esPageMetadata({
      title: 'Contacto',
      description: 'x'.repeat(150),
      path: '/es/contacto',
      enPath: '/contact',
    });
    expect(meta.openGraph).toMatchObject({ locale: 'es_US' });
  });

  it('gives RPM a HowTo, breadcrumbs and at least 8 FAQs', () => {
    const rpm = services.find((s) => s.slug === 'remote-patient-monitoring')!;
    expect(rpm.faq.length).toBeGreaterThanOrEqual(8);
    expect(rpm.longDescription.toLowerCase()).toContain('cms.gov');
    expect(rpm.longDescription).toContain('JMIR');
    expect(read('src/app/(en)/services/[slug]/page.tsx')).toContain('HowTo');
  });

  it('removes doctor/physician implication for NP care', () => {
    expect(read('src/lib/data.ts')).not.toContain("Doctor's Honest Take");
    expect(read('src/app/(en)/house-call-doctor-houston/page.tsx')).not.toContain('nurse practitioner or physician');
    expect(read('src/app/(en)/page.tsx')).not.toContain('or supervising physician');
  });

  it('adds Noble Connect to Spanish city hubs', () => {
    expect(read('src/app/es/areas-de-servicio/[city]/page.tsx')).toContain('Noble Connect');
  });

  it('uses a static English hero instead of autoplay', () => {
    expect(read('src/app/(en)/page.tsx')).not.toContain('HeroCarouselV2');
  });

  it('uses a darker clay for accessible small text', () => {
    expect(read('src/app/globals.css')).toContain('--primary: 9 57% 38%');
  });
});
