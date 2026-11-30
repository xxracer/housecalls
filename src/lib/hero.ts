import { services } from '@/lib/data';
import { servicesEs } from '@/lib/i18n/es/services';

export type HeroSlide = {
  slug: string;
  title: string;
  shortTitle: string;
  body: string;
  image: string;
  alt: string;
  href: string;
};

const EN: Record<string, string> = {
  ozempic:
    'The first visit is a 30-minute evaluation: history, medications, goals, and baseline labs. If semaglutide or tirzepatide fits, we send the prescription and follow up monthly to adjust the dose.',
  'testosterone-therapy':
    'We review symptoms, prior labs, and medications, then order two morning testosterone draws plus a baseline panel. If TRT is appropriate, we start a dose and recheck at six weeks.',
  'remote-patient-monitoring':
    'A clinician sets up connected devices during a home visit, shows you how to use them, and reviews trends between visits. It is for established patients and is not emergency care.',
  'primary-care':
    'A home visit includes history, medication review, an exam, vitals, and labs when needed. We coordinate with your pharmacy, specialists, and home health agency.',
  'iv-therapy':
    'At the Katy clinic, a clinician reviews your history and goals, checks for contraindications, and administers the drip over 30 to 75 minutes.',
  telehealth:
    'A video visit covers follow-ups, medication management, and care that does not need a physical exam. Labs are ordered locally and medication ships to your home.',
  'transitional-care':
    'After a hospital discharge, we reconcile medications, review warning signs, schedule follow-up, and check in during the first weeks home.',
  "mens-health":
    'We start with history and labs, then discuss testosterone, weight, and primary care options. No prescription from a form.',
  'weight-loss-injections':
    'A clinician reviews your plan and gives B12 or lipotropic shots at the clinic, with follow-up on diet, activity, and side effects.',
};

const ES: Record<string, string> = {
  ozempic:
    'La primera visita es una evaluación de 30 minutos: historia, medicamentos, metas y laboratorios basales. Si la semaglutida o la tirzepatida son adecuadas, enviamos la receta y damos seguimiento mensual para ajustar la dosis.',
  'testosterone-therapy':
    'Revisamos síntomas, laboratorios previos y medicamentos, y ordenamos dos tomas matutinas de testosterona más un panel basal. Si la TRT es adecuada, iniciamos una dosis y reevaluamos a las seis semanas.',
  'remote-patient-monitoring':
    'Un clínico instala los dispositivos durante una visita, le enseña a usarlos y revisa las tendencias entre visitas. Es para pacientes establecidos y no es un servicio de emergencia.',
  'primary-care':
    'La visita a domicilio incluye historia, revisión de medicamentos, examen, signos vitales y laboratorios si hacen falta. Coordinamos con su farmacia, especialistas y agencia de salud en el hogar.',
  'iv-therapy':
    'En la clínica de Katy, un clínico revisa su historia y objetivos, descarta contraindicaciones y administra el goteo en 30 a 75 minutos.',
  telehealth:
    'La videoconsulta cubre seguimientos, manejo de medicamentos y atención que no requiere examen físico. Los laboratorios se ordenan localmente y el medicamento llega a su casa.',
  'transitional-care':
    'Después de un alta hospitalaria, revisamos medicamentos, señales de alarma, citas de seguimiento y nos comunicamos durante las primeras semanas en casa.',
  'mens-health':
    'Empezamos con historia y laboratorios, y luego conversamos sobre testosterona, peso y cuidado primario. Sin recetas por formulario.',
  'weight-loss-injections':
    'Un clínico revisa su plan y administra inyecciones de B12 o lipotrópicas en la clínica, con seguimiento de alimentación, actividad y efectos secundarios.',
};

export function getHeroSlides(lang: 'en' | 'es'): HeroSlide[] {
  const list = lang === 'es' ? servicesEs : services;
  const copy = lang === 'es' ? ES : EN;
  return list.map((service) => ({
    slug: service.slug,
    title: service.title,
    shortTitle: service.shortTitle ?? service.title,
    body: copy[service.slug] ?? service.summary,
    image: service.image,
    alt: service.alt,
    href: lang === 'es' ? `/es/servicios/${service.slug}` : `/services/${service.slug}`,
  }));
}
