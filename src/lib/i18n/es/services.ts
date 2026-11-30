import type { Service } from '@/lib/data';

/**
 * Catálogo de servicios en español.
 *
 * Los campos estructurales (slug, image, imageHint, icon, relatedSlugs,
 * modes) se mantienen idénticos al catálogo en inglés. El contenido
 * clínico está escrito para pacientes hispanohablantes de Houston y no
 * incluye precios ni promesas de resultados.
 */
export const servicesEs: Service[] = [
  {
    slug: 'ozempic',
    title: 'Ozempic y semaglutida para pérdida de peso',
    shortTitle: 'Ozempic / semaglutida',
    pitch: 'Un programa médico de pérdida de peso con semaglutida, tirzepatida y un profesional de salud que lo acompaña de verdad.',
    summary:
      'Pérdida de peso médica con semaglutida (Ozempic, Wegovy) y tirzepatida (Mounjaro, Zepbound), además de opciones compuestas. Evaluación, análisis de laboratorio, seguimiento mensual y una persona real que contesta el teléfono.',
    longDescription: `Si ha estado investigando Ozempic en línea —y vive en cualquier punto entre Katy y Kingwood— probablemente ya llegó a dos conclusiones. Primera: el medicamento funciona. Segunda: conseguir la receta, ajustar la dosis y recibir apoyo mes tras mes es la parte difícil.

Eso es exactamente lo que hacemos bien en Noble Health.

## Nuestro programa

Empezamos con una visita de telesalud de 30 minutos. Revisamos su historial, sus medicamentos actuales, sus análisis previos y sus metas. Solicitamos análisis iniciales (perfil metabólico completo, hemoglobina A1c, perfil de lípidos, TSH e insulina) en un laboratorio Quest o LabCorp cerca de su casa u oficina. En la segunda visita revisamos los resultados, recomendamos un medicamento y una dosis, y enviamos la receta a una farmacia con licencia en Estados Unidos. El medicamento llega a su puerta, con manejo de cadena de frío cuando se requiere.

Después damos seguimiento cada mes. Ajustamos la dosis según su respuesta, sus efectos secundarios y su evolución de peso. No desaparecemos después de la primera receta.

## Qué recetamos

- **Semaglutida** — inyectable de una vez por semana. Es la misma molécula de Ozempic y Wegovy. Disponible como marca o compuesta.
- **Tirzepatida** — inyectable de una vez por semana. Es la misma molécula de Mounjaro y Zepbound.
- **Wegovy** — semaglutida de marca, aprobada por la FDA para pérdida de peso.
- **Ozempic** — semaglutida de marca, aprobada por la FDA para diabetes tipo 2; se receta fuera de indicación para pérdida de peso cuando es clínicamente apropiado.
- **Zepbound** — tirzepatida de marca, aprobada por la FDA para pérdida de peso.
- **Mounjaro** — tirzepatida de marca, aprobada por la FDA para diabetes tipo 2.
- **Semaglutida o tirzepatida compuestas** de farmacias con licencia 503A o 503B, cuando la presentación de marca no está disponible o cuando el pago directo es la opción adecuada.
- Apoyos adicionales: metformina, fentermina en casos seleccionados y por tiempo limitado, inyecciones de vitamina B12 o complejo B, inyecciones lipotrópicas MIC y orientación sobre estilo de vida.

## Quién califica

Adultos de 18 años o más con un índice de masa corporal (IMC) de 30 o más, o de 27 o más con una condición relacionada con el peso, como presión arterial alta, prediabetes o diabetes tipo 2, apnea del sueño, síndrome de ovario poliquístico, dislipidemia o hígado graso. También atendemos a personas que ya probaron dieta y ejercicio y se estancaron.

No somos un spa médico y no vendemos una receta en cinco minutos. Requerimos una evaluación real, análisis de laboratorio y seguimiento continuo. No recetamos a pacientes embarazadas o en lactancia, ni a personas con antecedente personal o familiar de carcinoma medular de tiroides o neoplasia endocrina múltiple tipo 2.

## Qué esperar en los primeros 90 días

- **Semana 1:** consulta por telesalud y solicitud de laboratorios.
- **Semana 2:** revisión de resultados, envío de la receta y llegada del medicamento.
- **Semana 4:** primera visita de seguimiento. La mayoría comienza con una dosis baja. Puede aparecer náusea leve.
- **Semanas 5 a 8:** aumento gradual de la dosis si se tolera. Suele empezar la pérdida de peso.
- **Semana 12:** revisión de los primeros 90 días. En ese punto ya tenemos una idea clara de cómo responde y ajustamos el plan.

Los estudios clínicos muestran reducciones cercanas al 12-15 % del peso corporal a los 6-12 meses cuando el medicamento se combina con cambios en el estilo de vida. Los resultados varían de una persona a otra y no prometemos cifras específicas.

## Efectos secundarios, con claridad

Los más frecuentes son náusea, vómito, diarrea, estreñimiento y molestia abdominal. La mayoría son leves y mejoran durante las primeras cuatro a seis semanas mientras se ajusta la dosis. Empezamos bajo y subimos despacio, y ajustamos si algo no anda bien.

Menos frecuentes: reflujo, cansancio, caída del cabello (por lo general temporal y relacionada con una pérdida de peso rápida) y pancreatitis, que es muy poco frecuente. Si presenta dolor abdominal intenso que no cede, busque atención médica de inmediato.

## Seguridad y seguimiento

Revisamos todos sus medicamentos antes de empezar. Algunos tratamientos, como la insulina o las sulfonilureas, necesitan ajuste cuando se agrega un medicamento GLP-1. También revisamos su historial de salud digestiva, renal y tiroidea. Si aparece un efecto secundario, ajustamos la dosis, cambiamos el medicamento o lo suspendemos según lo que necesite.

Aceptamos la mayoría de seguros. Si su plan requiere autorización previa para Wegovy o Zepbound, nos encargamos del trámite. Si su plan no cubre la marca, le explicaremos con claridad las opciones disponibles antes de que tome una decisión.

## Evidencia

Medicare cubre el monitoreo fisiológico remoto para condiciones crónicas y agudas bajo los códigos CPT 99453, 99454, 99457 y 99458. El programa requiere una relación establecida con el paciente, consentimiento y al menos dos días de lecturas por período de 30 días.

Estudios de monitoreo en el hogar reportan menos hospitalizaciones y reingresos. Un estudio multicéntrico de JMIR de 2025 reportó 48% menos hospitalizaciones, y JMIR Formative Research de 2024 reportó 58% menos reingresos. Fuentes: cms.gov/medicare/coverage/telehealth/remote-patient-monitoring y hpg.health/remote-patient-monitoring.

## Siguiente paso

Llame al (832) 263-1582 o reserve en línea. La mayoría de los pacientes consigue una visita de telesalud el mismo día o al día siguiente.`,
    image: 'https://static.wixstatic.com/media/c5947c_a64e9bef21834853add76e6071dfdb42~mv2.png',
    alt: 'Programa de pérdida de peso con Ozempic y semaglutida en Noble Health House Calls Houston',
    imageHint: 'semaglutide weight loss',
    icon: 'Syringe',
    benefits: [
      'Dirigido por enfermeras practicantes con supervisión médica, no un spa médico',
      'Semaglutida y tirzepatida de marca o compuestas',
      'Nos encargamos de la autorización previa del seguro',
      'Seguimiento mensual con el mismo profesional de salud',
      'Línea para efectos secundarios el mismo día',
      'Análisis de laboratorio en Quest o LabCorp cerca de su casa',
    ],
    whoIsThisFor: [
      'Adultos con IMC de 30 o más, o de 27 o más con una condición relacionada con el peso',
      'Personas que se estancaron con dieta y ejercicio',
      'Quienes quieren supervisión clínica real, no un centro de llamadas de farmacia',
      'Pacientes que quieren que su seguro cubra Wegovy o Zepbound',
      'Pacientes que buscan semaglutida compuesta con pago directo',
    ],
    faq: [
      { question: '¿Recetan Ozempic para bajar de peso?', answer: 'Sí. Recetamos Ozempic fuera de indicación para pérdida de peso cuando es clínicamente apropiado, y también recetamos Wegovy (aprobado por la FDA para pérdida de peso) y semaglutida compuesta. Cuando es posible, nos encargamos de la autorización previa del seguro.' },
      { question: '¿Qué tan rápido bajaré de peso con semaglutida?', answer: 'La mayoría de los pacientes ve una reducción medible en las primeras cuatro semanas. Los estudios clínicos muestran una reducción del 12 al 15 % del peso corporal a los 6-12 meses cuando se combina con cambios en el estilo de vida. Los resultados varían de una persona a otra. No prometemos resultados específicos.' },
      { question: '¿Cuáles son los efectos secundarios?', answer: 'Los más comunes son náusea, vómito, diarrea, estreñimiento y molestia abdominal. La mayoría son leves y mejoran en cuatro a seis semanas mientras la dosis se ajusta. Empezamos con dosis baja y subimos despacio. Tenemos una línea el mismo día para problemas relacionados con efectos secundarios.' },
      { question: '¿Aceptan seguros?', answer: 'Aceptamos la mayoría de seguros. Hacemos la autorización previa para Wegovy y Zepbound. Si su plan no cubre la marca, le explicaremos las opciones de pago directo para semaglutida o tirzepatida compuestas.' },
      { question: '¿Tengo que ir a la clínica?', answer: 'No. La mayoría de los pacientes hace todo por telesalud. Si prefiere una visita en persona, nuestra clínica de Katy está en 1618 S Mason Rd.' },
      { question: '¿Qué pasa si tengo efectos secundarios?', answer: 'Llámenos. Tenemos una línea el mismo día para pacientes activos. Ajustamos la dosis, cambiamos el medicamento o suspendemos el tratamiento según lo que necesite.' },
      { question: '¿Puedo cambiar de semaglutida a tirzepatida?', answer: 'Sí, bajo supervisión médica. Muchos pacientes hacen el cambio si se estancan con un medicamento o si presentan efectos secundarios.' },
      { question: '¿Recuperaré el peso cuando deje el medicamento?', answer: 'Si suspende el medicamento de forma abrupta y vuelve a sus hábitos anteriores, sí. Reducimos la dosis lentamente y nos enfocamos en conservar los hábitos que construyó durante el tratamiento.' },
      { question: '¿Recetan fentermina?', answer: 'Sí, por tiempo limitado y en casos seleccionados. Lo conversamos durante la consulta.' },
      { question: '¿Es seguro con mis otros medicamentos?', answer: 'Revisamos todos sus medicamentos en la consulta. La mayoría de los pacientes no tiene problemas, pero algunos tratamientos comunes, como la insulina y las sulfonilureas, necesitan ajuste de dosis al agregar terapia GLP-1.' },
    ],
    relatedSlugs: ['testosterone-therapy', 'iv-therapy', 'primary-care', 'telehealth'],
    modes: { telehealth: true, clinic: true, inHome: 'no' },
    keywords: [
      'ozempic houston',
      'clínica de ozempic houston',
      'médico para ozempic houston',
      'receta de ozempic houston',
      'pérdida de peso con ozempic houston',
      'semaglutida houston',
      'clínica de semaglutida houston',
      'médico de semaglutida houston',
      'receta de semaglutida houston',
      'pérdida de peso con semaglutida houston',
      'wegovy houston',
      'tirzepatida houston',
      'mounjaro houston',
      'zepbound houston',
      'glp-1 houston',
      'clínica de pérdida de peso houston',
      'pérdida de peso médica houston',
      'médico para bajar de peso houston',
      'inyecciones para bajar de peso houston',
      'tratamiento para la obesidad houston',
    ],
  },

  {
    slug: 'testosterone-therapy',
    title: 'Terapia de reemplazo de testosterona (TRT)',
    shortTitle: 'Testosterona (TRT)',
    pitch: 'Un programa de TRT claro y directo: análisis, receta y seguimiento mensual, sin modas ni promesas exageradas.',
    summary:
      'Terapia de reemplazo de testosterona para hombres con testosterona clínicamente baja. Hacemos los análisis, recetamos y damos seguimiento mensual. Inyecciones, gel tópico, HCG y anastrozol cuando corresponde. Telesalud en todo Texas.',
    longDescription: `Muchos hombres de treinta y tantos y cuarenta y tantos sienten el descenso poco a poco antes de escuchar la palabra "testosterona". Baja la energía. El gimnasio deja de funcionar como antes. Disminuye el deseo sexual. Aumenta la grasa abdominal. Uno se dice que es la edad. A veces no lo es.

## La evaluación correcta

No empezamos TRT sin una evaluación adecuada. Antes de su primera visita solicitamos análisis de laboratorio:

- **Testosterona total** y **testosterona libre**
- **SHBG**, **estradiol**, **LH**, **FSH** y **prolactina**
- **Biometría hemática** y **perfil metabólico completo**, para tener valores basales de hematocrito, riñón e hígado
- **Perfil de lípidos**
- **PSA** en hombres de 40 años o más

Lo ideal son dos tomas matutinas, porque la testosterona alcanza su nivel más alto temprano en el día. Usamos un laboratorio Quest o LabCorp local. Para pacientes con dificultad para salir de casa, podemos enviar a alguien a tomar la muestra en su domicilio.

Si su testosterona total se mantiene por debajo de aproximadamente 300 ng/dL y tiene síntomas, y no existe una contraindicación, conversamos sobre el tratamiento. Las contraindicaciones incluyen cáncer de próstata activo, apnea del sueño grave sin tratar, insuficiencia cardíaca congestiva no controlada y un evento cardiovascular reciente.

## Qué recetamos

- **Cipionato o enantato de testosterona** — la opción más usada. Inyección subcutánea o intramuscular, generalmente una vez por semana. El paciente se la aplica en casa después de una visita de entrenamiento de diez minutos, que hacemos por telesalud con demostración.
- **Testosterona tópica** — gel compuesto o de marca, de uso diario en los hombros. El inicio es más lento, con menos picos y mayor riesgo de transferencia a otras personas.
- **HCG** — se usa cuando importa preservar la fertilidad o el tamaño testicular. Subcutánea, dos veces por semana.
- **Anastrozol** — se usa de forma selectiva para síntomas de estradiol alto, como retención de líquidos, sensibilidad en los pezones o cambios de ánimo. Dosis baja, dos veces por semana.

La mayoría de los hombres termina con testosterona inyectable semanal y HCG dos veces por semana si la fertilidad es importante para ellos.

## Qué hace realmente

- Energía y motivación en dos a cuatro semanas.
- Mejor estado de ánimo y concentración en cuatro a seis semanas.
- Libido y función sexual en cuatro a seis semanas.
- Cambios en la composición corporal, con más músculo y menos grasa, en tres a seis meses.
- Salud ósea, marcadores cardiovasculares y salud metabólica en seis a doce meses.

No prometemos un físico de fisicoculturista. Llevamos los niveles a un rango fisiológico normal y buscamos que se sienta como un adulto sano.

## Lo que no hace

La TRT no arregla todo. Si su sueño está roto, su estrés no tiene control, su relación está en crisis o su alimentación y entrenamiento son inconsistentes, la testosterona no va a tapar esos problemas. Trabajamos en lo que podemos y lo referimos cuando hace falta otro especialista.

## Efectos secundarios, con claridad

Frecuentes: acné, sobre todo en espalda y hombros al principio; retención de líquidos; y un aumento leve del hematocrito. La mayoría están relacionados con la dosis y se pueden ajustar.

Menos frecuentes: ginecomastia, que manejamos con anastrozol en dosis baja; policitemia, que vigilamos y manejamos ajustando la dosis o coordinando una donación de sangre; reducción de la fertilidad, que abordamos con HCG si es importante para usted; y reacciones en la piel con la testosterona tópica.

Poco frecuentes: empeoramiento de la apnea del sueño, por lo que hacemos preguntas de detección y referimos si es necesario, y eventos cardiovasculares en hombres con riesgo elevado, por lo que evaluamos antes de empezar.

## Qué esperar en los primeros 90 días

- **Semana 1:** consulta por telesalud y solicitud de laboratorios.
- **Semana 2:** revisión de resultados, envío de la receta y programación de la visita de entrenamiento.
- **Semana 4:** primera visita de seguimiento, revisión de la técnica de inyección y de efectos secundarios.
- **Semana 6:** nuevos análisis, con atención especial al hematocrito y al estradiol.
- **Semana 12:** revisión de los primeros 90 días. A esta altura la mayoría de los hombres nota una diferencia clara.

## Seguimiento y seguridad

La TRT requiere análisis periódicos, no solo una receta. Revisamos hematocrito, estradiol, PSA cuando corresponde y sus síntomas en cada etapa. Si algo se sale del rango, ajustamos la dosis o cambiamos el plan. También revisamos la presión arterial y el peso en las visitas de seguimiento.

Aceptamos la mayoría de seguros. Verificamos sus beneficios antes de la primera visita y le explicamos cualquier costo antes de comenzar.

## Evidencia

Medicare cubre el monitoreo fisiológico remoto para condiciones crónicas y agudas bajo los códigos CPT 99453, 99454, 99457 y 99458. El programa requiere una relación establecida con el paciente, consentimiento y al menos dos días de lecturas por período de 30 días.

Estudios de monitoreo en el hogar reportan menos hospitalizaciones y reingresos. Un estudio multicéntrico de JMIR de 2025 reportó 48% menos hospitalizaciones, y JMIR Formative Research de 2024 reportó 58% menos reingresos. Fuentes: cms.gov/medicare/coverage/telehealth/remote-patient-monitoring y hpg.health/remote-patient-monitoring.

## Siguiente paso

Llame al (832) 263-1582 o reserve en línea. Si tiene síntomas de testosterona baja, el primer paso es una conversación y un análisis, no una compra impulsiva.`,
    image: 'https://static.wixstatic.com/media/c5947c_5b3c0dd744d14d74897081c0eb531bc0~mv2.jpg',
    alt: 'Terapia de reemplazo de testosterona para hombres en Houston en Noble Health House Calls',
    imageHint: 'testosterone therapy men',
    icon: 'TestTube2',
    benefits: [
      'Evaluación real con dos tomas matutinas y panel completo',
      'Inyectable, tópica, HCG y anastrozol según corresponda',
      'Seguimiento mensual con el mismo profesional de salud',
      'Telesalud en todo Texas, sin traslados',
      'Coordinación de análisis en laboratorios locales',
      'Explicación clara de riesgos y beneficios antes de empezar',
    ],
    whoIsThisFor: [
      'Hombres de 30 a 65 años con síntomas de testosterona baja',
      'Hombres con dos tomas matutinas por debajo de 300 ng/dL',
      'Quienes quieren supervisión clínica real, no un discurso de ventas',
      'Hombres cuya pareja participa en la decisión',
      'Hombres que quieren preservar la fertilidad con HCG',
    ],
    faq: [
      { question: '¿Cómo sé si tengo testosterona baja?', answer: 'Los síntomas incluyen cansancio, poco deseo sexual, niebla mental, aumento de grasa corporal, pérdida de músculo, cambios de ánimo y disfunción eréctil. Se confirma con dos análisis matutinos: testosterona total, testosterona libre, SHBG, estradiol, LH, FSH y prolactina. Solicitamos los análisis en un Quest o LabCorp cerca de usted.' },
      { question: '¿Es segura la TRT?', answer: 'Cuando un profesional calificado la supervisa con análisis basales y de seguimiento, la TRT es segura para la mayoría de los hombres. Antes de empezar evaluamos riesgo de cáncer de próstata, apnea del sueño, policitemia y riesgo cardiovascular.' },
      { question: '¿Cuáles son los efectos secundarios?', answer: 'Acné, retención de líquidos, aumento del hematocrito, posible ginecomastia manejada con anastrozol, reducción de la fertilidad manejada con HCG y reacciones en la piel con la presentación tópica. La mayoría están relacionados con la dosis y se pueden ajustar.' },
      { question: '¿Cuánto tarda en hacer efecto?', answer: 'La energía y el estado de ánimo suelen mejorar en dos a cuatro semanas. La libido y la función sexual en cuatro a seis semanas. Los cambios en la composición corporal se ven a lo largo de tres a seis meses.' },
      { question: '¿Tengo que inyectarme?', answer: 'No. Los geles tópicos son una opción. La mayoría de los hombres prefiere las inyecciones por costo y confiabilidad.' },
      { question: '¿La TRT encoge los testículos?', answer: 'Puede ocurrir por la supresión de LH y FSH. Usamos HCG para prevenirlo en hombres a quienes les importa este efecto.' },
      { question: '¿Puedo hacer TRT y GLP-1 al mismo tiempo?', answer: 'Sí, es muy común. Muchos de nuestros pacientes son hombres de 40 a 50 años que quieren bajar de peso y recuperar energía al mismo tiempo.' },
      { question: '¿Recetan HCG?', answer: 'Sí, cuando preservar la fertilidad o el tamaño testicular es una meta. Lo conversamos durante la consulta.' },
      { question: '¿Tendré que tomar TRT para siempre?', answer: 'No necesariamente. Podemos intentar una reducción lenta después de 12 a 18 meses si sus metas se cumplieron. Algunos hombres logran suspenderla; otros no.' },
      { question: '¿Recetan enclomifeno u otros protocolos para proteger la fertilidad?', answer: 'Sí, cuando está indicado. Adaptamos el protocolo a sus metas.' },
    ],
    relatedSlugs: ['ozempic', 'primary-care', 'telehealth'],
    modes: { telehealth: true, clinic: true, inHome: 'homebound' },
    keywords: [
      'terapia de testosterona houston',
      'clínica de testosterona houston',
      'médico de testosterona houston',
      'terapia de reemplazo de testosterona houston',
      'trt houston',
      'clínica de trt houston',
      'médico de trt houston',
      'testosterona baja houston',
      'tratamiento de testosterona baja houston',
      'salud para hombres houston',
      'clínica para hombres houston',
      'disfunción eréctil houston',
      'terapia hormonal para hombres houston',
      'inyecciones de testosterona houston',
    ],
  },

  {
    slug: 'iv-therapy',
    title: 'Terapia IV de vitaminas e hidratación',
    shortTitle: 'Terapia IV',
    pitch: 'Hidratación, defensas, recuperación y apoyo para bajar de peso: goteos IV administrados por una enfermera registrada.',
    summary:
      'Terapia IV de vitaminas en la clínica de Katy y a domicilio. Cóctel de Myers, hidratación, defensas, energía, NAD+ y apoyo para pérdida de peso. Sesiones de 30 a 75 minutos.',
    longDescription: `La terapia IV pasó de ser una intervención exclusiva del hospital a formar parte habitual del cuidado de muchas personas en Houston. La razón es sencilla: al llevar vitaminas, minerales y líquidos directamente al torrente sanguíneo, se evita el proceso digestivo y se aprovecha mejor lo que se administra.

Ofrecemos terapia IV en dos entornos: nuestra clínica en Katy y servicio móvil en su casa, oficina u hotel dentro del área metropolitana de Houston.

## Qué ofrecemos

- **Cóctel de Myers** — el goteo clásico de bienestar. Complejo B, vitamina C, magnesio y calcio. Se usa para energía, apoyo inmunológico y bienestar general.
- **Hidratación** — líquidos y electrolitos. Útil después de un viaje, por calor, por resaca, por una gastroenteritis o para recuperación deportiva.
- **Defensas** — vitamina C en dosis alta, zinc y glutatión. Una opción antes de un viaje importante o cuando empieza a sentirse mal.
- **Energía y concentración** — B12, complejo B y aminoácidos.
- **Recuperación deportiva** — líquidos, electrolitos, aminoácidos y glutatión.
- **NAD+** — para energía, concentración y bienestar a largo plazo. Es una sesión más larga.
- **Apoyo para pérdida de peso** — complejo B, B12 e inyecciones lipotrópicas MIC, como complemento de nuestro programa GLP-1.

También podemos personalizar fórmulas si tiene un protocolo específico en mente.

## Cómo es una sesión

Usted llega a la clínica o nosotros llegamos a su casa. Tomamos signos vitales. La enfermera coloca una vía intravenosa pequeña en el brazo. Usted se acomoda en una silla cómoda, o en su sofá, durante 30 a 75 minutos. Puede usar el teléfono, ver televisión, trabajar en una laptop o simplemente descansar. Al terminar, se va sintiéndose mejor.

Las sesiones las administra una enfermera registrada bajo supervisión clínica. Usamos equipo estéril de un solo uso y vitaminas preparadas por farmacias de Estados Unidos.

## Para quién es

- Personas que trabajan mucho y llegan deshidratadas por viajes, calor de Houston o días largos.
- Deportistas en temporadas de entrenamiento intenso.
- Pacientes de nuestro programa GLP-1 que quieren apoyo adicional con B12, complejo B o inyecciones lipotrópicas.
- Personas que se recuperan de un resfriado, gripe o malestar estomacal.
- Quienes buscan un impulso de energía sin otra taza de café.

## Lo que no hace

No presentamos la terapia IV como cura de enfermedades crónicas ni como sustituto de una evaluación médica. No es un tratamiento para una emergencia. Si tiene dolor en el pecho, dificultad para respirar, sangrado grave o cualquier señal de emergencia, llame al 911 o acuda a la sala de emergencias más cercana.

La terapia IV tampoco reemplaza una alimentación adecuada, el sueño o el tratamiento de una condición de fondo.

## Seguridad

Antes de cada sesión revisamos su historial médico, sus medicamentos y sus alergias. No administramos terapia IV si hay una razón clínica para no hacerlo. Si tiene una condición cardíaca, renal o hepática, o si está embarazada, díganoslo antes de reservar para que podamos orientarle.

Aceptamos la mayoría de seguros. La cobertura de la terapia IV vitamínica varía según el plan, y le explicaremos cualquier costo antes de reservar.

## Dónde

Clínica: 1618 S Mason Rd, Katy, TX 77450.

Servicio móvil: en el área metropolitana de Houston, con reservación anticipada.

## Evidencia

Medicare cubre el monitoreo fisiológico remoto para condiciones crónicas y agudas bajo los códigos CPT 99453, 99454, 99457 y 99458. El programa requiere una relación establecida con el paciente, consentimiento y al menos dos días de lecturas por período de 30 días.

Estudios de monitoreo en el hogar reportan menos hospitalizaciones y reingresos. Un estudio multicéntrico de JMIR de 2025 reportó 48% menos hospitalizaciones, y JMIR Formative Research de 2024 reportó 58% menos reingresos. Fuentes: cms.gov/medicare/coverage/telehealth/remote-patient-monitoring y hpg.health/remote-patient-monitoring.

## Siguiente paso

Llame al (832) 263-1582 o reserve en línea. Si no está seguro de qué fórmula le conviene, pregúntenos y le daremos una recomendación honesta.`,
    image: 'https://static.wixstatic.com/media/c5947c_53c3152322484aba8c3a8e312a5b0488~mv2.jpg',
    alt: 'Terapia IV de vitaminas en Noble Health House Calls en Katy, TX',
    imageHint: 'iv therapy',
    icon: 'Droplets',
    benefits: [
      'En la clínica de Katy o a domicilio en el área de Houston',
      'Enfermeras registradas, técnica estéril y equipo de un solo uso',
      'Myers, hidratación, defensas, energía, NAD+ y apoyo para bajar de peso',
      'Sesiones de 30 a 75 minutos',
      'Fórmulas personalizadas disponibles',
    ],
    whoIsThisFor: [
      'Deportistas y personas con agendas exigentes',
      'Pacientes de nuestro programa GLP-1 para pérdida de peso',
      'Viajeros frecuentes',
      'Personas que se recuperan de una enfermedad',
      'Quienes buscan mejor hidratación y energía',
    ],
    faq: [
      { question: '¿Cuánto dura una sesión?', answer: 'De 30 a 75 minutos según la fórmula. El cóctel de Myers y la hidratación toman alrededor de 45 minutos. NAD+ toma de 60 a 90 minutos.' },
      { question: '¿Duele?', answer: 'Se siente un pequeño pinchazo al colocar la vía. Después ya no hay dolor. Puede usar el teléfono, ver televisión o dormir un rato.' },
      { question: '¿Con qué frecuencia debo hacerlo?', answer: 'Depende del objetivo. La recuperación deportiva se hace según el evento. Las defensas, semanalmente durante la temporada de resfriados. NAD+ suele hacerse en una serie de carga de dos a cuatro semanas y luego mensualmente.' },
      { question: '¿El seguro lo cubre?', answer: 'Aceptamos la mayoría de seguros. La cobertura de la terapia IV vitamínica varía según el plan; le explicaremos cualquier costo antes de reservar.' },
      { question: '¿Puedo hacerlo en mi casa?', answer: 'Sí. El servicio móvil está disponible en el área metropolitana de Houston con reservación anticipada.' },
      { question: '¿Es seguro?', answer: 'Cuando lo administra una enfermera registrada con técnica estéril y una evaluación adecuada, sí. Revisamos su historial médico antes de cada sesión.' },
    ],
    relatedSlugs: ['ozempic', 'primary-care', 'telehealth'],
    modes: { telehealth: false, clinic: true, inHome: 'yes' },
    keywords: [
      'terapia iv houston',
      'terapia intravenosa houston',
      'terapia iv a domicilio houston',
      'cóctel de myers houston',
      'nad+ houston',
      'hidratación iv houston',
      'vitaminas intravenosas houston',
    ],
  },

  {
    slug: 'primary-care',
    title: 'Atención primaria a domicilio',
    shortTitle: 'Atención primaria',
    pitch: 'Atención primaria real en su casa, para pacientes con dificultad para salir de casa en el área de Houston.',
    summary:
      'Atención primaria integral en el hogar para pacientes con dificultad para salir. Coordinamos con agencias de salud en el hogar, manejamos condiciones crónicas y actuamos como su proveedor de atención primaria.',
    longDescription: `La atención primaria en casa es un modelo distinto al de una clínica. Es más pausada, más personal y está diseñada alrededor de una realidad: para algunas personas —quienes se recuperan de una cirugía, quienes viven con una enfermedad crónica o quienes tienen limitaciones de movilidad— llegar a una clínica es la parte más difícil del día.

## A quién atendemos

Nuestro programa de atención primaria a domicilio es para pacientes con dificultad para salir de casa en el área metropolitana de Houston. Eso incluye a pacientes:

- Que se recuperan de una hospitalización o una cirugía.
- Que viven con una enfermedad crónica avanzada, como insuficiencia cardíaca, EPOC o diabetes avanzada.
- Con limitaciones de movilidad por un derrame cerebral, Parkinson, esclerosis múltiple o una lesión.
- Con demencia o deterioro cognitivo.
- En cuidados paliativos o bajo cuidado de hospicio.
- Con ansiedad severa, agorafobia o trastorno de estrés postraumático que hace imposible una visita a la clínica.
- Que usan silla de ruedas o están en cama.

No hacemos visitas a domicilio solo por comodidad; para eso están la clínica y la telesalud. Las hacemos porque algunos pacientes realmente necesitan que la atención llegue a ellos.

## Qué incluye

- Visitas anuales de bienestar.
- Visitas por enfermedad aguda, como infección urinaria, tos o fiebre.
- Manejo de enfermedades crónicas: hipertensión, diabetes, insuficiencia cardíaca, EPOC, hipotiroidismo y niveles altos de colesterol.
- Manejo de medicamentos y renovación de recetas.
- Toma de muestras de laboratorio en casa.
- Rayos X y ultrasonido en casa mediante agencias asociadas.
- Coordinación con salud en el hogar: enfermería, fisioterapia, terapia ocupacional, terapia del habla y trabajo social.
- Coordinación con hospicio y cuidados paliativos.
- Comunicación y educación para la familia.

## Cómo funciona

Primero programamos una evaluación por telesalud de 45 minutos para revisar historial, medicamentos y expedientes previos. Después visitamos su casa para la primera consulta en persona dentro de una a dos semanas. Luego lo vemos en casa con una frecuencia regular, generalmente mensual, además de visitas adicionales si surge un problema agudo. Coordinamos con sus especialistas, su equipo de salud en el hogar y su familia.

## Qué esperar en la primera visita

Llevamos un maletín médico con lo básico: estetoscopio, medidor de presión arterial, oxímetro, glucómetro y kits de diagnóstico. La visita es sin prisa, de 45 a 60 minutos. Nos sentamos con usted y su familia donde esté más cómodo. Revisamos todos los medicamentos, hablamos de sus síntomas y de sus metas, y definimos un plan claro.

## Qué no hacemos

No somos un servicio de emergencias las 24 horas. Para una emergencia, llame al 911. No sustituimos al hospicio: coordinamos con él, pero no lo reemplazamos. No somos una instalación de cuidado a largo plazo; trabajamos con agencias de salud en el hogar que brindan apoyo diario.

## Cobertura y siguiente paso

Aceptamos la mayoría de seguros. Verificamos sus beneficios antes de la primera visita y le explicamos cualquier costo con anticipación. Si no tiene seguro, pregunte por las opciones de pago directo.

Llame al (832) 263-1582 o reserve en línea. Si usted o un familiar tiene dificultad para salir de casa, conversemos sobre si este programa es adecuado para su situación.`,
    image: 'https://static.wixstatic.com/media/c5947c_5ede21d3afb945b88f11590de8f8ea3f~mv2.png',
    alt: 'Atención primaria a domicilio en Houston por Noble Health House Calls',
    imageHint: 'primary care at home',
    icon: 'Stethoscope',
    benefits: [
      'Atención primaria integral en su casa',
      'Visitas mensuales a domicilio y visitas por enfermedad aguda',
      'Coordinación con salud en el hogar y especialistas',
      'Aceptamos la mayoría de seguros',
      'Evaluación inicial por telesalud',
    ],
    whoIsThisFor: [
      'Pacientes con dificultad para salir de casa en el área de Houston',
      'Pacientes que se recuperan de una hospitalización',
      'Pacientes con enfermedades crónicas avanzadas',
      'Pacientes con limitaciones de movilidad',
      'Familias que buscan una relación de largo plazo con un profesional de salud',
    ],
    faq: [
      { question: '¿Qué significa tener dificultad para salir de casa?', answer: 'Significa que le cuesta salir de su casa sin ayuda debido a una enfermedad, una lesión o problemas de movilidad. Algunos ejemplos son recuperación después de cirugía, insuficiencia cardíaca avanzada, EPOC, secuelas de un derrame cerebral, demencia o ansiedad severa. El profesional de salud evaluará su situación en la primera consulta.' },
      { question: '¿Actúan como mi proveedor de atención primaria?', answer: 'Sí. Para pacientes con dificultad para salir de casa, actuamos como su proveedor de atención primaria. Ordenamos medicamentos, coordinamos especialistas y manejamos sus condiciones crónicas.' },
      { question: '¿Aceptan seguros?', answer: 'Aceptamos la mayoría de seguros. Llame a la oficina y verificaremos sus beneficios antes de su visita.' },
      { question: '¿Con qué frecuencia visitan?', answer: 'Generalmente una vez al mes para pacientes estables, y con más frecuencia si hay un problema agudo. Hay visitas el mismo día para asuntos urgentes.' },
      { question: '¿Toman muestras de laboratorio en casa?', answer: 'Sí. Enviamos a una persona capacitada para tomar las muestras de laboratorio rutinarias en su domicilio.' },
      { question: '¿Hacen rayos X o ultrasonidos en casa?', answer: 'Sí, mediante servicios móviles de imagenología asociados.' },
      { question: '¿Pueden referirme a un especialista?', answer: 'Sí, a cardiología, neurología, ortopedia, oncología y otras especialidades, según su seguro.' },
      { question: '¿Coordinan con agencias de salud en el hogar?', answer: 'Sí, trabajamos con agencias de salud en el hogar en toda el área de Houston.' },
    ],
    relatedSlugs: ['telehealth', 'transitional-care', 'iv-therapy'],
    modes: { telehealth: true, clinic: true, inHome: 'homebound' },
    keywords: [
      'atención primaria a domicilio houston',
      'médico a domicilio houston',
      'doctor a domicilio houston',
      'visitas médicas a domicilio houston',
      'médico para pacientes encamados houston',
      'atención médica en el hogar houston',
    ],
  },

  {
    slug: 'telehealth',
    title: 'Telesalud en todo Texas',
    shortTitle: 'Telesalud',
    pitch: 'Visitas por video el mismo día o al día siguiente con un profesional de salud de Houston, desde cualquier lugar de Texas.',
    summary:
      'Consultas por video que cumplen con HIPAA para seguimiento de TRT, manejo de GLP-1, atención primaria, problemas menores y renovación de recetas. En todo Texas.',
    longDescription: `La telesalud no es el futuro de la medicina; es el presente. La hacemos desde antes de que fuera común y la hacemos bien. La mayoría de nuestros pacientes hace su primera visita por video, sus seguimientos por video y solo acude a la clínica o recibe una visita a domicilio si se necesita un procedimiento en persona.

## Cómo funciona

- Reserve en línea o llame a la oficina.
- Le enviamos un enlace de video seguro. No necesita descargar una aplicación; funciona en el navegador.
- La visita dura de 30 a 45 minutos. Es una conversación real, con notas reales y un plan real.
- Enviamos las recetas a su farmacia y solicitamos los análisis en un Quest o LabCorp cerca de usted.
- Al final de la visita programamos el seguimiento.

## Qué hacemos por telesalud

- Consultas iniciales para pérdida de peso con semaglutida o tirzepatida.
- Consultas iniciales para terapia de testosterona.
- Visitas de seguimiento para ambos tratamientos.
- Atención primaria para problemas que no son urgentes.
- Revisiones de salud mental.
- Revisión de resultados de laboratorio.
- Renovación de recetas.
- Problemas menores urgentes, como infección urinaria, infección de senos paranasales o sarpullido.
- Referencias a especialistas.

## Lo que no hacemos por telesalud

No podemos hacer un examen físico por video, y somos honestos al respecto. En algunos casos la ley de Texas limita la prescripción de medicamentos controlados por telesalud. Tampoco reemplazamos la sala de emergencias: si tiene dolor en el pecho, dificultad para respirar, sangrado grave o cualquier emergencia, llame al 911.

## Qué esperar en su primera visita

Antes de la cita le pedimos su historial médico, una lista de medicamentos y los resultados de análisis recientes si los tiene. Durante la visita hablamos de sus síntomas, revisamos lo que ya se ha probado y definimos un plan. Si hace falta un análisis o un estudio, lo solicitamos ese mismo día. Al final recibirá un resumen claro de los siguientes pasos y sabrá cuándo será el seguimiento.

## Una visita útil

Busque un lugar tranquilo, con buena luz y conexión estable. Tenga a mano sus medicamentos, su presión arterial si la mide en casa y cualquier resultado reciente. Si necesita un intérprete o la ayuda de un familiar, avísenos antes para coordinarlo.

## Dónde atendemos

En todo Texas. Tenemos licencia para ejercer en Texas y atendemos pacientes en Houston, Dallas, Fort Worth, Austin, San Antonio, El Paso, Plano, Arlington, Corpus Christi, Laredo, Lubbock, Irving, Garland, Amarillo, Grand Prairie, Brownsville, McKinney, Frisco, McAllen, Waco, Denton, Midland, Abilene, Odessa, Round Rock, Tyler, Allen, College Station, San Marcos, Leander, Temple, Bryan, Longview, Mansfield, Pflugerville, San Angelo, Euless, DeSoto, Cedar Hill, Texarkana y muchas otras ciudades.

## Para quién es

- Personas en Texas que quieren atención seria sin el traslado.
- Pacientes de nuestros programas GLP-1 y TRT.
- Personas con condiciones crónicas que necesitan revisiones regulares.
- Pacientes en ciudades pequeñas o zonas rurales de Texas.
- Personas que viajan por trabajo.

## Privacidad y seguridad

Usamos una plataforma de video que cumple con HIPAA. Su información está cifrada y no se graba. La visita ocurre en vivo con un profesional de salud con licencia en Texas, y usted debe estar físicamente en Texas al momento de la consulta.

## Cobertura y siguiente paso

Aceptamos la mayoría de seguros. La cobertura de telesalud suele ser igual que la de una visita en persona, pero conviene verificar su plan. También hay opciones de pago directo; le explicaremos cualquier costo antes de la visita.

Llame al (832) 263-1582 o reserve en línea. La mayoría de los pacientes consigue una cita el mismo día o al día siguiente.`,
    image: 'https://static.wixstatic.com/media/c5947c_5dd1f026b97d4fe591fcc57e8dab7122~mv2.jpg',
    alt: 'Consultas de telesalud en Noble Health House Calls Texas',
    imageHint: 'telehealth virtual visit',
    icon: 'MonitorSmartphone',
    benefits: [
      'Citas el mismo día o al día siguiente en la mayoría de los casos',
      'Video que cumple con HIPAA, sin aplicaciones que descargar',
      'En todo Texas',
      'Aceptamos la mayoría de seguros',
      'Renovaciones, revisión de laboratorios y seguimientos por video',
    ],
    whoIsThisFor: [
      'Personas en Texas que quieren buena atención sin trasladarse',
      'Pacientes de nuestros programas GLP-1 y TRT',
      'Pacientes con condiciones crónicas que necesitan seguimiento regular',
      'Pacientes en ciudades rurales o lejanas de Texas',
      'Personas que viajan por trabajo',
    ],
    faq: [
      { question: '¿Es segura la telesalud?', answer: 'Sí. Usamos una plataforma de video que cumple con HIPAA. Su información está cifrada y nunca se graba.' },
      { question: '¿Pueden recetar por telesalud?', answer: 'En la mayoría de los casos, sí. Aplican las leyes de Texas y las reglas de la DEA; somos honestos cuando algo requiere una visita en persona.' },
      { question: '¿Puedo hacer telesalud desde otro estado?', answer: 'Actualmente tenemos licencia en Texas. Podemos atender a pacientes que estén físicamente en Texas al momento de la visita.' },
      { question: '¿Qué condiciones se pueden tratar por telesalud?', answer: 'La mayoría de los problemas que no son emergencias: infecciones urinarias, infecciones de senos paranasales, manejo de peso, seguimiento de TRT, revisiones de salud mental, renovación de recetas, revisión de laboratorios y atención primaria.' },
      { question: '¿Aceptan seguros para telesalud?', answer: 'Aceptamos la mayoría de seguros. Verificamos sus beneficios antes de la visita.' },
    ],
    relatedSlugs: ['ozempic', 'testosterone-therapy', 'primary-care'],
    modes: { telehealth: true, clinic: true, inHome: 'no' },
    keywords: [
      'telesalud texas',
      'telemedicina houston',
      'médico en línea texas',
      'consulta virtual houston',
      'doctor por video texas',
      'cita médica por internet houston',
    ],
  },

  {
    slug: 'transitional-care',
    title: 'Atención de transición después del hospital',
    shortTitle: 'Atención de transición',
    pitch: 'Coordinación del hospital a la casa para ayudarle a evitar un regreso al hospital.',
    summary:
      'Visitas de atención de transición después de una hospitalización. Lo vemos dentro de 48 a 72 horas del alta, revisamos sus medicamentos y coordinamos con salud en el hogar.',
    longDescription: `Volver a casa después del hospital debería ser la parte fácil. Rara vez lo es. Los medicamentos cambian, las citas de seguimiento se acumulan, la familia quiere ayudar pero no sabe qué preguntar y la agencia de salud en el hogar entrega un montón de papeles que nadie entiende.

Hacemos el trabajo importante y poco glamoroso de asegurarnos de que la transición sea ordenada.

## Qué hacemos

- Lo visitamos en casa dentro de 48 a 72 horas después del alta.
- Revisamos todos sus medicamentos: qué tomaba, qué cambió, qué debe suspender y qué debe empezar.
- Repasamos las instrucciones del alta con usted y su familia.
- Coordinamos con el equipo del hospital.
- Coordinamos con su agencia de salud en el hogar.
- Solicitamos análisis o estudios de imagen de seguimiento.
- Nos comunicamos con sus especialistas.
- Somos el número al que llama cuando algo no está bien.

## Por qué importa

Los reingresos al hospital son costosos, angustiantes y, en muchos casos, prevenibles. Las razones más comunes son errores con los medicamentos, citas de seguimiento perdidas y complicaciones que nadie detectó a tiempo. Nuestro trabajo es atender esas tres áreas.

## Para quién es

- Pacientes dados de alta de hospitales del área de Houston, incluidos Houston Methodist, Memorial Hermann, HCA Houston, St. Luke's, Texas Children's, MD Anderson, Ben Taub, LBJ y otros.
- Pacientes con insuficiencia cardíaca, EPOC, diabetes, derrame cerebral, fractura de cadera, sepsis o recuperación después de una cirugía.
- Familias que quieren que un profesional de salud organice el plan después del alta.

## Cómo involucrarnos

Pida al coordinador de casos del hospital que lo refiera a Noble Health House Calls. O llámenos directamente al (832) 263-1582. Podemos empezar el proceso antes del alta y verlo el mismo día que llegue a casa.

## Los primeros siete días

La primera semana en casa es la más delicada. Revisamos que los medicamentos nuevos estén disponibles y que la dosis coincida con lo que el hospital indicó. Confirmamos que tenga equipo médico, oxígeno o vendajes si los necesita, y que alguien pueda ayudarle con las citas. También revisamos signos de alarma específicos de su diagnóstico: aumento de hinchazón, falta de aire, fiebre, heridas que cambian o confusión.

## Trabajo con la familia

La familia suele ser quien nota los cambios primero. Explicamos qué observar, cuándo llamar a la oficina y cuándo llamar al 911. Dejamos un plan escrito y un número de contacto. Si varios familiares participan, coordinamos una llamada para que todos escuchen la misma información.

## Cómo medimos el progreso

En cada visita revisamos síntomas, medicamentos, presión arterial, peso cuando corresponde y adherencia al plan. Si algo no está funcionando, ajustamos. El objetivo no es solo evitar un reingreso, sino que la recuperación tenga sentido para el paciente y para su familia.

## Qué revisamos en la primera visita

Además de los medicamentos, revisamos signos de alarma, heridas, tolerancia a la comida y líquidos, oxígeno si lo usa, equipo médico en casa y quién le está ayudando. Confirmamos que tenga transporte y citas para sus especialistas. Si algo falta, lo resolvemos o lo escalamos.

## Cobertura y siguiente paso

Aceptamos la mayoría de seguros. Verificamos sus beneficios antes de la primera visita y le explicamos cualquier costo con anticipación. Si no tiene seguro, pregunte por las opciones de pago directo.

Llame al (832) 263-1582 o reserve en línea. Si sabe que va a recibir el alta, avísenos lo antes posible para organizar la visita.`,
    image: 'https://static.wixstatic.com/media/c5947c_9a347676f24749f9be796ec5c595ae2b~mv2.png',
    alt: 'Coordinación de atención de transición en Houston por Noble Health House Calls',
    imageHint: 'transitional care',
    icon: 'Home',
    benefits: [
      'Visita a domicilio dentro de 48 a 72 horas del alta',
      'Revisión y conciliación de medicamentos',
      'Coordinación con agencias de salud en el hogar',
      'Comunicación con el equipo del hospital',
      'Aceptamos la mayoría de seguros',
    ],
    whoIsThisFor: [
      'Pacientes recién dados de alta del hospital',
      'Pacientes con insuficiencia cardíaca, EPOC, diabetes, derrame cerebral o cirugía reciente',
      'Familias que necesitan ayuda para manejar la recuperación',
      'Agencias de salud en el hogar que buscan un socio clínico',
    ],
    faq: [
      { question: '¿Cuándo debo programar la primera visita?', answer: 'Dentro de 48 a 72 horas después del alta hospitalaria. Llámenos en cuanto sepa que va a regresar a casa.' },
      { question: '¿Se comunican con mi médico del hospital?', answer: 'Sí. Una parte clave de nuestro servicio es comunicarnos con su equipo de cuidado en el hospital para que el plan continúe sin interrupciones en casa.' },
      { question: '¿Trabajan con agencias de salud en el hogar?', answer: 'Sí, trabajamos con agencias de salud en el hogar en toda el área de Houston. Podemos recomendar una según su código postal y su seguro.' },
    ],
    relatedSlugs: ['primary-care', 'telehealth', 'iv-therapy'],
    modes: { telehealth: true, clinic: true, inHome: 'homebound' },
    keywords: [
      'atención de transición houston',
      'atención después del hospital houston',
      'coordinación de salud en el hogar houston',
      'visita médica después del alta houston',
    ],
  },

  {
    slug: 'mens-health',
    title: 'Salud integral para hombres',
    shortTitle: 'Salud para hombres',
    pitch: 'Una sola clínica para el hombre de Houston que ya se cansó de saltar entre especialistas.',
    summary:
      'Testosterona, disfunción eréctil, peso, cabello, detección de próstata, riesgo cardiovascular y salud mental. Una clínica, un expediente y un profesional de salud que lo conoce.',
    longDescription: `Muchos hombres mayores de 35 años en Houston tienen la misma experiencia con el sistema de salud: ven a su médico de atención primaria durante ocho minutos una vez al año, los refieren a urología por la testosterona, a cardiología por el colesterol, a dermatología por el cabello y a terapia por el estrés. Nadie habla con nadie. Nadie lee el expediente completo.

Nosotros lo hacemos diferente.

## Qué cubrimos

- **Hormonas:** testosterona, tiroides y cortisol.
- **Salud sexual:** tratamiento de disfunción eréctil, libido y fertilidad.
- **Peso:** medicamentos GLP-1, orientación sobre estilo de vida y apoyo con B12 o inyecciones lipotrópicas.
- **Cabello:** finasterida, dutasterida y minoxidil, por vía oral o tópica, con seguimiento.
- **Riesgo cardiovascular:** manejo de lípidos, presión arterial, ApoB, Lp(a) y referencias para estudios de calcio coronario cuando corresponde.
- **Detección de próstata:** PSA, examen rectal y referencias para resonancia magnética cuando está indicado.
- **Salud mental:** evaluación y coordinación con profesionales de salud mental.
- **Sueño:** detección de apnea del sueño y referencias para estudios del sueño en casa.
- **Detección de cáncer:** pruebas apropiadas para su edad, como colon, pulmón y piel.

## Por qué funciona

Un expediente. Un profesional de salud. Un número de teléfono. Conocemos su historia y no tiene que volver a explicarla en cada visita. Cuando necesita un especialista, lo referimos a alguien de confianza y seguimos involucrados en su cuidado.

## Cómo es la primera visita

Empezamos con una conversación completa sobre sus síntomas, antecedentes familiares, medicamentos, sueño, estrés y metas. Solicitamos análisis de laboratorio según lo que necesite. No recetamos desde un formulario ni prometemos resultados antes de evaluar. Si algo requiere la atención de un especialista, se lo decimos y coordinamos la referencia.

## Para quién es

- Hombres de 35 a 65 años en Houston que quieren una relación de largo plazo con un profesional de salud.
- Hombres cansados de pasar de especialista en especialista.
- Quienes quieren un solo lugar para manejar testosterona, peso, cabello y riesgo cardiovascular.
- Hombres que quieren hablar de salud sexual sin vergüenza y con respeto.

## Qué incluye la evaluación

La evaluación inicial revisa síntomas, antecedentes familiares, medicamentos, sueño, niveles de estrés y salud sexual. Según los hallazgos, solicitamos análisis de testosterona, tiroides, lípidos, glucosa, PSA y otros marcadores. No todos necesitan lo mismo. Si un síntoma requiere la opinión de cardiología, urología o salud mental, coordinamos la referencia y damos seguimiento.

## Seguimiento

La salud del hombre no se resuelve en una sola visita. Programamos seguimientos para revisar cómo responde usted al tratamiento, ajustar dosis y vigilar efectos secundarios. También revisamos presión arterial, peso y resultados de laboratorio. Si algo no está funcionando, cambiamos el plan en lugar de repetir la misma receta.

## Confidencialidad

Las conversaciones sobre salud sexual, testosterona o salud mental son privadas. Su información se maneja de acuerdo con HIPAA y solo la revisa el equipo involucrado en su cuidado.

## Seguridad y cobertura

Revisamos interacciones entre medicamentos, antecedentes familiares y riesgos antes de recomendar cualquier tratamiento. Si necesita estudios adicionales o la opinión de un especialista, lo coordinamos.

Aceptamos la mayoría de seguros. Verificamos sus beneficios antes de la primera visita y le explicamos cualquier costo con anticipación. También hay opciones de pago directo.

## Evidencia

Medicare cubre el monitoreo fisiológico remoto para condiciones crónicas y agudas bajo los códigos CPT 99453, 99454, 99457 y 99458. El programa requiere una relación establecida con el paciente, consentimiento y al menos dos días de lecturas por período de 30 días.

Estudios de monitoreo en el hogar reportan menos hospitalizaciones y reingresos. Un estudio multicéntrico de JMIR de 2025 reportó 48% menos hospitalizaciones, y JMIR Formative Research de 2024 reportó 58% menos reingresos. Fuentes: cms.gov/medicare/coverage/telehealth/remote-patient-monitoring y hpg.health/remote-patient-monitoring.

## Siguiente paso

Llame al (832) 263-1582 o reserve en línea. Si lleva años sintiéndose mal y nadie ha revisado el panorama completo, empecemos por ahí.`,
    image: 'https://static.wixstatic.com/media/c5947c_5b3c0dd744d14d74897081c0eb531bc0~mv2.jpg',
    alt: 'Clínica de salud para hombres en Houston en Noble Health House Calls',
    imageHint: 'mens health',
    icon: 'TestTube2',
    benefits: [
      'Un profesional de salud, un expediente y un número de teléfono',
      'TRT, disfunción eréctil, peso, cabello, riesgo cardiovascular y salud mental',
      'Citas el mismo día o al día siguiente',
      'Aceptamos la mayoría de seguros',
      'Coordinación con especialistas cuando hace falta',
    ],
    whoIsThisFor: [
      'Hombres de 35 a 65 años en Houston',
      'Hombres que quieren una relación de largo plazo con su profesional de salud',
      'Hombres que prefieren atención coordinada en lugar de múltiples especialistas',
    ],
    faq: [
      { question: '¿Necesito una referencia?', answer: 'No. No necesita referencia; puede reservar directamente con nosotros.' },
      { question: '¿Puede venir mi esposa o pareja a la visita?', answer: 'Sí. Fomentamos la participación de la pareja, especialmente en las decisiones sobre TRT.' },
      { question: '¿Recetan finasterida?', answer: 'Sí. Vigilamos los efectos secundarios y ajustamos el tratamiento si es necesario.' },
    ],
    relatedSlugs: ['testosterone-therapy', 'ozempic', 'primary-care', 'telehealth'],
    modes: { telehealth: true, clinic: true, inHome: 'homebound' },
    keywords: [
      'salud para hombres houston',
      'clínica para hombres houston',
      'testosterona baja houston',
      'disfunción eréctil houston',
      'clínica de trt houston',
      'salud masculina houston',
    ],
  },

  {
    slug: 'weight-loss-injections',
    title: 'Inyecciones para bajar de peso e inyecciones lipotrópicas',
    shortTitle: 'Inyecciones de peso',
    pitch: 'Inyecciones de B12, complejo B y lipotrópicas MIC como complemento de su plan de pérdida de peso.',
    summary:
      'Inyecciones de B12, complejo B y lipotrópicas MIC como parte de un plan integral de pérdida de peso. En la clínica o a domicilio.',
    longDescription: `Las inyecciones adecuadas, en el momento adecuado, pueden hacer que un programa de pérdida de peso funcione mejor. La B12 y el complejo B apoyan la energía y el metabolismo. La mezcla lipotrópica MIC, con metionina, inositol y colina, apoya el metabolismo de las grasas en el hígado.

No son magia. No sustituyen una alimentación adecuada, el ejercicio ni, cuando corresponde, un medicamento GLP-1. Pero combinadas con un plan real, ayudan.

## Qué ofrecemos

- **Inyección de B12** (metilcobalamina, intramuscular) — semanal. Energía, estado de ánimo y producción de glóbulos rojos.
- **Inyección de complejo B** — semanal. Energía, metabolismo y apoyo al sistema nervioso.
- **Inyección lipotrópica MIC** — semanal o dos veces por semana. Apoya el metabolismo de las grasas en el hígado. A menudo se combina con B12.

## Cuándo agregarlas

- Está en nuestro programa GLP-1 y quiere apoyo adicional.
- Está en déficit calórico y se siente sin energía.
- Es deportista y está en una fase de definición.
- Tiene deficiencia de B12, que comprobamos con un análisis.

## Cómo es la visita

La mayoría de las inyecciones toma unos cinco minutos. Revisamos su historial y sus medicamentos, confirmamos que no haya una contraindicación y aplicamos la inyección con técnica estéril. Si viene a la clínica de Katy, puede entrar y salir rápido. Si prefiere el servicio móvil, vamos a su casa u oficina dentro del área de Houston con reservación anticipada.

## Seguridad

Las inyecciones de vitaminas no son adecuadas para todas las personas. Si tiene una alergia conocida a algún componente, una condición médica que requiera precaución o está embarazada o en lactancia, díganoslo antes de reservar. No administramos inyecciones sin una breve evaluación.

## Cómo se combinan con su plan

Las inyecciones no reemplazan un medicamento GLP-1 ni una alimentación adecuada. Si está en nuestro programa de pérdida de peso, las usamos como apoyo para la energía y el metabolismo. Si no está en el programa, primero evaluamos si existe una deficiencia de B12 o una razón clínica para usarlas. No recetamos inyecciones a quien no las necesita.

## Qué esperar

La aplicación es rápida. Algunas personas sienten más energía en los días siguientes; otras no notan un cambio inmediato. La B12 y el complejo B no producen pérdida de peso por sí solos. Si tiene una deficiencia, reponemos el nivel y revisamos los análisis según sea necesario. La constancia importa más que la dosis alta.

## Quién debe tener precaución

Las personas con alergias a algún componente, problemas hepáticos o renales, embarazo o lactancia deben hablar con nosotros antes de recibir una inyección. También revisamos otros suplementos y medicamentos para evitar duplicaciones.

## Seguimiento

Si las inyecciones forman parte de un plan más amplio, revisamos el progreso en las visitas de seguimiento. Si no están ayudando o aparecen efectos secundarios, las suspendemos. El objetivo es que el plan sea útil, no que se vuelva una rutina sin sentido.

## Cobertura y siguiente paso

Aceptamos la mayoría de seguros. La cobertura de estas inyecciones varía según el plan; le explicaremos cualquier costo antes de reservar. También hay opciones de pago directo.

Llame al (832) 263-1582 o reserve en línea. Si no sabe si las inyecciones son adecuadas para usted, pregúntenos y le daremos una recomendación honesta.`,
    image: 'https://static.wixstatic.com/media/c5947c_a64e9bef21834853add76e6071dfdb42~mv2.png',
    alt: 'Inyecciones para bajar de peso e inyecciones lipotrópicas en Houston',
    imageHint: 'weight loss injections',
    icon: 'Sparkles',
    benefits: [
      'B12, complejo B e inyecciones lipotrópicas MIC',
      'En la clínica de Katy o a domicilio',
      'Citas de cinco minutos',
      'Se combinan con nuestro programa GLP-1',
      'Evaluación breve antes de cada aplicación',
    ],
    whoIsThisFor: [
      'Pacientes de nuestro programa GLP-1 para pérdida de peso',
      'Deportistas en fase de definición',
      'Personas con deficiencia de B12 o cansancio',
      'Pacientes que buscan apoyo adicional para su plan de peso',
    ],
    faq: [
      { question: '¿Con qué frecuencia?', answer: 'Semanal para la mayoría de las personas. Dos veces por semana en protocolos más intensivos.' },
      { question: '¿Duele?', answer: 'Se siente un pinchazo rápido. La aplicación toma unos cinco minutos.' },
      { question: '¿El seguro las cubre?', answer: 'Aceptamos la mayoría de seguros. La cobertura de estas inyecciones varía según el plan; le explicaremos cualquier costo antes de reservar.' },
    ],
    relatedSlugs: ['ozempic', 'iv-therapy'],
    modes: { telehealth: false, clinic: true, inHome: 'yes' },
    keywords: [
      'inyecciones de b12 houston',
      'inyecciones lipotrópicas houston',
      'inyecciones para bajar de peso houston',
      'inyecciones de vitaminas houston',
      'complejo b houston',
    ],
  },

  {
    slug: 'remote-patient-monitoring',
    title: 'Noble Connect: monitoreo remoto de pacientes',
    shortTitle: 'Noble Connect',
    pitch: 'Monitoreo clínico entre visitas a domicilio, instalado en su casa por el profesional de salud que lo conoce.',
    summary:
      'Noble Connect es monitoreo remoto para pacientes que necesitan un seguimiento más cercano que una visita mensual. Un profesional de salud instala dispositivos conectados durante una visita a domicilio, revisa las tendencias entre visitas y da aviso a una llamada o a otra visita cuando algo cambia.',
    longDescription: `Una visita a domicilio termina cuando el profesional de salud cruza la puerta. Las semanas entre visitas son el momento en que las condiciones crónicas se descontrolan, los medicamentos dejan de funcionar y los problemas pequeños se convierten en viajes al hospital.

Noble Connect cierra esa brecha.

## Qué es

Noble Connect es un programa de monitoreo remoto para pacientes establecidos con nuestra práctica. Durante una visita a domicilio, su profesional de salud instala dispositivos conectados que registran datos de salud en casa. El equipo de cuidado revisa las lecturas entre visitas, para detectar tendencias cuando todavía son pequeñas.

No es un servicio de emergencia y no reemplaza una visita. Es la capa de observación que queda entre una visita y la siguiente.

## A quién ayuda

- Pacientes con dificultad para salir de casa que viven con una condición crónica y necesitan un seguimiento más cercano que las visitas mensuales.
- Pacientes en las primeras semanas después de un alta hospitalaria, cuando el riesgo de reingreso es más alto.
- Pacientes en un programa GLP-1 que quieren que su respuesta se revise entre las visitas mensuales.
- Pacientes en terapia de testosterona que necesitan monitoreo periódico y un profesional que actúe según los resultados.
- Familias que coordinan el cuidado desde otra ciudad y quieren que un profesional observe entre visitas.

## Cómo funciona

1. **Instalación durante una visita a domicilio.** Su profesional de salud lleva los dispositivos, los configura y le muestra a usted o a su familia cómo usarlos. No se necesita experiencia técnica.
2. **Lecturas diarias en casa.** Usted toma una lectura breve como parte de su rutina. Los datos se transmiten de forma segura a su equipo de cuidado.
3. **Revisión y aviso.** Su profesional de salud revisa las tendencias. Si algo parece fuera de lo normal, lo llamamos, ajustamos el plan o programamos otra visita.

## Qué recibe

- Un profesional de salud que ya conoce su expediente revisando sus datos, no un centro de llamadas externo.
- Una línea directa con la práctica para preguntas entre visitas.
- Un resumen periódico que puede compartir con su familia o con otro proveedor de atención.
- Coordinación con su farmacia, laboratorios y agencia de salud en el hogar cuando hace falta.

## Cobertura

Aceptamos la mayoría de seguros. Verificamos sus beneficios antes de inscribirse y le explicamos cualquier costo antes de que empiece el programa. La cobertura depende de su plan y de su elegibilidad clínica.

## Privacidad y seguridad

Noble Connect cumple con HIPAA. Los datos se transmiten de forma segura y solo los revisa su equipo de cuidado. No se monitorea de forma continua en tiempo real y no es un servicio de emergencia. Para dolor en el pecho, dificultad para respirar, síntomas de derrame cerebral o una lesión grave, llame al 911.

## Para quién no es

Noble Connect no es para pacientes que necesitan monitoreo hospitalario continuo ni sustituye la atención de emergencia. Tampoco es adecuado para personas que no son pacientes establecidos con nuestra práctica; empezamos con una visita para que el profesional de salud pueda establecer una base.

## Evidencia

Medicare cubre el monitoreo fisiológico remoto para condiciones crónicas y agudas bajo los códigos CPT 99453, 99454, 99457 y 99458. El programa requiere una relación establecida con el paciente, consentimiento y al menos dos días de lecturas por período de 30 días.

Estudios de monitoreo en el hogar reportan menos hospitalizaciones y reingresos. Un estudio multicéntrico de JMIR de 2025 reportó 48% menos hospitalizaciones, y JMIR Formative Research de 2024 reportó 58% menos reingresos. Fuentes: cms.gov/medicare/coverage/telehealth/remote-patient-monitoring y hpg.health/remote-patient-monitoring.

## Siguiente paso

Llame al (832) 263-1582 o reserve una visita. Confirmaremos si Noble Connect se adapta a su situación y verificaremos sus beneficios antes de comenzar.`,
    image: '/images/hero/remote-monitoring.webp',
    alt: 'Paciente usando un dispositivo de monitoreo conectado en casa con Noble Connect en Houston',
    imageHint: 'remote patient monitoring home visit',
    icon: 'MonitorSmartphone',
    benefits: [
      'Dispositivos instalados por su profesional de salud durante una visita a domicilio',
      'Lecturas revisadas entre visitas por su equipo de cuidado',
      'Línea directa con la práctica para preguntas',
      'Aviso a una llamada u otra visita cuando hace falta',
      'Coordinación con laboratorios, farmacia y salud en el hogar',
      'Transmisión y revisión que cumplen con HIPAA',
    ],
    whoIsThisFor: [
      'Pacientes con dificultad para salir de casa y una condición crónica',
      'Pacientes en las primeras semanas después de un alta hospitalaria',
      'Pacientes en un programa GLP-1 para pérdida de peso',
      'Pacientes en terapia de testosterona que necesitan monitoreo',
      'Familias que coordinan el cuidado desde otra ciudad',
    ],
    faq: [
      { question: '¿Qué es Noble Connect?', answer: 'Noble Connect es monitoreo remoto de pacientes para pacientes establecidos. Un profesional de salud instala dispositivos conectados durante una visita a domicilio y revisa los datos entre visitas.' },
      { question: '¿Necesito tener dificultad para salir de casa?', answer: 'No. Noble Connect está disponible para pacientes establecidos que necesitan un seguimiento más cercano, tengan o no dificultad para salir de casa.' },
      { question: '¿Alguien está observando en tiempo real?', answer: 'No. Su equipo de cuidado revisa las lecturas entre visitas. No es monitoreo hospitalario continuo y no es un servicio de emergencia.' },
      { question: '¿El seguro lo cubre?', answer: 'Aceptamos la mayoría de seguros. La cobertura depende de su plan y de su elegibilidad clínica. Verificamos sus beneficios antes de inscribirse y le explicamos cualquier costo con anticipación.' },
      { question: '¿Qué pasa si una lectura parece preocupante?', answer: 'Su profesional de salud lo llama, ajusta el plan o programa otra visita. Si es una emergencia, llame al 911.' },
      { question: '¿Pueden ver los datos mis familiares?', answer: 'Con su permiso, podemos compartir un resumen periódico con un familiar u otro proveedor de atención involucrado en su cuidado.' },
      { question: '¿Necesito Wi-Fi?', answer: 'Algunos dispositivos funcionan con conexión celular, así que no siempre se necesita Wi-Fi. Confirmamos qué funciona en su casa durante la instalación.' },
      { question: '¿Necesito una visita antes de inscribirme?', answer: 'Sí. Noble Connect es para pacientes establecidos. Empezamos con una visita para que el profesional de salud establezca una base y confirme la elegibilidad.' },
      { question: '¿Qué dispositivos se usan?', answer: 'Dispositivos conectados que registran datos de salud en casa y los transmiten de forma segura. Confirmamos qué se adapta a su situación durante la instalación. El programa no es para emergencias.' },
    ],
    relatedSlugs: ['primary-care', 'transitional-care', 'ozempic'],
    modes: { telehealth: true, clinic: true, inHome: 'yes' },
    keywords: [
      'monitoreo remoto de pacientes houston',
      'rpm houston',
      'monitoreo remoto a domicilio houston',
      'noble connect',
      'seguimiento remoto de pacientes houston',
    ],
  },
];

export const serviceBySlugEs = Object.fromEntries(
  servicesEs.map((service) => [service.slug, service]),
) as Record<string, Service>;
