import { SERVICE_GROUPS, type ServiceGroupId } from '@/lib/service-groups';
import { HERO_IMAGES } from '@/lib/site-images';

export type ChatGroup = {
  id: ServiceGroupId;
  label: string;
  shortLabel: string;
  body: string;
  image: string;
  alt: string;
  href: string;
};

const EN: Record<ServiceGroupId, string> = {
  'weight-loss':
    'The first visit is a 30-minute evaluation: history, medications, goals, and baseline labs. If semaglutide or tirzepatide fits, we prescribe and follow up monthly to adjust the dose. Weight-loss injections are an adjunct, not a standalone treatment.',
  'mens-health':
    'We review symptoms and labs, then discuss testosterone, weight, and primary care. If TRT is appropriate, we start a dose and recheck at six weeks. No prescription from a form.',
  'remote-monitoring':
    'A clinician sets up connected devices during a home visit and reviews trends between visits. It is for established patients who need closer follow-up. It is not emergency care and not continuous hospital-level monitoring.',
  'iv-therapy':
    'At the Katy clinic, a clinician reviews your history and goals, checks for contraindications, and administers the drip over 30 to 75 minutes.',
  'primary-transitional':
    'A home or clinic visit includes history, medication review, an exam, vitals, and labs when needed. After a hospital stay, we also reconcile medications and check in during the first weeks home.',
};

const ES: Record<ServiceGroupId, string> = {
  'weight-loss':
    'La primera visita es una evaluación de 30 minutos: historia, medicamentos, metas y laboratorios basales. Si la semaglutida o la tirzepatida son adecuadas, recetamos y damos seguimiento mensual para ajustar la dosis. Las inyecciones para bajar de peso son un complemento, no un tratamiento por sí solas.',
  'mens-health':
    'Revisamos síntomas y laboratorios, y conversamos sobre testosterona, peso y cuidado primario. Si la TRT es adecuada, iniciamos una dosis y reevaluamos a las seis semanas. Sin recetas por formulario.',
  'remote-monitoring':
    'Un clínico instala los dispositivos durante una visita y revisa las tendencias entre visitas. Es para pacientes establecidos que necesitan un seguimiento más cercano. No es un servicio de emergencia ni monitoreo hospitalario continuo.',
  'iv-therapy':
    'En la clínica de Katy, un clínico revisa su historia y objetivos, descarta contraindicaciones y administra el goteo en 30 a 75 minutos.',
  'primary-transitional':
    'La visita a domicilio o en clínica incluye historia, revisión de medicamentos, examen, signos vitales y laboratorios si hacen falta. Después de una hospitalización, también revisamos medicamentos y damos seguimiento en las primeras semanas en casa.',
};

export function getChatGroups(lang: 'en' | 'es'): ChatGroup[] {
  const copy = lang === 'es' ? ES : EN;

  return SERVICE_GROUPS.map((group) => {
    return {
      id: group.id,
      label: lang === 'es' ? group.labelEs : group.label,
      shortLabel:
        lang === 'es'
          ? { 'weight-loss': 'Pérdida de peso', 'mens-health': 'Salud masculina', 'remote-monitoring': 'Monitoreo remoto', 'iv-therapy': 'Terapia IV', 'primary-transitional': 'Primario y transicional' }[group.id]
          : { 'weight-loss': 'Weight Loss', 'mens-health': "Men's Health", 'remote-monitoring': 'Remote Monitoring', 'iv-therapy': 'IV Therapy', 'primary-transitional': 'Primary & Transitional' }[group.id],
      body: copy[group.id],
      image: HERO_IMAGES[group.id].src,
      alt: HERO_IMAGES[group.id].alt,
      href: lang === 'es' ? `/es/contacto?service=${group.id}` : `/contact?service=${group.id}`,
    };
  });
}
