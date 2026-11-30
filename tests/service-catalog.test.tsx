import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { ServiceCatalog } from '@/components/service-catalog';
import { services } from '@/lib/data';
import { servicesEs } from '@/lib/i18n/es/services';

describe('services catalog', () => {
  it('renders every individual English service', () => {
    const html = renderToStaticMarkup(<ServiceCatalog lang="en" />).replace(/&amp;/g, '&').replace(/&#x27;/g, "'");
    expect(services).toHaveLength(9);
    for (const service of services) expect(html, service.slug).toContain(service.title);
  });

  it('renders every individual Spanish service', () => {
    const html = renderToStaticMarkup(<ServiceCatalog lang="es" />).replace(/&amp;/g, '&').replace(/&#x27;/g, "'");
    expect(servicesEs).toHaveLength(9);
    for (const service of servicesEs) expect(html, service.slug).toContain(service.title);
  });
});
