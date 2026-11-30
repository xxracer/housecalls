import { BRAND } from '@/lib/brand-voice';
import { cities } from '@/lib/cities';

export type SchemaNode = Record<string, unknown>;

export const MEDICAL_BUSINESS_ID = `${BRAND.domain}#medicalbusiness`;
export const ORGANIZATION_ID = `${BRAND.domain}#organization`;

const SOCIALS = [
  'https://www.facebook.com/mynoblehealth',
  'https://www.instagram.com/mynoblehealth',
  'https://twitter.com/mynoblehealth',
  'https://www.linkedin.com/company/noble-health-house-calls',
];

export function medicalBusiness(): SchemaNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalBusiness',
    '@id': MEDICAL_BUSINESS_ID,
    name: BRAND.legalName,
    url: BRAND.domain,
    image: `${BRAND.domain}/og-default.png`,
    logo: `${BRAND.domain}/logo.png`,
    telephone: BRAND.phoneE164,
    email: BRAND.email,
    description:
      'Houston-area house calls, telehealth across Texas, and a clinic in Katy. Physician-supervised care for medical weight loss, testosterone therapy, IV therapy, and primary care.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: BRAND.clinic.street,
      addressLocality: BRAND.clinic.city,
      addressRegion: BRAND.clinic.region,
      postalCode: BRAND.clinic.postal,
      addressCountry: BRAND.clinic.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: 29.7581, longitude: -95.7531 },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
        opens: '09:00',
        closes: '17:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Friday'],
        opens: '09:00',
        closes: '12:00',
      },
    ],
    medicalSpecialty: ['PrimaryCare', 'Endocrine', 'Geriatric'],
    availableService: [
      { '@type': 'MedicalTherapy', name: 'Medical weight loss' },
      { '@type': 'MedicalTherapy', name: 'Testosterone replacement therapy' },
      { '@type': 'MedicalTherapy', name: 'IV vitamin therapy' },
      { '@type': 'MedicalTherapy', name: 'Primary care at home' },
      { '@type': 'MedicalTherapy', name: 'Transitional care' },
      { '@type': 'MedicalTherapy', name: 'Remote patient monitoring' },
      { '@type': 'MedicalTherapy', name: 'Telehealth' },
    ],
    areaServed: [
      ...cities.map((c) => ({ '@type': 'City', name: c.name })),
      { '@type': 'State', name: 'Texas' },
    ],
    sameAs: SOCIALS,
  };
}

export function organization(): SchemaNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: BRAND.legalName,
    url: BRAND.domain,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: BRAND.phoneE164,
      contactType: 'customer service',
      areaServed: 'US',
      availableLanguage: ['English', 'Spanish'],
    },
    sameAs: SOCIALS,
  };
}

export function physician(input: {
  id: string;
  name: string;
  jobTitle: string;
  specialties: string[];
}): SchemaNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${BRAND.domain}#${input.id}`,
    name: input.name,
    jobTitle: input.jobTitle,
    worksFor: { '@id': ORGANIZATION_ID },
    knowsAbout: input.specialties,
  };
}

export function serviceNode(input: {
  name: string;
  description: string;
  url: string;
  areaServed: string[];
  image?: string;
}): SchemaNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: input.name,
    description: input.description,
    url: input.url,
    ...(input.image
      ? { image: { '@type': 'ImageObject', url: input.image, caption: input.name } }
      : {}),
    provider: { '@id': MEDICAL_BUSINESS_ID },
    areaServed: input.areaServed.map((name) => ({ '@type': 'City', name })),
  };
}

export function faqPage(faq: { question: string; answer: string }[]): SchemaNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

export function breadcrumbs(items: { name: string; url: string }[]): SchemaNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function medicalWebPage(input: {
  name: string;
  url: string;
  description: string;
  lastReviewed?: string;
}): SchemaNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    name: input.name,
    url: input.url,
    description: input.description,
    ...(input.lastReviewed ? { lastReviewed: input.lastReviewed } : {}),
    about: { '@id': MEDICAL_BUSINESS_ID },
  };
}
