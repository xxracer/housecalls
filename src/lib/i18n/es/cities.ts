import type { City } from '@/lib/cities';

/**
 * Datos de ciudades en español para las páginas de áreas de servicio.
 *
 * Los campos slug, name, region, serviceModes y localColor se mantienen
 * idénticos al catálogo en inglés. La descripción para buscadores se
 * construye de forma adaptativa para mantenerse entre 140 y 160
 * caracteres, sin importar la longitud del nombre del servicio.
 */
const cityMetaEs = (serviceName: string, city: string) => {
  const long = `${serviceName} en ${city}, TX — visitas a domicilio para pacientes elegibles, telesalud y clínica en Katy. Aceptamos la mayoría de seguros.`;
  const short = `${serviceName} en ${city}, TX — visitas a domicilio para elegibles y telesalud. Aceptamos la mayoría de seguros.`;
  const fillers = [
    ' Atención cercana.',
    ' Coordinamos su atención.',
    ' Reserve su visita.',
    ' Llame para reservar.',
  ];

  const pad = (base: string) => {
    let text = base;
    for (const filler of fillers) {
      if (text.length >= 140) break;
      if (text.length + filler.length <= 160) text += filler;
    }
    return text;
  };

  return long.length <= 160 ? pad(long) : pad(short);
};

export const citiesEs: City[] = [
  {
    slug: 'houston',
    name: 'Houston',
    region: 'Harris',
    countyLine: 'Condado de Harris, el corazón del área metropolitana',
    shortHook: 'Desde The Heights hasta el Centro Médico, cubrimos todo Houston.',
    paragraphs: [
      'Houston es la ciudad más grande de Texas y una de las más extendidas del país, y por eso empezamos una clínica de visitas a domicilio aquí. Si vive en The Heights, trabaja en el Energy Corridor y el pediatra de su hijo está en el Centro Médico, encontrar tiempo para cruzar la ciudad por una cita médica es la mitad de la batalla.',
      'La mayoría de nuestros pacientes de Houston empieza con una visita de telesalud de 30 minutos. Solicitamos análisis en un Quest o LabCorp cerca de su casa u oficina. Para pacientes con dificultad para salir de casa, enviamos un profesional a su hogar en cualquier vecindario del Condado de Harris: River Oaks, Memorial, Montrose, Bellaire, West University, el área de Galleria, Midtown, el Centro Médico, Energy Corridor y Clear Lake.',
      'El calor del verano y las agendas de trabajo se juntan en Houston. Muchos pacientes posponen su salud y deciden en mayo que quieren hacer algo. Es un buen momento para empezar un programa con un profesional que ajuste el plan según su respuesta.',
    ],
    nearby: ['Memorial', 'River Oaks', 'The Heights', 'Montrose', 'Midtown', 'Galleria', 'Medical Center', 'Bellaire', 'West University', 'Energy Corridor', 'Clear Lake', 'Katy', 'Sugar Land'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityMetaEs(s, 'Houston'),
    localColor: ['I-10', 'I-45', 'I-69 / US-59', '290', 'the Grand Parkway (99)', 'Westheimer', 'Energy Corridor', 'Texas Medical Center', 'Memorial Park', 'Galleria'],
  },
  {
    slug: 'katy',
    name: 'Katy',
    region: 'Harris',
    countyLine: 'Oeste del Condado de Harris, donde la pradera se encuentra con los suburbios',
    shortHook: 'Nuestra base: clínica en S Mason Rd y visitas a domicilio en Cinco Ranch y más allá.',
    paragraphs: [
      'Katy es nuestra casa. Nuestra clínica está en 1618 S Mason Rd, dentro del centro comercial Mason Creek, a dos minutos de I-10 por la salida FM 1463. Pacientes de Cinco Ranch, Seven Meadows, Firethorne, Cross Creek Ranch, Grayson Lakes, Kelliwood, Nottingham Country y las zonas más antiguas de Katy, cerca de I-10 y Pin Oak, pasan por esa clínica.',
      'Muchas familias de Katy tienen padres profesionales que quieren atención cercana sin manejar 30 minutos a Houston. La clínica funciona bien para eso: entrada y salida en 30 minutos, estacionamiento gratis y sin sala de espera llena. También programamos más visitas a domicilio en Katy porque muchas comunidades planificadas tienen padres retirados cerca. Si tiene un familiar en Cinco Ranch, Seven Meadows o una comunidad para mayores de 55 años, pregunte por nuestro programa para pacientes con dificultad para salir de casa.',
    ],
    nearby: ['Cinco Ranch', 'Seven Meadows', 'Firethorne', 'Cross Creek Ranch', 'Kelliwood', 'Nottingham Country', 'Pine Mill Ranch', 'Elyson', 'Cane Island'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityMetaEs(s, 'Katy'),
    localColor: ['I-10', 'FM 1463', 'S Mason Rd', 'Cinco Ranch Blvd', 'Bayou Creek', 'Katy Mills', 'LaCenterra', 'Mason Creek', 'H-E-B on Pin Oak'],
  },
  {
    slug: 'sugar-land',
    name: 'Sugar Land',
    region: 'Fort Bend',
    countyLine: 'Condado de Fort Bend, al suroeste de Houston',
    shortHook: 'Atención cercana para profesionales, familias y jubilados de Sugar Land.',
    paragraphs: [
      'Sugar Land es uno de los suburbios de más rápido crecimiento y mayores ingresos del país. Nuestra mezcla de pacientes lo refleja: profesionales de 30 y 40 años del sector energético, la salud y la tecnología, además de una comunidad grande de jubilados en Telfair, Riverstone y Sweetwater.',
      'La mayoría de los pacientes de Sugar Land empieza por telesalud y luego solicita análisis en un Quest o LabCorp cerca de Sugar Land Town Square o del corredor de Highway 6. Para TRT y pérdida de peso, podemos hacer todo por telesalud y enviar los medicamentos a su casa. Para visitas a domicilio atendemos todo Sugar Land, incluidos Telfair, Riverstone, Sweetwater, First Colony, New Territory, Greatwood y Sienna. Las carreteras de Fort Bend suelen facilitar los traslados de nuestro equipo en horas pico, lo que ayuda a reducir las esperas de pacientes con dificultad para salir.',
    ],
    nearby: ['Telfair', 'Riverstone', 'Sweetwater', 'First Colony', 'New Territory', 'Greatwood', 'Sienna', 'Missouri City', 'Stafford'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityMetaEs(s, 'Sugar Land'),
    localColor: ['US-90A', 'Highway 6', '59 South', 'Sugar Land Town Square', 'Smart Financial Centre', 'First Colony Mall', 'Telfair Blvd', 'University Boulevard'],
  },
  {
    slug: 'the-woodlands',
    name: 'The Woodlands',
    region: 'Montgomery',
    countyLine: 'Condado de Montgomery, al norte de Houston por I-45',
    shortHook: 'Atención médica cercana para The Woodlands, desde Cochran\'s Crossing hasta Creekside.',
    paragraphs: [
      'The Woodlands es una comunidad planificada, y los pacientes que vemos allí suelen ser profesionales ocupados, ejecutivos de empresas del Waterway y ExxonMobil, parejas jubiladas en Panther Creek y Carlton Woods, y muchas familias jóvenes en Alden Bridge y Creekside.',
      'El trayecto de The Woodlands a nuestra clínica de Katy es de 45 minutos a una hora, según el tráfico de I-45, así que la mayoría de los pacientes usa telesalud. Solicitamos análisis en un Quest local en The Woodlands o Conroe y enviamos los medicamentos a su casa. Para pacientes con dificultad para salir de casa, atendemos todo The Woodlands, incluidos Cochran\'s Crossing, Panther Creek, Indian Springs, Alden Bridge, Sterling Ridge, Carlton Woods y Creekside Park, además de Conroe, Shenandoah, Oak Ridge North y el resto del Condado de Montgomery. Las rutas por Woodlands Parkway y Research Forest facilitan las visitas. La comunidad también tiene muchos jubilados activos que valoran una atención cómoda, sin traslados largos y predecibles.',
    ],
    nearby: ['Cochran\'s Crossing', 'Panther Creek', 'Indian Springs', 'Alden Bridge', 'Sterling Ridge', 'Creekside Park', 'Carlton Woods', 'Conroe', 'Shenandoah'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityMetaEs(s, 'The Woodlands'),
    localColor: ['I-45', 'Woodlands Parkway', 'Research Forest', 'Cochran\'s Crossing', 'Lake Woodlands', 'Market Street', 'The Waterway', 'Tamina'],
  },
  {
    slug: 'pearland',
    name: 'Pearland',
    region: 'Brazoria',
    countyLine: 'Condado de Brazoria, al sur de Houston',
    shortHook: 'Una alternativa de telesalud para Pearland.',
    paragraphs: [
      'Pearland es una de las ciudades de más rápido crecimiento en Texas. Muchos de nuestros pacientes de Pearland son personas que viajan a diario al Centro Médico o al centro de Houston y no quieren tomar medio día libre por una cita médica. La telesalud funciona muy bien para eso.',
      'Atendemos Pearland por telesalud y, para pacientes con dificultad para salir de casa, hacemos visitas a domicilio en Shadow Creek Ranch, Silverlake, Southdown, Sunrise Lakes y las zonas más antiguas cerca de Broadway. Solicitamos análisis en un Quest o LabCorp local y enviamos los medicamentos a su casa. Nuestra clínica de Katy está a unos 30 a 40 minutos de Pearland, según el tráfico de Hwy 288, así que muchos pacientes hacen la primera visita por video y solo van a la clínica si se necesita un procedimiento en persona.',
    ],
    nearby: ['Shadow Creek Ranch', 'Silverlake', 'Southdown', 'Sunrise Lakes', 'Friendswood', 'Alvin', 'Manvel'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityMetaEs(s, 'Pearland'),
    localColor: ['Hwy 288', 'Broadway', 'Shadow Creek Parkway', 'Pearland Town Center', 'Hwy 35'],
  },
  {
    slug: 'cypress',
    name: 'Cypress',
    region: 'Harris',
    countyLine: 'Noroeste del Condado de Harris, por US-290',
    shortHook: 'Cypress a Houston en 25 minutos, pero ¿quién quiere manejar? Mejor por telesalud.',
    paragraphs: [
      'Cypress creció muchísimo en los últimos 15 años. El corredor de US-290, desde Jersey Village hasta Fairfield, Blackhorse Ranch, Towne Lake, Bridgeland y Copperfield, está lleno de familias jóvenes y hogares con dos ingresos. La mayoría de nuestros pacientes de Cypress usa telesalud por comodidad.',
      'Solicitamos análisis en el Quest sobre la 290 o en el LabCorp de Cypress, y la mayoría de los pacientes recibe resultados en dos o tres días. Enviamos los medicamentos, como semaglutida, tirzepatida o testosterona, directamente a su casa en Cypress. También hay visitas a domicilio para pacientes con dificultad para salir en Fairfield, Blackhorse Ranch, Towne Lake, Bridgeland, Copperfield y Coles Crossing. Las rutas por Hwy 6 y Cypress Creek permiten llegar a la mayoría de estos vecindarios.',
    ],
    nearby: ['Fairfield', 'Blackhorse Ranch', 'Towne Lake', 'Bridgeland', 'Copperfield', 'Coles Crossing', 'Jersey Village', 'Cypress Fairbanks'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityMetaEs(s, 'Cypress'),
    localColor: ['US-290', 'Hwy 6', 'Fairfield Place', 'Towne Lake Blvd', 'Bridgeland Creek', 'Cypress Creek', 'Blackhorse Golf Club'],
  },
  {
    slug: 'spring',
    name: 'Spring',
    region: 'Harris',
    countyLine: 'Norte del Condado de Harris, entre I-45 e I-69',
    shortHook: 'Los pacientes de Spring hacen todo por telesalud. Es la forma más fácil.',
    paragraphs: [
      'Spring es una comunidad larga y estrecha que va de I-45 al este hasta I-69 / US-59, con la Grand Parkway cruzándola. Ya sea que viva en Spring Hills, Gleannloch Farms, Champion Forest o Augusta Pines, nuestro programa de telesalud funciona igual: visita por video, solicitud de análisis, receta y seguimiento mensual.',
      'Para pacientes con dificultad para salir de casa, cubrimos todo Spring y el área de Champions y Klein. También atendemos por telesalud los códigos postales 77373, 77379, 77388, 77389, 77386 y 77380. Solicitamos análisis en laboratorios locales y enviamos los medicamentos a su casa. Las rutas por Spring Stuebner, Kuykendahl y Champion Forest Dr hacen accesibles las visitas a domicilio en la mayoría de los vecindarios, de forma segura.',
    ],
    nearby: ['Spring Hills', 'Gleannloch Farms', 'Champion Forest', 'Augusta Pines', 'Klein', 'Champions', 'The Woodlands'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityMetaEs(s, 'Spring'),
    localColor: ['I-45', 'I-69 / US-59', 'Grand Parkway (99)', 'Spring Stuebner', 'Kuykendahl', 'Gleannloch', 'Champion Forest Dr'],
  },
  {
    slug: 'tomball',
    name: 'Tomball',
    region: 'Harris',
    countyLine: 'Noroeste del Condado de Harris, el lado de Old Town por la 249',
    shortHook: 'La opción de visitas a domicilio en Tomball: hospitalidad de pueblo con medicina moderna.',
    paragraphs: [
      'Tomball conservó su identidad de pueblo pequeño aunque los suburbios se extendieron por la 249. Vemos una mezcla de familias que llevan años en Tomball y recién llegados a las comunidades planificadas cerca de la 99, como Wildwood at NorthPointe, Lakes at Creekside y Raburn Reserve.',
      'La telesalud funciona muy bien para la mayoría de los pacientes de Tomball. Las visitas a domicilio están disponibles para pacientes con dificultad para salir en los corredores de la 249, la 2920, la 2978 y la 99, incluida el área de Vintage Park, que sigue dentro de Tomball ISD. Solicitamos análisis a lo largo de TX-249 o FM 2920 y enviamos los medicamentos a su casa. Nuestra clínica de Katy está a unos 30 a 40 minutos al sur, según el tráfico, y el centro de Tomball, cerca de Main St y Tomball Depot, sigue siendo un punto de referencia fácil.',
    ],
    nearby: ['Wildwood at NorthPointe', 'Lakes at Creekside', 'Raburn Reserve', 'Vintage Park', 'The Woodlands'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityMetaEs(s, 'Tomball'),
    localColor: ['TX-249', 'FM 2920', 'Hufsmith-Kohrville', 'Main St Tomball', 'Tomball Depot'],
  },
  {
    slug: 'league-city',
    name: 'League City',
    region: 'Galveston',
    countyLine: 'Condado de Galveston, entre Houston y Galveston',
    shortHook: 'De League City a Houston, no gracias: hágalo por telesalud.',
    paragraphs: [
      'League City es la ciudad más grande del Condado de Galveston y un lugar popular para quienes viajan a diario al Centro Médico o al centro de Houston por I-45 South. El trayecto ya es bastante largo; agregar una visita médica encima lo hace más pesado.',
      'Nuestro programa de telesalud fue pensado para personas como los residentes de League City. Hacemos todo por video, solicitamos análisis en el Quest local de League City o sobre FM 646, y enviamos los medicamentos a su puerta. Para pacientes con dificultad para salir de casa, hay visitas a domicilio en League City, Friendswood, Clear Lake, Kemah, Seabrook, Dickinson y el resto del área de la bahía. Las rutas por FM 518, League City Parkway, Hwy 96 y NASA Parkway facilitan la coordinación.',
    ],
    nearby: ['Clear Lake', 'Friendswood', 'Kemah', 'Seabrook', 'Dickinson', 'Webster', 'Nassau Bay', 'El Lago'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityMetaEs(s, 'League City'),
    localColor: ['I-45 South', 'FM 646', 'FM 518', 'League City Parkway', 'Hwy 96', 'Clear Lake', 'NASA Parkway'],
  },
  {
    slug: 'missouri-city',
    name: 'Missouri City',
    region: 'Fort Bend',
    countyLine: 'Condado de Fort Bend, justo al suroeste de Houston',
    shortHook: 'Missouri City: la comunidad más diversa de Fort Bend, y atendemos toda.',
    paragraphs: [
      'Missouri City es una de las ciudades más diversas del país, y nuestra mezcla de pacientes lo refleja. Vemos pacientes en Sienna, Riverstone, Lake Olympia, Quail Valley y las zonas más antiguas cerca de Highway 6.',
      'Para la mayoría de los pacientes de Missouri City, la telesalud es la opción más fácil. Solicitamos análisis en el Quest de Highway 6 o en el LabCorp de Murphy Road, y enviamos los medicamentos directamente a su casa. Para pacientes con dificultad para salir de casa, cubrimos todo Missouri City, además de Stafford, Sugar Land y el resto del Condado de Fort Bend. Las rutas por FM 1092, Sienna Parkway y Lake Olympia Pkwy permiten llegar a la mayoría de las comunidades, sin traslados largos.',
    ],
    nearby: ['Sienna', 'Riverstone', 'Lake Olympia', 'Quail Valley', 'Stafford', 'Sugar Land', 'Fresno'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityMetaEs(s, 'Missouri City'),
    localColor: ['Highway 6', 'Murphy Road', 'FM 1092', 'Lake Olympia Pkwy', 'Sienna Parkway', 'Trammel Fresno Rd'],
  },
  {
    slug: 'friendswood',
    name: 'Friendswood',
    region: 'Galveston',
    countyLine: 'Límite de los condados de Galveston y Harris, al sur de Houston',
    shortHook: 'Friendswood: pueblo pequeño, atención cercana.',
    paragraphs: [
      'Friendswood está justo en el límite de los condados de Harris y Galveston, y a nuestros pacientes les gusta la sensación de pueblo pequeño. Vemos familias que llevan generaciones aquí y recién llegados que se mudaron por las escuelas.',
      'La telesalud funciona muy bien para la mayoría de los pacientes de Friendswood. Para pacientes con dificultad para salir de casa, hay visitas a domicilio en Friendswood, Pearland, Clear Lake y League City. Solicitamos análisis en un Quest o LabCorp sobre FM 518 y enviamos los medicamentos a su casa. Nuestra clínica de Katy está a unos 40 minutos, así que la mayoría de los pacientes usa visitas por video a menos que se necesite un examen en persona, por ejemplo cerca de FM 2351, Blackhawk Blvd o Friendswood Drive.',
    ],
    nearby: ['Pearland', 'Clear Lake', 'League City', 'Webster', 'Alvin'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityMetaEs(s, 'Friendswood'),
    localColor: ['FM 518', 'FM 2351', 'Blackhawk Blvd', 'Friendswood Drive'],
  },
  {
    slug: 'pasadena',
    name: 'Pasadena',
    region: 'Harris',
    countyLine: 'Sureste del Condado de Harris',
    shortHook: 'La base industrial de Pasadena merece atención primaria de verdad.',
    paragraphs: [
      'Pasadena es el hogar de la industria petroquímica a lo largo del Ship Channel, y nuestros pacientes allí son una mezcla de trabajadores de refinerías, maestros, enfermeras y familias que llevan generaciones en Pasadena.',
      'Para la mayoría de los pacientes de Pasadena, la telesalud es el punto de partida adecuado. Solicitamos análisis en un Quest o LabCorp local, hay varios sobre Spencer Hwy y Fairmont Pkwy, y enviamos los medicamentos directamente a su casa. También hay visitas a domicilio para pacientes con dificultad para salir en Pasadena, Deer Park, La Porte, Seabrook y el resto del sureste del Condado de Harris. Las rutas por Pasadena Blvd, Red Bluff y Vista Rd facilitan el acceso a los vecindarios, y sin complicaciones.',
    ],
    nearby: ['Deer Park', 'La Porte', 'Seabrook', 'Clear Lake', 'Webster', 'Baytown'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityMetaEs(s, 'Pasadena'),
    localColor: ['Spencer Hwy', 'Fairmont Pkwy', 'Pasadena Blvd', 'Ship Channel', 'Red Bluff', 'Vista Rd'],
  },
  {
    slug: 'humble',
    name: 'Humble',
    region: 'Harris',
    countyLine: 'Noreste del Condado de Harris, cerca del aeropuerto IAH',
    shortHook: 'Humble, Atascocita, Kingwood: vamos a usted.',
    paragraphs: [
      'Humble está justo al sur del Aeropuerto Intercontinental George Bush, y las comunidades planificadas de alrededor —Atascocita, Kingwood, Fall Creek, Eagle Springs y Summerwood— son algunas de las de más rápido crecimiento en Texas.',
      'Para la mayoría de los pacientes del área de Humble, la telesalud es la opción más fácil. El tráfico del aeropuerto en FM 1960 y Will Clayton es una razón real para evitar el traslado. Muchos empiezan por video, solicitan análisis en un Quest o LabCorp cercano y reciben los medicamentos en casa. Para pacientes con dificultad para salir de casa, cubrimos Humble, Atascocita, Kingwood, Fall Creek, Eagle Springs y Summerwood, con acceso por US-59 / I-69, Townsen Blvd y Kingwood Drive, de forma segura y sencilla.',
    ],
    nearby: ['Atascocita', 'Kingwood', 'Fall Creek', 'Eagle Springs', 'Summerwood', 'Porter', 'New Caney'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityMetaEs(s, 'Humble'),
    localColor: ['US-59 / I-69', 'Will Clayton Pkwy', 'Atascocita Rd', 'FM 1960', 'Townsen Blvd', 'Kingwood Drive'],
  },
  {
    slug: 'stafford',
    name: 'Stafford',
    region: 'Fort Bend',
    countyLine: 'Condado de Fort Bend, dentro del Beltway',
    shortHook: 'Stafford: ciudad pequeña, cobertura amplia.',
    paragraphs: [
      'Stafford es una de las ciudades más pequeñas de Texas por superficie, pero tiene una base industrial y de oficinas importante. Los pacientes de Stafford, Missouri City y Sugar Land convergen en nuestros programas de telesalud y atención a domicilio.',
      'Stafford es tan compacta que la mayoría de los pacientes llega a un laboratorio sobre US-90A o Murphy Road en menos de diez minutos, lo que hace que el modelo de telesalud funcione bien aquí. Vemos a muchos trabajadores de oficina del corredor tecnológico e industrial de Stafford que quieren una visita durante su hora de comida, además de hijos adultos que coordinan el cuidado de un padre en Missouri City o Sugar Land. Para pacientes con dificultad para salir de casa, un profesional puede visitarlos; para los demás, la clínica de Katy está a unos 20 minutos por la Grand Parkway, cerca de Kirkwood Dr y Stafford Rd.',
    ],
    nearby: ['Missouri City', 'Sugar Land', 'Sharpstown', 'Fondren SW'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityMetaEs(s, 'Stafford'),
    localColor: ['US-90A', 'Kirkwood Dr', 'Murphy Rd', 'Stafford Rd'],
  },
  {
    slug: 'conroe',
    name: 'Conroe',
    region: 'Montgomery',
    countyLine: 'Condado de Montgomery, al norte de The Woodlands',
    shortHook: 'Conroe y Lake Conroe: atención primero por telesalud.',
    paragraphs: [
      'Conroe se convirtió en uno de los suburbios más populares de Texas, con el lago, la ampliación de I-45 y un distrito escolar fuerte impulsando el crecimiento. Muchos de nuestros pacientes de Conroe usan telesalud por comodidad, especialmente quienes tienen una segunda casa cerca de Lake Conroe.',
      'Solicitamos análisis en el Quest de Conroe, cerca de TX-105, o en el LabCorp de I-45, y enviamos los medicamentos a su puerta. Para pacientes con dificultad para salir de casa, cubrimos todo Conroe, The Woodlands, Shenandoah y el resto del Condado de Montgomery. Las rutas por Loop 336 y el centro de Conroe facilitan la coordinación, y las visitas se programan con anticipación para evitar las horas de mayor tráfico en I-45.',
    ],
    nearby: ['The Woodlands', 'Shenandoah', 'Oak Ridge North', 'Panorama Village', 'Willis', 'Lake Conroe'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityMetaEs(s, 'Conroe'),
    localColor: ['I-45', 'TX-105', 'Loop 336', 'Lake Conroe', 'Downtown Conroe'],
  },
  {
    slug: 'galveston',
    name: 'Galveston',
    region: 'Galveston',
    countyLine: 'Condado de Galveston, en la isla',
    shortHook: 'Galveston y la costa: la telesalud es la respuesta fácil.',
    paragraphs: [
      'La isla de Galveston tiene su propio ecosistema de salud. Atendemos la isla y las comunidades del Condado de Galveston en tierra firme por telesalud. Muchos de nuestros pacientes de Galveston son personal de UTMB, trabajadores del puerto, jubilados y empleados de la industria turística.',
      'Para pacientes con dificultad para salir de casa, hay visitas a domicilio en la isla y en las ciudades de tierra firme del Condado de Galveston, como Texas City, La Marque, Dickinson, Hitchcock y Santa Fe. Solicitamos análisis en laboratorios locales y enviamos los medicamentos a su casa. Las rutas por I-45 South, Seawall Blvd, The Strand, 61st St y Offatts Bayou son parte de la logística diaria, y coordinamos las visitas alrededor del tráfico turístico y de la temporada de cruceros.',
    ],
    nearby: ['Texas City', 'La Marque', 'Dickinson', 'Hitchcock', 'Jamaica Beach', 'Bayou Vista'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityMetaEs(s, 'Galveston'),
    localColor: ['I-45 South', 'Seawall Blvd', 'The Strand', '61st St', 'Offatts Bayou', 'Pelican Island'],
  },
  {
    slug: 'fulshear',
    name: 'Fulshear',
    region: 'Fort Bend',
    countyLine: 'Condado de Fort Bend, al oeste de Katy',
    shortHook: 'Fulshear: uno de los códigos postales de más rápido crecimiento en Texas.',
    paragraphs: [
      'Fulshear es técnicamente su propia ciudad, pero está dentro de lo que la mayoría considera el oeste de Katy. Cross Creek Ranch, Cinco Ranch y Firethorne cruzan la línea entre Fulshear y Katy. Nuestra clínica en S Mason Rd está a 10 o 15 minutos de cualquier punto de Fulshear.',
      'La mayoría de los pacientes de Fulshear viene a la clínica para la primera visita, porque está cerca, y luego usa telesalud para los seguimientos. También hay visitas a domicilio para pacientes con dificultad para salir en Cross Creek Ranch, el lado de Cinco Ranch en Fulshear, Firethorne, Cinco Lakes y el nuevo desarrollo Fulshear Lakes. Las rutas por FM 1093, Cinco Ranch Blvd y Fulshear Trace conectan estas comunidades, y el crecimiento de familias jóvenes hace que la coordinación con la escuela y el trabajo sea especialmente importante.',
    ],
    nearby: ['Cross Creek Ranch', 'Firethorne', 'Cinco Ranch (Fulshear)', 'Fulshear Lakes', 'Katy', 'Richmond'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityMetaEs(s, 'Fulshear'),
    localColor: ['FM 1093', 'Cross Creek Ranch', 'Fulshear Lakes', 'Cinco Ranch Blvd', 'Fulshear Trace'],
  },
  {
    slug: 'richmond',
    name: 'Richmond',
    region: 'Fort Bend',
    countyLine: 'Condado de Fort Bend, al oeste de Sugar Land',
    shortHook: 'La opción de telesalud y visitas a domicilio en Richmond.',
    paragraphs: [
      'Richmond es la sede del Condado de Fort Bend, con un centro histórico y un lado suburbano de rápido crecimiento. Nuestros pacientes en Richmond, Rosenberg, Pecan Grove y el área de Harvest Green usan tanto la telesalud como la clínica de Katy.',
      'Para pacientes con dificultad para salir de casa, hay visitas a domicilio en Richmond, Rosenberg, Pecan Grove, Harvest Green y el resto del oeste del Condado de Fort Bend. Solicitamos análisis en laboratorios locales y enviamos los medicamentos a su casa. Las rutas por US-90A, FM 359, B.F. Terry Blvd y la Grand Parkway conectan la zona, y coordinamos las visitas para que las familias que trabajan en Sugar Land o Houston puedan participar sin perder un día completo.',
    ],
    nearby: ['Rosenberg', 'Pecan Grove', 'Harvest Green', 'Sugar Land', 'Fulshear'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityMetaEs(s, 'Richmond'),
    localColor: ['US-90A', 'FM 359', 'B.F. Terry Blvd', 'TX-99 (Grand Parkway)'],
  },
  {
    slug: 'rosenberg',
    name: 'Rosenberg',
    region: 'Fort Bend',
    countyLine: 'Condado de Fort Bend, al oeste de Houston',
    shortHook: 'Rosenberg: atención cercana en el corredor de I-69.',
    paragraphs: [
      'Rosenberg está en el corredor de I-69 / US-59 al oeste de Houston y, como Richmond, nuestros pacientes allí usan una mezcla de telesalud y la clínica de Katy. También vemos pacientes de los nuevos desarrollos a lo largo de la 99, como Sendero, Lilac Farms y el área de Veranda.',
      'Rosenberg se extiende a lo largo del corredor de I-69, y nuestros pacientes son una mezcla de familias de Fort Bend de toda la vida y recién llegados. La telesalud cubre la mayoría de las primeras visitas, con análisis en un Quest o LabCorp del corredor. Para pacientes con dificultad para salir de casa, cubrimos Rosenberg, Pecan Grove y los vecindarios del oeste de Fort Bend. La clínica de Katy queda directo al oeste por I-10 para quien prefiera ser atendido en persona; las rutas por FM 723, Avenue H y B.F. Terry facilitan la orientación.',
    ],
    nearby: ['Richmond', 'Pecan Grove', 'Sugar Land', 'Needville', 'Fulshear'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityMetaEs(s, 'Rosenberg'),
    localColor: ['I-69 / US-59', 'FM 723', 'Avenue H', 'B.F. Terry'],
  },
  {
    slug: 'baytown',
    name: 'Baytown',
    region: 'Harris',
    countyLine: 'Este del Condado de Harris, en el Ship Channel',
    shortHook: 'Baytown y Mont Belvieu: telesalud y visitas a domicilio.',
    paragraphs: [
      'Baytown está en el extremo este del Ship Channel, con una larga historia industrial y petrolera. Nuestros pacientes allí incluyen trabajadores de refinerías, maestros y familias que quieren atención médica seria sin cruzar toda la ciudad.',
      'La telesalud cubre a la mayoría de los pacientes de Baytown. Para pacientes con dificultad para salir de casa, hay visitas a domicilio en Baytown, Mont Belvieu, Highlands y las comunidades del este del Condado de Harris junto al canal. Solicitamos análisis en laboratorios locales y enviamos los medicamentos a su casa. Las rutas por I-10 East, TX-146, Garth Rd y Bayway Dr son clave, y coordinamos las citas alrededor de los turnos rotativos de la industria para que la atención no dependa de un horario fijo.',
    ],
    nearby: ['Mont Belvieu', 'Highlands', 'La Porte', 'Deer Park', 'Beach City'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityMetaEs(s, 'Baytown'),
    localColor: ['I-10 East', 'TX-146', 'Garth Rd', 'Bayway Dr', 'Ship Channel'],
  },
  {
    slug: 'kingwood',
    name: 'Kingwood',
    region: 'Harris',
    countyLine: 'Noreste del Condado de Harris, "The Livable Forest"',
    shortHook: 'Atención cercana en Kingwood: telesalud o a domicilio.',
    paragraphs: [
      'Kingwood es una comunidad planificada dentro de la ciudad de Houston, conocida como "The Livable Forest" por su arbolado y sus cinturones verdes. Nuestros pacientes de Kingwood suelen ser familias y jubilados que quieren una relación de largo plazo con un profesional de salud que los conozca.',
      'La telesalud cubre a la mayoría de los pacientes de Kingwood. Para pacientes con dificultad para salir de casa, hay visitas a domicilio en Kingwood, Atascocita, Fall Creek y el área de Lake Houston. Solicitamos análisis sobre Kingwood Drive o West Lake Houston Parkway y enviamos los medicamentos a casa. También coordinamos con familiares que manejan el cuidado desde otro estado, y las rutas por Northpark Dr y Greenbelt Dr nos ayudan a llegar a los vecindarios con acceso controlado.',
    ],
    nearby: ['Atascocita', 'Humble', 'Fall Creek', 'Lake Houston', 'Porter'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityMetaEs(s, 'Kingwood'),
    localColor: ['Kingwood Drive', 'Northpark Dr', 'West Lake Houston Pkwy', 'Lake Houston', 'Greenbelt Dr'],
  },
];

export const cityBySlugEs = Object.fromEntries(citiesEs.map(c => [c.slug, c])) as Record<string, City>;
