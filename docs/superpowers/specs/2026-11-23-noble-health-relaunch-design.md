# Noble Health House Calls — Relanzamiento: SEO/GEO, Noble Connect (RPM), bilingüe y rediseño

**Fecha:** 2026-11-23
**Repo:** `C:\Users\VICTUS\Documents\housecalls23-main`
**Producción:** https://www.mynoblehousecalls.com
**Estado:** diseño propuesto — pendiente de aprobación antes de escribir código.

---

## 1. Intención y por qué

Noble Health House Calls es una práctica NP-led con supervisión médica en Katy, TX, que atiende el Gran Houston en tres modalidades: visita a domicilio (pacientes homebound), telehealth en todo Texas y clínica física en Katy. Sus dos líneas de ingreso son pérdida de peso médica (Ozempic/semaglutida, tirzepatida) y terapia de testosterona (TRT), con cuidado primario, terapia IV y cuidado transicional como servicios de soporte.

El sitio actual ya tiene una base poco común —contenido local real, 21 ciudades, schema, `llms.txt`— pero **no está desplegado**, y lo que está desplegado tiene defectos que suprimen la indexación. El objetivo de este trabajo es que el sitio:

1. Sea encontrado y citado para búsquedas de alta intención en Houston (`house call doctor houston`, `ozempic houston`, `trt katy`, `médico a domicilio houston`).
2. Convierta visitas en llamadas y citas, no solo en lectura.
3. Sea la fuente que Google AI Overviews, ChatGPT, Perplexity y Copilot citan cuando alguien pregunta por GLP-1 o visitas médicas a domicilio en Houston.
4. Se vea como la práctica local y humana que es, no como una plantilla de med-spa.

### Éxito medido

- Llamadas y formularios calificados (eventos GA4 `call_click`, `form_submit`, `insurance_check`, `zip_check`).
- Clics orgánicos no-brand y posición media en Search Console.
- Apariciones en el local pack de Katy/Houston y citas en respuestas de IA.
- Inscripciones a Noble Connect (RPM).
- Sesiones y conversiones en `/es`.

---

## 2. Lo que encontramos (evidencia)

### 2.1 El problema dominante: deriva de despliegue

- Producción tiene **13 URLs** en `sitemap.xml`; el repo promete ~218 (8 top-level + 8 servicios + 13 posts + 21 hubs + 168 ciudad×servicio).
- Verificado en vivo: `/service-areas/houston` → **404**, `/services/ozempic` → **404**, `/services/weight-loss` → **200** (pero el repo la elimina y `dynamicParams=false` la convertirá en 404).
- `src/lib/cities.ts`, `src/app/service-areas/[city]/`, `src/middleware.ts`, `src/app/api/`, `public/llms*.txt` y `public/.well-known/` están **sin trackear en git** (`??`), por lo que nunca se desplegaron.
- `public/llms.txt` publica URLs que hoy devuelven 404.

**Consecuencia:** cualquier otro arreglo es invisible hasta que se despliegue. El despliegue es una puerta explícita de este proyecto.

### 2.2 Defectos que suprimen indexación (en vivo)

- `src/app/layout.tsx:72` declara `alternates.canonical: '/'`. En App Router se hereda: `/services`, `/blog` y los posts **canonizan a la home** en producción.
- **Cero JSON-LD en el HTML servido.** Todo el schema se emite con `next/script` (`layout.tsx:229`, `services/page.tsx:50`, `services/[slug]/page.tsx:84`, `blog/[slug]/page.tsx:74`, `[city]/[service]/page.tsx:120`), que por defecto es `afterInteractive`. Los crawlers que no ejecutan JS (GPTBot, ClaudeBot, PerplexityBot, CCBot) no ven ninguna entidad.
- `/og-default.png` → **404**. Está referenciado en OG/Twitter y como `logo`/`image` del schema en 8 lugares.
- `/llms.txt`, `/llm.txt`, `/llms-full.txt` y `/.well-known/security.txt` → **404** en vivo.
- `src/middleware.ts` no está desplegado: no hay CSP, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` ni COOP/CORP.
- `robots.txt` en vivo (179 bytes) no tiene ninguna regla de bots de IA; el allow-list de 18 bots del repo no está desplegado.

### 2.3 Schema y entidades

- `[city]/[service]/page.tsx:62-94` emite un `LocalBusiness` por ciudad (`#localbusiness-{city}`, `name: "Noble Health House Calls — {City}"`) con **la misma dirección de Katy**. Son 21 negocios distintos en una dirección: señal de spam y de doorway.
- `clinic-visit/page.tsx:9-65` declara un `MedicalBusiness` sin `@id` y con otro nombre; `services/page.tsx:30-35` y `contact/page.tsx:25-31` redefinen `#medicalbusiness` con 2–3 propiedades. Hay tres variantes de la misma entidad.
- `FAQPage` duplicado: uno en el `@graph` del servidor y otro inyectado en cliente por `src/components/enhanced-faq.tsx:26-34` con id fijo `faq-json-ld`. En `[city]/[service]` incluso usan arrays distintos (`slice(0,5)` vs `slice(0,6)`).
- `medicalSpecialty` usa valores que no existen en schema.org (`WeightManagement`, `MensHealth`, `ConciergeMedicine`); válidos: `PrimaryCare`, `Endocrine`, `Geriatric`.
- `areaServed` lista 6 ciudades de 21. `sameAs` no incluye la ficha de Google Business Profile; no hay `hasMap`.
- No hay `aggregateRating` ni `Review` en ningún lado, pero `hero-google-reviews.tsx:23` muestra “5.0 Excellent | 50+ Patient Reviews” hardcodeado.
- **Los NPI son placeholders.** Verificado contra NPPES: `1952871421` y `1851796232` devuelven `result_count: 0`. Se muestran en `/about` con un enlace “verify at the NPI Registry”.

### 2.4 Títulos, canonicals y metadatos

- `layout.tsx:19` añade `| Noble Health House Calls` a títulos que ya incluyen la marca. Medido en vivo: 86–115 caracteres, marca duplicada (ej. `… | Noble Health Houston | Noble Health House Calls Houston`).
- Descripciones fuera de rango: home **307** caracteres, ciudad 213, servicio 242 y con marca duplicada.
- `sitemap.ts:42` usa `new Date()` como `lastModified` de todas las URLs en cada build.
- `verification.google` es el literal `'google-site-verification-placeholder'`.

### 2.5 Contenido programático

- 168 páginas ciudad×servicio. **1.874 palabras únicas en total** entre las 21 ciudades (promedio 89). Stafford tiene 35 palabras; Rosenberg 46; Humble 56; Kingwood 63.
- Cada página reutiliza el mismo `service.summary`, `benefits`, `whoIsThisFor`, FAQ y tarjetas de modalidad. El delta real entre `/service-areas/katy/ozempic` y `/service-areas/sugar-land/ozempic` es una frase y un nombre.
- Enlaces internos pobres: el footer expone 12 de 21 ciudades (`footer.tsx:87`); los hermanos son siempre las primeras 6 del array (`[city]/[service]/page.tsx:116`); las 168 páginas no enlazan a su hub de ciudad; los barrios “nearby” son `<span>`, no `<a>`.
- Dos pares de posts canibalizan la misma intención (`telehealth-for-houston-professionals` vs `telemedicine-for-busy-professionals`; `house-call-doctor-houston-what-to-expect` vs `what-to-expect-from-house-call`). Posts de 139–395 palabras en temas YMYL.

### 2.6 GEO / búsqueda con IA

Puntaje GEO actual estimado: **39/100** (el repo, sin desplegar, ~58). Google AI Overviews ~30, ChatGPT Search ~25, Perplexity ~30, Copilot ~35.

- **Las respuestas del FAQ no existen en el DOM.** `EnhancedFaq` renderiza las respuestas dentro de un acordeón Radix; los ítems cerrados no se montan (`node_modules/@radix-ui/react-collapsible`). Verificado en vivo: 0 ocurrencias de respuestas como “Nausea, vomiting, diarrhea”. De 33 Q&A solo 10 entran al schema y 5 en ciudades. Sin DOM no hay cita.
- **Colisión de entidad “Noble”.** Los buscadores devuelven otras empresas llamadas Noble Health/Clinic en Houston. El sitio se posiciona por “noble clinic” y “noble health clinic”, y `layout.tsx:123` añade `alternateName` con esos nombres. Hay que quedarse con **“Noble Health House Calls”** como única cadena de entidad.
- **“Physician-supervised” sin médico nombrado.** `public/llm.txt:72` llama “supervising physician” a una DNP, FNP; `data.ts:795` dice “supervising physician collaborator”; en Texas una DNP no es physician. No hay ningún MD/DO nombrado en el sitio.
- **Afirmaciones sin fuente**: “Houston's most trusted”, “1,200+ active patients”, “180+ Houston ZIPs served”, “< 24h response”, “5.0 / 50+ reviews”. Son justo lo que un motor de respuestas descarta.
- **Archivos llms contradictorios**: `llms-full.txt` dice “select Medicare plans” mientras `data.ts` dice “no aceptamos Medicare tradicional”; `llms.txt` afirma 218 URLs y robots con reglas de IA (hoy 13 URLs y sin reglas); los tres archivos dicen “Last updated: 2026-06-16”; `llm.txt` duplica `llms.txt` con deriva.
- **`public/keywords.txt` es una fuga de estrategia** (417 líneas con posiciones e intención) y está enlazado desde `llms.txt`.
- **`llms-full.txt:158` lista ~80 ciudades**, por encima de las 21 reales: sobrepromesa.
- **Sin multi-modal**: ni video, ni YouTube, ni tablas comparativas (semaglutida vs tirzepatida, Ozempic vs Wegovy), ni `VideoObject`.
- **Sin señal de revisión médica**: no hay “Medically reviewed by”, ni fecha de revisión, ni `lastReviewed` en servicios ni en blog.

### 2.7 Competencia (Houston)

| Competidor | Modelo | Fortaleza | Debilidad explotable |
|---|---|---|---|
| Amanecia Health | Médicos de emergencia, sin membresía, HSA/FSA | Autoridad médica, 4 mercados, NAD+/péptidos | Sin cuidado crónico, sin RPM, sin clínica, sin seguros |
| Houston Wellness On The Go | Membresía $159–199/mes, GLP-1 $249/mes | Precio transparente, estética, agenda online | Sin seguros, sin cuidado crónico |
| Vital Bloom | NP-led, Sugar Land | “First 90 Days”, consulta gratis, financiamiento Cherry | Geografía angosta, sin TRT profundo, sin seguros |
| Village Physicians | House calls geriátricos | Precio publicado, Medicare | Sitio débil, sin GLP-1 moderno |
| UrgentCare2Go / EZ Home Clinic | Urgencia móvil | 24/7, precio claro, seguros | No fidelizan, no son programa de cuidado |
| TMD Clinic / Z Med / Clinic 45 | Clínicas TRT/GLP-1 | Moat de reseñas (360 / 590 / 1.366) | Sin domicilio |
| Tu Peso Ideal | GLP-1 telehealth en español | Idioma, precio | Sin seguros, sin domicilio, sin TRT |

**Ventaja única de Noble:** seguros + supervisión médica + clínica + domicilio + telehealth, con contenido local real. Ningún competidor móvil combina las tres modalidades con seguros. **Huecos:** precios no publicados (decisión del cliente), sin RPM, sin español, sin hub de house calls, prueba social débil, sitio genérico.

---

## 3. Objetivos, no-objetivos y anti-objetivos

### Objetivos

1. Desplegar y reparar la base técnica (schema server-side, canonicals, títulos, redirects, OG, robots, llms).
2. Crear el hub `/house-call-doctor-houston` y hacer de “visita a domicilio” la intención principal de las páginas de ciudad.
3. Lanzar **Noble Connect**, monitoreo remoto diseñado para house calls.
4. Bilingüe EN/ES en toda la superficie comercial.
5. Rediseño visual “Houston local cálido” con OpenDesign.
6. Medir y validar con GA4, GSC y Rich Results.

### No-objetivos (esta fase)

- Publicar precios (decisión del cliente: no).
- Campañas pagadas, CRM/EHR, app móvil, portal de pacientes.
- Traducir el blog histórico completo; se consolidará y se traducirán las piezas resultantes.
- Garantizar posiciones o citas de IA.

### Anti-objetivos (lo que haría fallar el proyecto aunque “funcione”)

- Más páginas de ciudad generadas por plantilla para “tener más URLs”.
- `aggregateRating` inventado o desincronizado con Google.
- Traducción automática sin revisión en contenido médico.
- 21 entidades de negocio falsas en una dirección.
- Rediseño que rompa URLs, schema o velocidad.

---

## 4. Decisiones tomadas por el cliente

1. **Dirección visual:** Houston local cálido — clay `#B5532F`, sand `#EFE4D3`, ink `#26201C`, paper `#FAF7F2`; display Bricolage Grotesque, body Public Sans; textura de mapa, badges de barrios, foto real.
2. **Precios: retirar todos.** No se publica ninguna cifra —ni de medicamentos, ni de visitas, ni de programas— en páginas, tablas, FAQ, posts ni archivos llms. La ruta de conversión es verificar seguro + cotización + llamada.
3. **Seguros:** usar solo “Most insurance accepted”, sin enumerar pagadores ni planes.
4. **Noble Connect (RPM): ya opera con pacientes.** Se publica como servicio real, **sin precios** y sin describirlo como medición de presión arterial.
5. **Idioma:** sitio bilingüe completo EN/ES.
6. **Git:** el cliente revisa y hace commit/push. **Claude no ejecuta `git commit` ni `git push`.**
7. **Orden:** auditoría → arreglos → RPM → rediseño.

---

## 5. Enfoques considerados

### A. Internacionalización

- **Elegido: `next-intl` con `localePrefix: 'as-needed'`.** Inglés queda sin prefijo (conserva todas las URLs y su historial); español vive en `/es/...`. Middleware compuesto con el de seguridad existente. `hreflang` y `canonical` por locale.
- Descartado: árbol duplicado `/es` a mano (dos copias de cada página y dos sitios que mantener).
- Descartado: subdominio `es.` (divide autoridad y multiplica configuración).

### B. Páginas programáticas

- **Elegido: reducir de 168 a 63 indexables** (3 servicios × 21 ciudades: `ozempic`, `testosterone-therapy`, `primary-care`), cada una con ≥300 palabras realmente locales; el resto `noindex,follow` hasta que tenga contenido propio. Añadir breadcrumbs y enlaces al hub.
- Descartado: mantener 168 y “mejorarlas” (60–75% duplicadas; el riesgo de doorway supera el beneficio).
- Descartado: borrar la capa programática (perdería long-tail legítimo y el trabajo local ya hecho).

### C. Rediseño

- **Elegido: tokens y componentes primero, luego páginas.** Un sistema de diseño (tokens, tipografía, botones, cards, header, footer) aplicado a todas las plantillas, con QA visual y de accesibilidad por página.
- Descartado: rediseñar página por página (inconsistencia y doble trabajo).
- Descartado: reemplazar por una plantilla comprada (pierde el contenido y la ventaja local).

### D. RPM

- **Elegido: servicio dentro del sitio** (`/services/remote-patient-monitoring`), con página propia, schema, FAQ, integración en home/ciudades/llms y versión ES.
- Descartado: micrositio separado (divide autoridad y confunde la entidad).
- Descartado: solo una sección dentro de `transitional-care` (no captura la intención `remote patient monitoring houston`).

---

## 6. El diseño

### 6.1 Arquitectura de información

Se conservan todas las URLs existentes. Se añaden:

```
/house-call-doctor-houston                  (nuevo hub de intención)
/services/remote-patient-monitoring         (Noble Connect)
/es/                                        (home ES)
/es/medico-a-domicilio-houston              (hub ES)
/es/servicios/[slug]                        (servicios ES)
/es/areas-de-servicio/[city]                (ciudades ES)
/es/areas-de-servicio/[city]/[service]      (ciudad×servicio ES)
```

- Inglés sigue en `/`, `/services/...`, `/service-areas/...`.
- Español en `/es/...` con pathnames traducidos vía `next-intl` `pathnames`.
- `hreflang` recíproco en cada par; `x-default` apunta al inglés.

**Decisión del builder — canibalización Houston:** `/house-call-doctor-houston` es la página que posee la intención “house call doctor”. `/service-areas/houston` se reorienta a “Healthcare in Houston” (todos los servicios, hub local) y enlaza al hub de house calls. No hay 301 ni duplicación; mismo criterio en ES (`/es/medico-a-domicilio-houston` vs `/es/areas-de-servicio/houston`).

### 6.2 Noble Connect (RPM para house calls)

**Posicionamiento:** “La visita termina; el cuidado no.” El clínico instala los dispositivos durante la visita a domicilio y el monitoreo continúa entre visitas. Es el ángulo que un home health agency no puede usar y que un med-spa no tiene.

> **Estado confirmado:** el servicio **ya opera con pacientes**. La página se publica como servicio real. **No se incluyen precios** ni se describe como “medir la presión”; se habla de acompañamiento y seguimiento clínico remoto entre visitas. No se afirman coberturas ni resultados no verificados. Ver §4 y §12.

**Página `/services/remote-patient-monitoring`:**

1. Hero: H1 “Remote Patient Monitoring for House Calls in Houston”; subtítulo con la promesa; CTA “Check if you qualify” + teléfono.
2. Qué es y qué NO es (no es un botón de pánico; no sustituye una visita).
3. Dispositivos conectados que el clínico instala y configura durante la visita; opción celular sin Wi-Fi. **No se enumeran métricas específicas ni se describe el servicio como medición de presión.**
4. Para quién: pacientes homebound con condiciones crónicas; transición post-hospital; pacientes de GLP-1 y TRT que quieren seguimiento entre visitas.
5. Cómo funciona en 3 pasos: instalación en la visita → registro diario → revisión del clínico y escalamiento (llamada → visita a domicilio).
6. Qué recibe el paciente y la familia: seguimiento entre visitas, línea directa y reporte periódico.
7. Cobertura: “Most insurance accepted”, sujeta a verificación de beneficios. **Sin precios, sin códigos de facturación y sin promesas de cobertura.**
8. Evidencia: citar CMS y estudios JMIR (48% menos hospitalizaciones; 58% menos reingresos) **con enlace a la fuente**, sin inventar cifras.
9. FAQ (8–10 preguntas) con `FAQPage` server-side.
10. CTA final.

**Schema:** `Service`/`MedicalTherapy` + `FAQPage` + `HowTo` (3 pasos) + `BreadcrumbList`, todo referenciando `#medicalbusiness`.

**Integración:** sección en home; bloque “Noble Connect disponible en {ciudad}” en hubs; mención en `transitional-care`, `primary-care` y `ozempic`; entrada en `llms.txt` y `llms-full.txt`.

### 6.3 SEO/GEO — cambios concretos

**Técnico**

- JSON-LD como `<script type="application/ld+json">` renderizado en servidor en todas las plantillas; eliminar `next/script` para schema.
- Un solo nodo `#medicalbusiness` completo en `layout.tsx`; el resto lo referencia por `@id`. Eliminar los 21 `LocalBusiness` de ciudad.
- Un solo `FAQPage` por URL; `EnhancedFaq` pasa a ser presentacional (sin `useEffect`).
- `canonical` explícito por ruta; borrar el del layout raíz.
- Títulos: `%s | Noble Health` con hijos sin marca, ≤60 caracteres; descripciones 140–160.
- `redirects()` en `next.config.ts`: `/services/weight-loss` → `/services/ozempic`; redirects de la era Wix que se confirmen.
- `robots.ts`: solo `sitemap.xml` en `sitemap[]`; reglas de bots de IA (permitir search-tier: `OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`, `Googlebot`, `Applebot`; decisión pendiente sobre training-tier).
- `public/og-default.png` real 1200×630; `logo` cuadrado ≥112×112.
- `sitemap.ts`: `lastModified` real por contenido; sin `new Date()` global.
- `next/font` para Bricolage + Public Sans; eliminar Google Fonts render-blocking.
- `priority` en el hero de ciudad×servicio; header con listener rAF.
- Un solo `<main>` por página.
- Verificación real de GSC (token o DNS); eliminar el placeholder.
- **Quitar los NPI** de `/about` hasta verificarlos en NPPES (hoy devuelven 0 resultados).

**Contenido y enlaces**

- Hub `/house-call-doctor-houston`: qué es una visita a domicilio, criterios homebound, qué trae el clínico, cobertura, seguros, transición post-hospital, diferencias vs urgencia móvil, FAQ, CTA.
- Reescribir los hubs de ciudad flojos (Stafford, Rosenberg, Humble, Kingwood, Friendswood, Tomball) con ≥150 palabras locales reales.
- Breadcrumbs `Home > Service Areas > {City} > {Service}` en las 63 indexables; enlace a `/services/{slug}` y a “todos los servicios en {city}”.
- Footer: las 21 ciudades y los 8 servicios.
- Barrios “nearby” como enlaces **al hub de la ciudad que los cubre** mediante un mapa `neighborhood → citySlug` (River Oaks → Houston, Cinco Ranch → Katy, Telfair → Sugar Land…). No se crean páginas de barrio.
- Consolidar los dos pares de posts canibalizados con 301 → quedan **11 posts**. Se amplían a ≥800 palabras con autor visible y fecha de revisión.
- **Definición de “300 palabras únicas”:** 300 palabras únicas por ciudad (reutilizables en sus 3 servicios) **más** ≥150 palabras específicas del servicio en cada página, para que las tres páginas de una ciudad no sean variaciones entre sí. Total ≈ 63 × (300–450).

**GEO (metodología GEO Optimizer + Princeton)**

- **FAQ visible en el DOM**: `AccordionContent` con `forceMount` (o `<details>`) + un único `FAQPage` server-side que use exactamente las mismas preguntas que la UI. Sin esto, las 33 respuestas siguen siendo invisibles para ChatGPT/Perplexity.
- **Bloque answer-first de 40–60 palabras bajo cada H1 y H2** de servicio: definición + elegibilidad + precio/rango + siguiente paso. El pitch de marketing actual no es citable.
- Pasajes autocontenidos y citables: definición + cifra + fecha + fuente en cada sección clave.
- Citar fuentes externas autorizadas (CMS, JMIR, Texas Medical Board, STEP-1) con enlace.
- Estadísticas concretas y fechadas; tono experto; sin keyword stuffing.
- **Una sola entidad**: “Noble Health House Calls”. Eliminar `alternateName` que correspondan a otras empresas y dejar de optimizar “noble clinic” / “noble health clinic” en los archivos llms y en keywords.
- **Médico supervisor nombrado** (MD/DO) con NPI y nodo `Physician`; estandarizar a la DNP como “supervising clinician”, no “physician”. **Las NPs se modelan como `Person` + `Employee` (o `Physician` solo si el cliente confirma que corresponde); el único `Physician` es el MD/DO.**
- **Señal de revisión médica** visible en servicios y blog: “Medically reviewed by {nombre}, {credenciales}, {fecha}” + `lastReviewed`/`dateModified`.
- **Comparativas**: tablas semaglutida vs tirzepatida, Ozempic vs Wegovy, visita a domicilio vs telehealth, cash vs seguro. Perplexity las cita de forma desproporcionada.
- **Multi-modal**: video corto (30–60 s) de una visita y de la instalación de Noble Connect; `VideoObject`; canal de YouTube. Es la señal de marca con mayor correlación con citas.
- `llms.txt` regenerado desde los datos, sin enlaces muertos; `llms-full.txt` con el catálogo completo y Noble Connect; **un solo** `llms.txt` + `llms-full.txt`, `301` de `/llm.txt`; borrar `keywords.txt` público.
- Fechas reales `lastModified` y “Last updated” visible.
- `sameAs` con GBP, NPI registry, Yelp/BBB/Healthgrades **solo tras verificar** cada ficha.

**Prueba social**

- `aggregateRating` solo si coincide exactamente con GBP; leer rating y count reales del Places API que ya existe (`actions/google-reviews.ts`).
- Eliminar “50+ reviews / 5.0” hardcodeado.
- Mostrar reseñas reales con fecha; CTA “Read our Google reviews”.
- **Números sin fuente**: “1.200+ pacientes”, “180+ ZIPs”, “< 24 h”, “most trusted” se eliminan o se sustituyen por cifras verificables que el cliente confirme. No se inventan.**

**Contenido citable (aprovechar lo que ya existe)**

- `data.ts:1200` (definición de semaglutida), `1201-1202` (Ozempic vs Wegovy, Mounjaro vs Zepbound), el umbral de TRT (<300 ng/dL en dos tomas matutinas), los criterios de elegibilidad (IMC ≥30 o ≥27 con comorbilidad), el calendario de titulación y los efectos secundarios ya son material citable; se mueven arriba y se fechan.
- Añadir atribución a STEP-1 en la cifra de 12–15%.
- **Eliminar toda cifra de precio** y no sustituirla por rangos: si el paciente pregunta costo, la respuesta es el formulario de seguro/cotización.
- Sustituir la afirmación “Houston heat suppresses appetite” (`cities.ts:44`) por una observación no clínica o eliminarla.
- Verificar la salida de I-10 / FM 1463 y la relación con S Mason Rd, que hoy se contradicen entre `cities.ts:58` y `clinic-visit/page.tsx:92`.

### 6.4 Bilingüe

- `next-intl` con `locales: ['en','es']`, `defaultLocale: 'en'`, `localePrefix: 'as-needed'`.
- `src/i18n/routing.ts`, `src/i18n/request.ts`, `src/i18n/navigation.ts`.
- Middleware compuesto: primero next-intl, luego cabeceras de seguridad y rate limit.
- Capa de contenido: `src/lib/i18n/es/` con servicios, ciudades, FAQ y UI. El inglés sigue siendo la fuente en `data.ts`/`cities.ts`.
- Contenido ES redactado nativamente (no MT): terminología médica revisada, NAP idéntico, disclaimers.
- Alcance “completo”: home, 9 servicios, hub de house calls, 21 hubs de ciudad, 63 ciudad×servicio, RPM, about, contact, clinic, referrals, service-areas, blog index y los 6 posts consolidados.
- `hreflang` + `x-default`; selector de idioma en header y footer.
- QA: ninguna cadena en inglés en `/es`; fechas y moneda localizadas.

### 6.5 Rediseño “Houston local cálido”

**Herramienta:** OpenDesign (`C:\Users\VICTUS\Desktop\.claude\open-design`). Se usa su sistema `design-systems/warm-editorial/DESIGN.md` como base, más las skills `frontend-design`, `redesign-skill`, `design-review` y `ui-ux-pro-max` del repo. El servidor MCP de OpenDesign no está conectado en esta sesión; se aplican sus assets directamente. Si el cliente quiere el daemon (`od`), se habilita el plugin y se arranca en `127.0.0.1:7456`.

**Tokens**

```css
--paper:   #FAF7F2;  /* fondo */
--sand:    #EFE4D3;  /* superficie cálida */
--clay:    #B5532F;  /* acento primario / CTA */
--ink:     #26201C;  /* texto */
--forest:  #2F5B4F;  /* acento secundario, solo divisores/tags */
--muted:   #7A6D63;
--line:    rgba(38,32,28,0.12);
```

**Principios (de OpenDesign `warm-editorial` + `frontend-design`)**

- Un solo elemento de acento por pantalla; el resto es ink/paper.
- Sin gradientes, sin glassmorphism, sin sombras difusas.
- Radius 8–24 px; bordes de 1 px; whitespace generoso.
- Display: Bricolage Grotesque, tracking negativo en tamaños grandes; body: Public Sans, 65–75 caracteres por línea.
- Textura de mapa de Houston en SVG (barrios y freeways) como fondo sutil, nunca decoración ruidosa.
- Fotografía real (clínico, casa, paciente) por encima de ilustración genérica.

**Componentes**

- Header: logo, Servicios, Áreas, Noble Connect, Sobre nosotros, Blog, Contacto; selector EN/ES; teléfono visible; CTA “Book a visit”. Sticky con estado compacto.
- Hero estático con H1 claro (sin carrusel dentro del H1) + subtítulo + 2 CTAs + señales de confianza.
- “¿Llego a tu casa?” verificador de ZIP (UI; la lógica puede ser una lista de ZIPs servidos).
- Tarjetas de servicio con icono, promesa y “qué incluye”.
- Timeline “Your first 90 days” (compite con Vital Bloom).
- Bloque de reseñas reales con rating y enlace a Google.
- Bloque Noble Connect con diagrama de 3 pasos.
- CTA band con teléfono y formulario corto.
- Footer completo (21 ciudades, 8 servicios, NAP, licencias, disclaimers).

**Movimiento**

- Reveals al scroll con `IntersectionObserver`, 200–400 ms, respetando `prefers-reduced-motion`.
- Sin carruseles automáticos en el H1; si hay carrusel, pausa y control.

**Accesibilidad**

- Contraste ≥4.5:1 (clay sobre paper se oscurece a `#9E4526` para texto).
- Foco visible; navegación por teclado; tap targets ≥44 px.
- Un `<h1>` por página; jerarquía sin saltos.

### 6.6 Conversión sin precios

**Se retiran todos los precios existentes**: `data.ts` (semaglutida, TRT, domicilio, telehealth), la tabla de `/clinic-visit`, las FAQ de self-pay, los archivos `llms*.txt` y los posts de costos. Los posts `trt-cost-houston` y `ozempic-without-insurance-texas` se reescriben como “qué determina el costo y cómo funciona el seguro”, sin cifras; si no se pueden reescribir con valor, se consolidan con 301.

Sin precios, la página reduce la incertidumbre por otra vía:

1. **“Check my insurance”** — formulario de 4 campos (nombre, teléfono, seguro, ciudad) con respuesta en 24 h.
2. **“Get a quote in 24 hours”** — mismo formulario, promesa explícita.
3. **Llamada** — número visible en header, hero, cada sección y barra móvil fija.
4. **Criterios de elegibilidad** — house-call (homebound) y RPM explicados para que el paciente se autocalifique.
5. **Prueba** — rating real de Google, premio Best of Katy, 1.200 pacientes, proveedores con credenciales.
6. **Transparencia sin precio** — qué incluye la visita, qué se factura aparte, política de seguros.

Formulario corto (3–4 campos) como predeterminado; el formulario largo queda como opción secundaria.

### 6.7 Medición

- GA4: `call_click`, `form_start`, `form_submit`, `insurance_check`, `zip_check`, `rpm_interest`, `language_switch`, `review_click`.
- Search Console verificado; envío de sitemap; IndexNow para Bing.
- Rich Results Test en `/`, `/services/ozempic`, `/services/remote-patient-monitoring`, `/service-areas/katy`, `/service-areas/katy/ozempic`.
- Lighthouse móvil: objetivo ≥90 en Performance, SEO, Accessibility y Best Practices (con las excepciones documentadas si las hay).

---

## 7. Restricciones

- Next.js 15.3 App Router, React 18, Tailwind 3, shadcn/ui; generación estática en las rutas dinámicas.
- El contenido vive en TS (`data.ts`, `cities.ts`); no hay CMS.
- Imágenes en Wix (`static.wixstatic.com`); el logo también. No hay banco de fotos propio.
- `middleware.ts` ya existe sin desplegar; hay que componerlo con i18n.
- El proyecto tiene `typescript.ignoreBuildErrors` y `eslint.ignoreDuringBuilds`; se recomienda activarlos al final para no desplegar errores silenciosos.
- Despliegue en Vercel; el dominio y la propiedad de GSC no están verificados en el repo. **El cliente hace commit y push; Claude no.**
- **Sin ninguna cifra de precio en el sitio** (decisión del cliente). Esto incluye medicamentos, visitas, programas y archivos llms.
- **Seguros:** solo “Most insurance accepted”, sin enumerar pagadores.
- No hay médico supervisor nombrado en el repo, ni NPI válidos, ni video propio. Son datos que debe aportar el cliente; hasta entonces se usa “physician-supervised” sin nombre y se omiten los NPI.
- Las cifras de pacientes, ZIPs y tiempos de respuesta no están respaldadas por ninguna fuente en el repo.

---

## 8. Riesgos y mitigaciones

| Riesgo | Mitigación |
|---|---|
| El despliegue no ocurre y nada se valida | Puerta explícita: commit + deploy antes de declarar terminado; checklist de verificación con `curl` |
| `next-intl` rompe URLs o el middleware de seguridad | Implementar i18n primero con tests de rutas EN intactas; componer middleware y verificar cabeceras |
| Traducción ES médica inexacta | Redacción nativa + revisión de terminología; glosario EN→ES; disclaimers |
| Perder long-tail al reducir 168 → 63 | Las 105 restantes quedan `noindex,follow` y se reactivan al escribir contenido; no se borran |
| Reseñas/GBP fuera de código | Entregable aparte: checklist de GBP, reseñas y citaciones para el cliente |
| Datos inventados en RPM | Citar solo CMS/JMIR con enlace; sin promesas de cobertura ni resultados |
| NPI incorrectos | Eliminar hasta verificar en NPPES (hoy: 0 resultados) |
| Rediseño degrada CWV | `next/font`, imágenes optimizadas, JS mínimo, medir antes/después |

---

## 9. Lo que queda al builder

**Datos que solo el cliente puede aportar (bloquean partes del trabajo):**

- Nombre, credenciales y NPI del **médico supervisor** (MD/DO) — y quién firma “Medically reviewed by”.
- NPI correctos de Jessica Ives y Vianney Uzoma (los actuales no existen en NPPES).
- Confirmación o eliminación de: “1.200+ pacientes”, “180+ ZIPs”, “40+ agencias”, “most-established”, “< 24 h”, “same-day”, “50+ reseñas”, “5.0”.
- Ficha de GBP: URL/CID, categorías, horarios, fotos; y citaciones (Yelp, BBB, Healthgrades, Vitals, Zocdoc) para `sameAs`.
- Dirección exacta y coordenadas verificadas de la clínica de Katy.
- ¿Se permite el training-tier de bots de IA o solo search-tier?
- Redirects de la era Wix que deban conservarse.
- Fotos y video propios (o autorización para seguir usando Wix).
- Acceso a GA4/GSC/Bing y política de privacidad/HIPAA. No existe `/privacy` en el repo.

**Decisiones técnicas del builder:**

- Redacción ES + revisión clínica humana del cliente antes de publicar.
- Activar `ignoreBuildErrors`/`ignoreDuringBuilds` como gate de CI al final.
- Verificar el CID del mapa y la salida de I-10 antes de publicar.
- Dejar los NPI y el bloque “Medically reviewed by” fuera hasta recibir datos verificados.
- **No ejecutar `git commit` ni `git push`.**

---

## 10. Criterios de aceptación

1. `sitemap.xml` en producción contiene todas las URLs del repo y **todas devuelven 200**.
2. Cero enlaces muertos en `llms.txt`, `llms-full.txt`, footer y navegación.
3. Cada plantilla emite **exactamente un** `canonical` y **al menos un** JSON-LD en el HTML crudo.
4. Un solo `#medicalbusiness`; cero `LocalBusiness` por ciudad; cero `FAQPage` duplicados.
5. Títulos ≤60 caracteres sin marca duplicada; descripciones 140–160.
6. `/services/remote-patient-monitoring` publicada, con schema válido, versión ES y enlaces desde home y ciudades.
7. 63 páginas ciudad×servicio indexables con ≥300 palabras únicas; el resto `noindex,follow`.
8. `/es` completo para la superficie comercial, con `hreflang` recíproco y sin cadenas en inglés.
9. Rediseño aplicado a todas las plantillas con Lighthouse móvil ≥90 (o excepción documentada).
10. Eventos GA4 disparando y GSC verificado.
11. NPI eliminados o verificados; médico supervisor nombrado o lenguaje ajustado.
12. Cabeceras de seguridad presentes en producción.
13. Las respuestas del FAQ están en el HTML crudo (verificado con `curl`) y el `FAQPage` coincide con lo visible.
14. Cero afirmaciones sin fuente (“most trusted”, pacientes, ZIPs, reseñas) y una sola entidad “Noble Health House Calls”.
15. Fechas de revisión médica visibles y `dateModified` reales.
16. **Cero cifras de precio** en HTML, JSON-LD, llms o posts (verificado con búsqueda de `$` y patrones numéricos).
17. **“Most insurance accepted” sin listas de pagadores** en todo el sitio y en llms.
18. **Ningún commit ni push ejecutado por Claude**; el cliente revisa el diff y despliega.

---

## 11. Orden de ejecución

1. **Desbloqueo:** commit + deploy de lo existente; redirects; verificar 200s.
2. **Fundaciones SEO:** canonicals, JSON-LD server-side, un solo `#medicalbusiness`, FAQ único, títulos, OG, robots, llms, sitemap, fuentes, NPI.
3. **Contenido:** hub de house calls, poda a 63, expansión de ciudades flojas, enlaces internos, consolidación de posts.
4. **Noble Connect:** datos, página, schema, integración, ES.
5. **Bilingüe:** infraestructura next-intl, traducción, hreflang, QA.
6. **Rediseño:** tokens, componentes, plantillas, QA visual y de accesibilidad.
7. **Medición y validación:** GA4, GSC, Rich Results, Lighthouse, checklist de aceptación.

---

## 12. Decisiones del cliente

### Resueltas

1. **Precios:** retirar todos. Cero cifras en el sitio, incluidos posts y llms.
2. **Noble Connect:** ya opera con pacientes. Se publica como servicio real, sin precios y sin describirlo como medición de presión.
3. **Seguros:** “Most insurance accepted”, sin enumerar pagadores.
4. **Git y despliegue:** el cliente revisa y hace commit/push. Claude no toca git.
5. **Diseño:** Houston local cálido, con OpenDesign `warm-editorial` como base.
6. **Idioma:** bilingüe completo EN/ES.

### Pendientes (no bloquean el arranque; sí bloquean publicación de esas piezas)

7. **Español:** confirmar quién hace la revisión clínica humana antes de publicar `/es` y si las 63 páginas ciudad×servicio ES entran en el lanzamiento o en fase 2. Mientras tanto, el builder redacta y deja el contenido marcado para revisión.
8. **Revisor médico:** nombre, credenciales y fechas para “Medically reviewed by” y `lastReviewed`. Hasta tenerlo, el bloque no se publica.
9. **Privacidad y medición:** ¿hay GA4/GTM, GSC, Bing y Places? ¿BAAs con Make.com/Vercel/GA4? No existe `/privacy` ni aviso HIPAA/consentimiento de telemedicina. Hasta tenerlo, los eventos GA4 se implementan con ID por variable de entorno y sin enviar PHI; no se activa nada externo.
10. **Cobertura:** ¿21 ciudades, lista de ZIPs o radio? ¿Criterios de homebound? Sin lista, el verificador de ZIP se limita a las 21 ciudades y el telehealth se muestra como “todo Texas”.
11. **Afirmaciones:** cuáles son verificables (“1.200+ pacientes”, “180+ ZIPs”, “40+ agencias”, “most-established”, “same-day”, “Best of Katy”, “50+ reseñas / 5.0”). Las no verificadas se eliminan por defecto.
12. **Médico supervisor y NPIs:** nombre/NPI del MD/DO y NPIs reales de las dos proveedoras. Hasta tenerlos, se omite el bloque NPI y no se nombra al supervisor.
