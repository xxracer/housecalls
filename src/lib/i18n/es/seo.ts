import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const serviceSeoDescriptionEs: Record<string, string> = {
  ozempic:
    'Pérdida de peso médica con semaglutida o tirzepatida en Houston. Evaluación, laboratorios, seguimiento y telesalud. Aceptamos la mayoría de seguros.',
  'testosterone-therapy':
    'Terapia de testosterona en Houston con revisión de laboratorios, dosis supervisada y seguimiento. Telesalud o clínica en Katy. Aceptamos la mayoría de seguros.',
  'iv-therapy':
    'Terapia IV de vitaminas e hidratación en nuestra clínica de Katy. Administrada por personal clínico, con orientación clara. Aceptamos la mayoría de seguros.',
  'primary-care':
    'Cuidado primario a domicilio para pacientes con dificultad para salir de casa en Greater Houston, telesalud y clínica en Katy. Aceptamos la mayoría de seguros.',
  telehealth:
    'Telesalud en todo Texas con una clínica de Houston. Pérdida de peso, testosterona, cuidado primario y seguimiento desde casa. Aceptamos la mayoría de seguros.',
  'transitional-care':
    'Cuidado transicional después de una hospitalización en Houston. Revisión de medicamentos y seguimiento en casa o por telesalud. Aceptamos la mayoría de seguros.',
  'mens-health':
    'Salud masculina: testosterona, pérdida de peso, laboratorios y cuidado primario con seguimiento. Visitas a domicilio. Aceptamos la mayoría de seguros.',
  'weight-loss-injections':
    'Inyecciones para pérdida de peso y lipotrópicos en nuestra clínica de Katy. Con un plan y seguimiento médico. Aceptamos la mayoría de seguros.',
  'remote-patient-monitoring':
    'Monitoreo remoto para pacientes establecidos. Dispositivos instalados en una visita y revisados entre visitas. Aceptamos la mayoría de seguros.',
};

export function esPageMetadata(input: {
  title: string;
  description: string;
  path: string;
  enPath?: string;
  image?: string;
}): Metadata {
  const meta = pageMetadata({
    title: input.title,
    description: input.description,
    path: input.path,
    image: input.image,
  });
  return {
    ...meta,
    openGraph: { ...meta.openGraph, locale: 'es_US' },
    alternates: {
      canonical: input.path,
      languages: input.enPath
        ? { en: input.enPath, es: input.path, 'x-default': input.enPath }
        : { es: input.path, 'x-default': input.path },
    },
  };
}
