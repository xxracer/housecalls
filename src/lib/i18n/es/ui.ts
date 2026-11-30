/**
 * Cadenas de interfaz en español para Noble Health House Calls.
 *
 * Se usan en la navegación, los botones, el pie de página y los avisos
 * comunes. No incluyen precios ni nombres de aseguradoras.
 */
export const UI_ES = {
  nav: {
    services: 'Servicios',
    houseCalls: 'Visitas a domicilio',
    serviceAreas: 'Áreas de servicio',
    clinic: 'Clínica',
    about: 'Nosotros',
    blog: 'Blog',
    contact: 'Contacto',
  },
  cta: {
    bookVisit: 'Reservar una visita',
    call: 'Llamar',
    viewDetails: 'Ver detalles',
    readMore: 'Leer más',
    viewAllServices: 'Ver todos los servicios',
    viewServiceAreas: 'Ver áreas de servicio',
  },
  footer: {
    services: 'Servicios',
    clinic: 'Clínica',
    mainAreas: 'Áreas principales',
    legal: 'Legal',
  },
  common: {
    insurance: 'Aceptamos la mayoría de seguros',
    sameDay: 'Mismo día o siguiente día',
    telehealthTexas: 'Telesalud en todo Texas',
    homeVisitsHomebound: 'Visitas a domicilio para pacientes con dificultad para salir de casa',
    emergency: 'Para emergencias llame al 911',
  },
  language: {
    label: 'Idioma',
    spanish: 'Español',
    english: 'English',
    switchToSpanish: 'Ver en español',
    switchToEnglish: 'Ver en inglés',
  },
} as const;

/**
 * Preguntas frecuentes generales en español.
 *
 * Son una selección de las preguntas más importantes del catálogo en
 * inglés, más una entrada sobre Noble Connect tomada de la página del
 * servicio. No se incluyen precios.
 */
export const generalFaqEs: { question: string; answer: string }[] = [
  {
    question: '¿Qué es la semaglutida?',
    answer:
      'La semaglutida es un agonista del receptor GLP-1: un medicamento inyectable de una vez por semana que imita una hormona intestinal llamada péptido similar al glucagón tipo 1. Retrasa el vaciamiento del estómago, reduce el apetito y mejora la respuesta a la insulina. Es el principio activo de Ozempic y Wegovy.',
  },
  {
    question: '¿Ozempic es lo mismo que Wegovy?',
    answer:
      'Tienen el mismo principio activo, la semaglutida, pero son marcas distintas con aprobaciones distintas de la FDA. Wegovy está aprobado para pérdida de peso; Ozempic está aprobado para diabetes tipo 2. Recetamos ambos según su seguro y sus metas.',
  },
  {
    question: '¿Quién califica para un programa de pérdida de peso médica?',
    answer:
      'Adultos de 18 años o más con un índice de masa corporal de 30 o más, o de 27 o más con una condición relacionada con el peso, como presión arterial alta, prediabetes o diabetes tipo 2, apnea del sueño, síndrome de ovario poliquístico, dislipidemia o hígado graso. Siempre requerimos una evaluación clínica y análisis de laboratorio antes de recetar.',
  },
  {
    question: '¿Cuáles son los efectos secundarios de la semaglutida?',
    answer:
      'Los más comunes son náusea, vómito, diarrea, estreñimiento y dolor abdominal. La mayoría son leves y mejoran durante las primeras cuatro a seis semanas mientras la dosis se ajusta. Empezamos con dosis baja y subimos despacio. Los pacientes activos tienen una línea para llamar el mismo día si algo no anda bien.',
  },
  {
    question: '¿Qué es la terapia de reemplazo de testosterona (TRT)?',
    answer:
      'La TRT es la práctica médica de restaurar los niveles de testosterona en hombres con testosterona clínicamente baja, generalmente por debajo de 300 ng/dL en dos análisis matutinos, y con síntomas. Se administra por inyección, gel tópico u otras vías, siempre con análisis de seguimiento.',
  },
  {
    question: '¿Aceptan seguros?',
    answer:
      'Aceptamos la mayoría de seguros. Verificamos sus beneficios antes de su primera visita. Si no tiene seguro, pregunte por las opciones de pago directo y le explicaremos cualquier costo con anticipación.',
  },
  {
    question: '¿Hacen visitas a domicilio o solo atienden en la clínica?',
    answer:
      'Tenemos tres opciones: visitas a domicilio para pacientes con dificultad para salir de casa en el área metropolitana de Houston, visitas de telesalud en todo Texas y consultas en nuestra clínica de Katy. La mayoría de los pacientes combina telesalud con la clínica, y las visitas a domicilio se reservan para quienes realmente las necesitan.',
  },
  {
    question: '¿Necesito estar presente en una visita de telesalud?',
    answer:
      'Sí. Una visita de telesalud es una consulta por video en vivo y segura con uno de nuestros profesionales de salud. Necesita un dispositivo con cámara y conexión a internet. La visita ocurre en una plataforma que cumple con HIPAA y no se graba.',
  },
  {
    question: '¿Qué es Noble Connect?',
    answer:
      'Noble Connect es monitoreo remoto para pacientes establecidos. Un profesional de salud instala dispositivos conectados durante una visita a domicilio y revisa los datos entre visitas. No es un servicio de emergencia ni monitoreo hospitalario continuo; si tiene una emergencia, llame al 911.',
  },
  {
    question: '¿Qué áreas de Texas atienden?',
    answer:
      'Atendemos el área metropolitana de Houston, incluidos Houston, Katy, Sugar Land, The Woodlands, Pearland, Cypress, Spring, Tomball, League City, Missouri City, Friendswood, Pasadena, Baytown, Conroe y Galveston. Por telesalud atendemos a pacientes en todo Texas.',
  },
  {
    question: '¿Es este servicio para emergencias médicas?',
    answer:
      'No. Para cualquier emergencia que ponga en riesgo la vida, como dolor en el pecho, dificultad para respirar, una lesión grave o síntomas de derrame cerebral, llame al 911 o acuda a la sala de emergencias más cercana.',
  },
  {
    question: '¿Cómo puedo reservar una cita?',
    answer:
      'Complete el formulario de contacto en nuestro sitio web o llame al (832) 263-1582. Le responderemos el mismo día. La mayoría de los pacientes consigue una visita de telesalud el mismo día o al día siguiente, y las visitas a la clínica o a domicilio se programan según disponibilidad.',
  },
];
