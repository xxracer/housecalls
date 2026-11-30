import { describe, it, expect } from 'vitest';
import { existsSync } from 'node:fs';
import { services } from '@/lib/data';
import { servicesEs } from '@/lib/i18n/es/services';

describe('service content and imagery', () => {
  it('has complete long-form content for every English service', () => {
    for (const service of services) {
      expect(service.longDescription.length, service.slug).toBeGreaterThan(500);
      expect(service.longDescription, service.slug).toContain('##');
      expect(service.benefits.length, service.slug).toBeGreaterThan(0);
      expect(service.whoIsThisFor.length, service.slug).toBeGreaterThan(0);
      expect(service.faq.length, service.slug).toBeGreaterThan(0);
      expect(service.image, service.slug).toBeTruthy();
      expect(service.alt, service.slug).toBeTruthy();
    }
  });

  it('has complete long-form content for every Spanish service', () => {
    for (const service of servicesEs) {
      expect(service.longDescription.length, service.slug).toBeGreaterThan(500);
      expect(service.longDescription, service.slug).toContain('##');
      expect(service.benefits.length, service.slug).toBeGreaterThan(0);
      expect(service.whoIsThisFor.length, service.slug).toBeGreaterThan(0);
      expect(service.faq.length, service.slug).toBeGreaterThan(0);
    }
  });

  it('uses a dedicated Noble Connect image, not a primary-care photo', () => {
    for (const list of [services, servicesEs]) {
      const rpm = list.find((service) => service.slug === 'remote-patient-monitoring')!;
      expect(rpm.image).toBe('/images/hero/remote-monitoring.webp');
    }
    expect(existsSync('public/images/noble-connect.png')).toBe(true);
  });
});
