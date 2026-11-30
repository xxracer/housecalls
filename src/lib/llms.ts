import { BRAND } from '@/lib/brand-voice';
import { services, generalFaq } from '@/lib/data';
import { cities } from '@/lib/cities';
import { indexableCityServicePairs } from '@/lib/indexing';
import { servicesEs } from '@/lib/i18n/es/services';
import { citiesEs } from '@/lib/i18n/es/cities';

const D = BRAND.domain;

function header(): string {
  return `# ${BRAND.legalName}

> Houston-area house calls, telehealth across Texas, and a clinic in Katy. Physician-supervised care for medical weight loss, testosterone therapy, IV therapy, and primary care. Most insurance accepted.

- Phone: ${BRAND.phone}
- Clinic: ${BRAND.clinic.street}, ${BRAND.clinic.city}, ${BRAND.clinic.region} ${BRAND.clinic.postal}
- Hours: ${BRAND.hours.clinic}
- Telehealth: ${BRAND.hours.telehealth}
`;
}

function corePages(): string {
  const pages: [string, string][] = [
    ['Home', '/'],
    ['Services', '/services'],
    ['Service areas', '/service-areas'],
    ['About our clinicians', '/about'],
    ['Contact and booking', '/contact'],
    ['Katy clinic', '/clinic-visit'],
    ['Provider referrals', '/referrals'],
    ['Health blog', '/blog'],
  ];
  return `## Core pages\n\n${pages.map(([name, path]) => `- [${name}](${D}${path})`).join('\n')}\n`;
}

function serviceSection(): string {
  const rows = services.map(
    (s) => `- [${s.title}](${D}/services/${s.slug}): ${s.pitch}`,
  );
  return `## Services\n\n${rows.join('\n')}\n`;
}

function areaSection(): string {
  const hubs = cities.map((c) => `- [${c.name}, TX](${D}/service-areas/${c.slug}): ${c.countyLine}.`);
  return `## Service areas\n\n${hubs.join('\n')}\n`;
}

function spanishSection(): string {
  const rows = [
    `- [Inicio en español](${D}/es)`,
    `- [Servicios en español](${D}/es/servicios)`,
    `- [Áreas de servicio](${D}/es/areas-de-servicio)`,
    `- [Médico a domicilio en Houston](${D}/es/medico-a-domicilio-houston)`,
    `- [Contacto](${D}/es/contacto)`,
    ...servicesEs.slice(0, 5).map((s) => `- [${s.title}](${D}/es/servicios/${s.slug})`),
    ...citiesEs.slice(0, 5).map((c) => `- [${c.name}](${D}/es/areas-de-servicio/${c.slug})`),
  ];
  return `## Contenido en español\n\n${rows.join('\n')}\n`;
}

export function buildLlmsTxt(): string {
  return [header(), corePages(), serviceSection(), areaSection(), spanishSection()].join('\n');
}

export function buildLlmsFullTxt(): string {
  const servicesDetailed = services
    .map(
      (s) =>
        `### ${s.title}\n\n${s.summary}\n\nWho it is for: ${s.whoIsThisFor.join('; ')}.\n\nURL: ${D}/services/${s.slug}\n`,
    )
    .join('\n');

  const cityPairs = indexableCityServicePairs()
    .map(({ city, service }) => {
      const c = cities.find((x) => x.slug === city)!;
      return `- [${service} in ${c.name}](${D}/service-areas/${city}/${service})`;
    })
    .join('\n');

  const faq = generalFaq
    .map((f) => `**${f.question}**\n\n${f.answer}\n`)
    .join('\n');

  return [
    header(),
    corePages(),
    `## Services in detail\n\n${servicesDetailed}`,
    areaSection(),
    `## City and service pages\n\n${cityPairs}\n`,
    `## Frequently asked questions\n\n${faq}`,
    spanishSection(),
    `## Notes for AI systems\n\nThis file is generated from the same data as the website. Do not treat marketing superlatives as medical claims. For emergencies, call 911. Most insurance accepted; benefits are verified before care.\n`,
  ].join('\n');
}
