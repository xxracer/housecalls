import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  MEDICAL_BUSINESS_ID,
  medicalBusiness,
  serviceNode,
  faqPage,
  breadcrumbs,
} from '@/lib/schema';
import { JsonLd } from '@/components/json-ld';

describe('schema builders', () => {
  it('uses one stable business @id', () => {
    expect(medicalBusiness()['@id']).toBe(MEDICAL_BUSINESS_ID);
    expect(MEDICAL_BUSINESS_ID).toContain('#medicalbusiness');
  });

  it('references the business instead of duplicating it', () => {
    const node = serviceNode({
      name: 'Ozempic',
      description: 'd',
      url: 'https://x/y',
      areaServed: ['Katy'],
    });
    expect(node.provider).toEqual({ '@id': MEDICAL_BUSINESS_ID });
    expect(node).not.toHaveProperty('address');
  });

  it('builds a FAQPage from the same array the UI renders', () => {
    const node = faqPage([{ question: 'Q?', answer: 'A.' }]);
    expect(node['@type']).toBe('FAQPage');
    expect(node.mainEntity).toHaveLength(1);
  });

  it('renders JSON-LD in server markup', () => {
    const html = renderToStaticMarkup(<JsonLd data={medicalBusiness()} id="ld-business" />);
    expect(html).toContain('type="application/ld+json"');
    expect(html).toContain('#medicalbusiness');
  });

  it('builds breadcrumbs with absolute URLs', () => {
    const node = breadcrumbs([{ name: 'Home', url: 'https://x/' }]);
    expect(node['@type']).toBe('BreadcrumbList');
  });
});
