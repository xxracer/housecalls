/**
 * Filters cold outreach that arrives through the patient contact form:
 * "we can improve your SEO", "we make videos for your website", "buy
 * backlinks", etc. Real patient messages (including "video visit") are not
 * matched.
 */
const MARKETING_PATTERNS: RegExp[] = [
  /\bseo\b/i,
  /search engine (optimization|ranking|marketing)/i,
  /\bbacklinks?\b/i,
  /link building/i,
  /guest post/i,
  /digital marketing/i,
  /marketing agency/i,
  /lead generation/i,
  /increase (your )?(traffic|ranking|rankings|leads|sales)/i,
  /first page of google/i,
  /google ranking/i,
  /rank (higher|on google|#1)/i,
  /improve your (website|site|seo|online presence)/i,
  /redesign (your|the) (website|site)/i,
  /web ?site (design|development|redesign)/i,
  /web design/i,
  /we (can|would like to) help (you )?(grow|rank|improve|redesign)/i,
  /(create|make|produce) (a )?video (for|about) your (website|site|business)/i,
  /youtube (channel|growth|video)/i,
  /social media (management|marketing|growth)/i,
  /mobile app (for|development)/i,
  /app development/i,
  /cold email/i,
  /business (growth|consulting) (offer|proposal)/i,
  /posicionamiento (web|seo|en google)/i,
  /posicionar (su|tu) (sitio|web|p[aá]gina|negocio)/i,
  /dise[nñ]o (de |del )?(sitio|web|p[aá]gina)/i,
  /redise[nñ]ar (su|tu) (sitio|web|p[aá]gina)/i,
  /agencia (de |digital|de marketing)/i,
  /mejorar (su|tu) (sitio|web|p[aá]gina|presencia)/i,
  /(hacer|crear|producir) (un )?v[ií]deo (para|de) (su|tu) (sitio|web|negocio)/i,
  /m[aá]s clientes|conseguir clientes|generar clientes/i,
  /primera p[aá]gina de google/i,
  /campa[nñ]a de marketing/i,
  /clientes potenciales|generaci[oó]n de leads/i,
];

export function isMarketingSpam(text: string): boolean {
  if (!text) return false;
  return MARKETING_PATTERNS.some((pattern) => pattern.test(text));
}
