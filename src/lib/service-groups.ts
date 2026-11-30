export type ServiceGroupId =
  | 'weight-loss'
  | 'mens-health'
  | 'remote-monitoring'
  | 'iv-therapy'
  | 'primary-transitional';

export type ServiceGroup = {
  id: ServiceGroupId;
  label: string;
  labelEs: string;
  pitch: string;
  pitchEs: string;
  services: string[];
};

/**
 * Patient-facing grouping. The website keeps individual service pages, but the
 * lead form and the assistant use these five groups so the patient is not asked
 * to choose between "Ozempic", "semaglutide" and "weight loss" separately.
 *
 * Telehealth is deliberately NOT a group: it is a visit type, not a service.
 */
export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: 'weight-loss',
    label: 'Weight Loss (Ozempic, semaglutide, tirzepatide)',
    labelEs: 'Pérdida de peso (Ozempic, semaglutida, tirzepatida)',
    pitch: 'Semaglutide, tirzepatide, and weight-loss shots, with labs and monthly follow-up.',
    pitchEs: 'Semaglutida, tirzepatida e inyecciones para bajar de peso, con laboratorios y seguimiento mensual.',
    services: ['ozempic', 'weight-loss-injections'],
  },
  {
    id: 'mens-health',
    label: "Men's Health (testosterone / TRT)",
    labelEs: 'Salud masculina (testosterona / TRT)',
    pitch: 'Testosterone evaluation and TRT, plus primary care for men.',
    pitchEs: 'Evaluación de testosterona y TRT, además de cuidado primario para hombres.',
    services: ['testosterone-therapy', 'mens-health'],
  },
  {
    id: 'remote-monitoring',
    label: 'Remote Patient Monitoring (Noble Connect)',
    labelEs: 'Monitoreo remoto de pacientes (Noble Connect)',
    pitch: 'Noble Connect monitoring between visits for established patients.',
    pitchEs: 'Monitoreo Noble Connect entre visitas para pacientes establecidos.',
    services: ['remote-patient-monitoring'],
  },
  {
    id: 'iv-therapy',
    label: 'IV Therapy',
    labelEs: 'Terapia IV',
    pitch: 'IV vitamin and hydration therapy at the Katy clinic.',
    pitchEs: 'Terapia IV de vitaminas e hidratación en la clínica de Katy.',
    services: ['iv-therapy'],
  },
  {
    id: 'primary-transitional',
    label: 'Primary Care & Transitional Care',
    labelEs: 'Cuidado primario y cuidado transicional',
    pitch: 'Primary care at home and post-hospital transitional care.',
    pitchEs: 'Cuidado primario a domicilio y cuidado transicional después del hospital.',
    services: ['primary-care', 'transitional-care', 'telehealth'],
  },
];

export const VISIT_TYPES = [
  { id: 'telehealth', label: 'Telehealth video visit', labelEs: 'Consulta por video (telesalud)' },
  { id: 'clinic', label: 'In person at the Katy clinic', labelEs: 'En persona en la clínica de Katy' },
  { id: 'home', label: 'Home visit (homebound patients)', labelEs: 'Visita a domicilio (pacientes con dificultad para salir)' },
] as const;

export type VisitTypeId = (typeof VISIT_TYPES)[number]['id'];

export function groupById(id: string): ServiceGroup | undefined {
  return SERVICE_GROUPS.find((group) => group.id === id);
}

export function groupLabel(id: string, lang: 'en' | 'es'): string {
  const group = groupById(id);
  if (!group) return id;
  return lang === 'es' ? group.labelEs : group.label;
}

export function groupForService(slug: string): ServiceGroupId | undefined {
  return SERVICE_GROUPS.find((group) => group.services.includes(slug))?.id;
}
