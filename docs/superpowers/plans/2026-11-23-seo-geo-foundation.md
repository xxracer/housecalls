# SEO/GEO Foundation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make every route emit correct canonicals, one clean business entity, server-rendered JSON-LD, one FAQPage, honest titles/descriptions, no published prices, and a crawlable programmatic layer — so the site is indexable and citable before any redesign.

**Architecture:** Extract all structured data and metadata rules into pure modules (`src/lib/schema.ts`, `src/lib/seo.ts`, `src/lib/indexing.ts`, `src/lib/llms.ts`) with unit tests. Replace `next/script` JSON-LD with a server-rendered `<JsonLd>` component. Make `robots.txt` and `llms.txt` generated routes so they cannot drift from `data.ts`/`cities.ts`. Add a post-build HTML verifier that fails on the regressions this plan exists to prevent.

**Tech Stack:** Next.js 15.3 App Router, React 18, TypeScript, Tailwind 3, Vitest, Cheerio.

**Spec:** `docs/superpowers/specs/2026-11-23-noble-health-relaunch-design.md`

## Global Constraints

- **Never run `git commit` or `git push`.** The client reviews and commits. End every task with a review handoff, not a commit.
- **No price figures anywhere**: no `$`, no “per month”, no dollar ranges in pages, data, JSON-LD, blog posts, or llms files. Pricing copy becomes “Most insurance accepted. We verify benefits and quote before you commit.”
- **Insurance copy is exactly “Most insurance accepted.”** Never enumerate payers or plans (no Medicare, Medicaid, Aetna, BCBS, etc.).
- **Noble Connect (RPM) exists and operates, but publishes no prices and is never described as measuring blood pressure.**
- One business entity only: `Noble Health House Calls`, `@id` = `${BRAND.domain}#medicalbusiness`.
- Server-rendered JSON-LD only. No `next/script` for schema.
- Canonical must be absolute and unique per route.
- Titles ≤ 65 characters including brand; descriptions 140–160 characters.
- English URLs must not change.
- Node 20+, Next 15.3, React 18.

## Review Focus

These are the failure modes the spec implies and the tasks must pin with tests:

1. **A new route forgets its canonical** and inherits `/` from the root layout → every route test asserts exactly one absolute canonical matching its path.
2. **A template emits schema client-side** → the post-build verifier asserts every prerendered HTML file contains at least one `script[type="application/ld+json"]`.
3. **A city×service page gets indexed before it has unique copy** → `sitemap.ts` and `pageMetadata` must both consult `isIndexableCityService`, tested together.
4. **A price string is reintroduced** in data, copy, or llms → a verifier greps rendered text and generated llms output for `$` followed by a digit.
5. **A duplicate entity or FAQPage appears** → tests assert exactly one `FAQPage` per page and zero per-city `LocalBusiness` nodes.

---

### Task 1: Test harness and data invariants

**Files:**
- Create: `vitest.config.ts`
- Create: `tests/data-invariants.test.ts`
- Modify: `package.json` (scripts + devDependencies)

**Interfaces:**
- Produces: `npm test` runs Vitest in Node; `@/` alias resolves to `src/`.

- [ ] **Step 1: Install the test tooling**

Run: `npm i -D vitest cheerio`

- [ ] **Step 2: Create `vitest.config.ts`**

```ts
import { defineConfig } from 'vitest/config';
import path from 'node:path';

export default defineConfig({
  test: { environment: 'node', include: ['tests/**/*.test.ts', 'tests/**/*.test.tsx'] },
  resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
  esbuild: { jsx: 'automatic' },
});
```

- [ ] **Step 3: Add scripts to `package.json`**

```json
"test": "vitest run",
"test:watch": "vitest",
"verify:seo": "node scripts/verify-seo.mjs"
```

- [ ] **Step 4: Write the failing invariants test**

`tests/data-invariants.test.ts`:

```ts
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { services, providers, generalFaq } from '@/lib/data';
import { cities } from '@/lib/cities';

describe('data invariants', () => {
  it('has unique service slugs', () => {
    const slugs = services.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('has unique city slugs', () => {
    const slugs = cities.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('contains no price figures in service copy', () => {
    expect(JSON.stringify(services)).not.toMatch(/\$\s?\d/);
  });

  it('contains no placeholder NPI comments', () => {
    const source = readFileSync('src/lib/data.ts', 'utf8');
    expect(source).not.toContain('placeholder');
  });

  it('has at least one FAQ entry per service', () => {
    for (const s of services) expect(s.faq.length).toBeGreaterThan(0);
  });

  it('has a 140-160 char description available for every city', () => {
    for (const c of cities) {
      const text = c.metaDescription('Ozempic');
      expect(text.length).toBeGreaterThanOrEqual(140);
      expect(text.length).toBeLessThanOrEqual(160);
    }
  });
});
```

- [ ] **Step 5: Run the tests to verify they fail**

Run: `npm test -- tests/data-invariants.test.ts`
Expected: FAIL on price figures, placeholder NPI, and short city descriptions.

- [ ] **Step 6: Stop for review**

Report the failing assertions; do not commit.

---

### Task 2: Central schema module and `JsonLd` component

**Files:**
- Create: `src/lib/schema.ts`
- Create: `src/components/json-ld.tsx`
- Test: `tests/schema.test.tsx`

**Interfaces:**
- Consumes: `BRAND` from `@/lib/brand-voice`.
- Produces:
  - `MEDICAL_BUSINESS_ID: string`
  - `medicalBusiness(): SchemaNode`
  - `organization(): SchemaNode`
  - `physician(input: { id: string; name: string; jobTitle: string; specialties: string[] }): SchemaNode`
  - `serviceNode(input: { name: string; description: string; url: string; areaServed: string[] }): SchemaNode`
  - `faqPage(faq: { question: string; answer: string }[]): SchemaNode`
  - `breadcrumbs(items: { name: string; url: string }[]): SchemaNode`
  - `medicalWebPage(input: { name: string; url: string; description: string; lastReviewed?: string }): SchemaNode`
  - `<JsonLd data={unknown | unknown[]} id?={string} />`

- [ ] **Step 1: Write the failing schema test**

`tests/schema.test.tsx`:

```tsx
import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  MEDICAL_BUSINESS_ID, medicalBusiness, serviceNode, faqPage, breadcrumbs,
} from '@/lib/schema';
import { JsonLd } from '@/components/json-ld';

describe('schema builders', () => {
  it('uses one stable business @id', () => {
    expect(medicalBusiness()['@id']).toBe(MEDICAL_BUSINESS_ID);
    expect(MEDICAL_BUSINESS_ID).toContain('#medicalbusiness');
  });

  it('references the business instead of duplicating it', () => {
    const node = serviceNode({ name: 'Ozempic', description: 'd', url: 'https://x/y', areaServed: ['Katy'] });
    expect(node.provider).toEqual({ '@id': MEDICAL_BUSINESS_ID });
    expect(node).not.toHaveProperty('address');
  });

  it('builds a FAQPage from the same array the UI renders', () => {
    const node = faqPage([{ question: 'Q?', answer: 'A.' }]);
    expect(node['@type']).toBe('FAQPage');
    expect(node.mainEntity).toHaveLength(1);
  });

  it('renders JSON-LD in server markup', () => {
    const html = renderToStaticMarkup(<JsonLd data={medicalBusiness()} id="ld-business" />);
    expect(html).toContain('type="application/ld+json"');
    expect(html).toContain('#medicalbusiness');
  });

  it('builds breadcrumbs with absolute URLs', () => {
    const node = breadcrumbs([{ name: 'Home', url: 'https://x/' }]);
    expect(node['@type']).toBe('BreadcrumbList');
  });
});
```

- [ ] **Step 2: Run to verify it fails**

Run: `npm test -- tests/schema.test.tsx`
Expected: FAIL — modules not found.

- [ ] **Step 3: Implement `src/lib/schema.ts`**

Use `BRAND` for name, phone, address, geo, hours, `sameAs`. `medicalBusiness()` must include `@id`, `name`, `url`, `telephone`, `address`, `geo`, `openingHoursSpecification`, `medicalSpecialty: ['PrimaryCare','Endocrine','Geriatric']`, `sameAs` (socials + verified GBP only), and `availableService`. Never emit `weightManagement`, `mensHealth`, `conciergeMedicine`. `serviceNode` returns `{ '@context', '@type': 'Service', name, description, url, provider: { '@id': MEDICAL_BUSINESS_ID }, areaServed }`.

- [ ] **Step 4: Implement `src/components/json-ld.tsx`**

```tsx
export function JsonLd({ data, id }: { data: unknown | unknown[]; id?: string }) {
  return <script id={id} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
```

- [ ] **Step 5: Run to verify it passes**

Run: `npm test -- tests/schema.test.tsx`
Expected: PASS.

- [ ] **Step 6: Stop for review**

---

### Task 3: Server-render JSON-LD and collapse to one entity

**Files:**
- Modify: `src/app/layout.tsx` (replace `Script` + inline `jsonLd` with `JsonLd` + schema builders)
- Modify: `src/app/services/page.tsx`
- Modify: `src/app/services/[slug]/page.tsx`
- Modify: `src/app/service-areas/[city]/page.tsx`
- Modify: `src/app/service-areas/[city]/[service]/page.tsx`
- Modify: `src/app/clinic-visit/page.tsx`
- Modify: `src/app/contact/page.tsx`
- Modify: `src/app/blog/[slug]/page.tsx`
- Test: `tests/schema-rendering.test.tsx`

**Interfaces:**
- Consumes: `JsonLd`, `medicalBusiness`, `serviceNode`, `faqPage`, `breadcrumbs`, `medicalWebPage` from Task 2.

- [ ] **Step 1: Write the failing rendering test**

Assert with `fs.readFileSync` on source files:
- `layout.tsx` no longer imports `Script` from `next/script`.
- `[city]/[service]/page.tsx` contains no `LocalBusiness` string.
- `clinic-visit/page.tsx` contains no `'@type': 'MedicalBusiness'` literal.
- Every file listed above contains `<JsonLd`.

```ts
const read = (p: string) => readFileSync(p, 'utf8');
expect(read('src/app/layout.tsx')).not.toContain("from 'next/script'");
expect(read('src/app/service-areas/[city]/[service]/page.tsx')).not.toContain('LocalBusiness');
```

- [ ] **Step 2: Run to verify it fails**

Run: `npm test -- tests/schema-rendering.test.tsx`
Expected: FAIL.

- [ ] **Step 3: Rewrite each template**

- `layout.tsx`: render `<JsonLd id="ld-business" data={[medicalBusiness(), organization(), physician(...)]} />` in `<body>` (not a manual `<head>`). Keep the two `Physician` nodes only if their names/credentials are accurate; otherwise omit until Task 7 supplies real data.
- `services/page.tsx`, `contact/page.tsx`, `clinic-visit/page.tsx`: reference `{ '@id': MEDICAL_BUSINESS_ID }` only; do not redefine the business.
- `services/[slug]/page.tsx`: `<JsonLd data={[serviceNode(...), faqPage(service.faq)]} />`; remove the `EnhancedFaq`-injected duplicate.
- `[city]/page.tsx`: add `<JsonLd data={[medicalWebPage(...), breadcrumbs(...)]} />`.
- `[city]/[service]/page.tsx`: delete the entire `LocalBusiness` node; keep `Service` + `FAQPage`; add breadcrumbs.
- `blog/[slug]/page.tsx`: `<JsonLd data={blogPosting} />` with `dateModified` and `publisher.logo`.

- [ ] **Step 4: Run to verify it passes**

Run: `npm test -- tests/schema-rendering.test.tsx`
Expected: PASS.

- [ ] **Step 5: Build and inspect raw HTML**

Run: `npm run build` then `node scripts/verify-seo.mjs` (created in Task 10; until then use `grep -r "application/ld+json" .next/server/app | head`).
Expected: every template's HTML contains the tag.

- [ ] **Step 6: Stop for review**

---

### Task 4: Canonicals and metadata rules

**Files:**
- Create: `src/lib/seo.ts`
- Modify: `src/app/layout.tsx`
- Modify: every page listed in Task 3 plus `src/app/page.tsx`, `src/app/about/page.tsx`, `src/app/blog/page.tsx`, `src/app/referrals/page.tsx`, `src/app/service-areas/page.tsx`
- Test: `tests/seo-metadata.test.ts`

**Interfaces:**
- Produces:
  - `SITE_NAME = 'Noble Health House Calls'`
  - `canonicalFor(path: string): string`
  - `pageMetadata(input: { title: string; description: string; path: string; image?: string }): Metadata`
  - `fitTitle(title: string): string` — throws if `title.length > 65`
  - `fitDescription(text: string): string` — throws if `< 140` or `> 160`

- [ ] **Step 1: Write the failing test**

```ts
expect(canonicalFor('/services/ozempic')).toBe('https://www.mynoblehousecalls.com/services/ozempic');
expect(canonicalFor('/')).toBe('https://www.mynoblehousecalls.com');
expect(() => fitTitle('x'.repeat(66))).toThrow();
expect(() => fitDescription('short')).toThrow();
```

- [ ] **Step 2: Run to verify it fails**

Run: `npm test -- tests/seo-metadata.test.ts`
Expected: FAIL — module not found.

- [ ] **Step 3: Implement `src/lib/seo.ts`**

`pageMetadata` returns `{ title: { absolute: fitTitle(`${title} | Noble Health`) }, description: fitDescription(description), alternates: { canonical: path }, openGraph: {...}, twitter: {...} }`. Remove `alternates.canonical` from `layout.tsx`. Remove `keywords` arrays from all pages.

- [ ] **Step 4: Update every page to use `pageMetadata`**

Rewrite titles without the brand and descriptions to 140–160 characters. Use `pageMetadata` in `generateMetadata`; for static pages export `metadata = pageMetadata({...})`.

- [ ] **Step 5: Run tests and build**

Run: `npm test -- tests/seo-metadata.test.ts && npm run build`
Expected: PASS; build succeeds.

- [ ] **Step 6: Stop for review**

---

### Task 5: FAQ answers in the DOM and one FAQPage

**Files:**
- Modify: `src/components/enhanced-faq.tsx`
- Modify: `src/app/page.tsx`
- Modify: `src/app/services/[slug]/page.tsx`
- Modify: `src/app/service-areas/[city]/[service]/page.tsx`
- Test: `tests/faq-dom.test.tsx`

**Interfaces:**
- `EnhancedFaq` props become `{ faqData: { question: string; answer: string }[] }`; remove `enhancedFaqContent`.

- [ ] **Step 1: Write the failing test**

Render `EnhancedFaq` with `renderToStaticMarkup` and assert `A.` and the question text are present in the markup. Assert the component does not call `document`.

- [ ] **Step 2: Run to verify it fails**

Run: `npm test -- tests/faq-dom.test.tsx`
Expected: FAIL — answers absent.

- [ ] **Step 3: Replace the Radix accordion with native `<details>`**

```tsx
<details className="group rounded-xl border bg-card">
  <summary className="cursor-pointer list-none p-5 font-semibold">{f.question}</summary>
  <div className="px-5 pb-5 text-muted-foreground">{f.answer}</div>
</details>
```

Remove the `useEffect` that appends JSON-LD. Delete the `enhancedFaqContent` prop at all call sites.

- [ ] **Step 4: Keep exactly one `FAQPage` per page**

Home: `faqPage(generalFaq.slice(0, 12))` rendered once with `<JsonLd>`. Service and city pages: same array the UI renders.

- [ ] **Step 5: Run tests and build**

Run: `npm test -- tests/faq-dom.test.tsx && npm run build`
Expected: PASS.

- [ ] **Step 6: Stop for review**

---

### Task 6: Remove every price

**Files:**
- Modify: `src/lib/data.ts` (all `longDescription`, `summary`, FAQ, pricing prose)
- Modify: `src/app/clinic-visit/page.tsx` (price table + `OfferCatalog`)
- Modify: `src/app/services/page.tsx`, `src/app/services/[slug]/page.tsx` (any price copy)
- Modify: `src/app/blog/[slug]/page.tsx` (cost posts)
- Modify: `public/llms.txt`, `public/llms-full.txt`, `public/llm.txt`
- Test: `tests/no-prices.test.ts`

**Interfaces:**
- Produces: `PRICE_FREE` copy rule; cost posts either rewritten without figures or removed with a 301 (see Task 9).

- [ ] **Step 1: Write the failing test**

```ts
const files = ['src/lib/data.ts', 'src/app/clinic-visit/page.tsx', 'public/llms.txt', 'public/llms-full.txt'];
for (const f of files) expect(read(f)).not.toMatch(/\$\s?\d/);
expect(JSON.stringify(services)).not.toMatch(/\b\d{2,4}\s?(per month|\/mo)\b/i);
```

- [ ] **Step 2: Run to verify it fails**

Run: `npm test -- tests/no-prices.test.ts`
Expected: FAIL.

- [ ] **Step 3: Rewrite copy**

Replace price paragraphs with: “Most insurance accepted. We verify your benefits and quote you before you commit.” Remove the `/clinic-visit` price table and `OfferCatalog`; replace with “What's included” and “Insurance & billing”. Rewrite `trt-cost-houston` and `ozempic-without-insurance-texas` as cost-factor/insurance-process posts with no numbers, or remove them and add 301s in Task 9.

- [ ] **Step 4: Run test and build**

Run: `npm test -- tests/no-prices.test.ts && npm run build`
Expected: PASS.

- [ ] **Step 5: Stop for review**

---

### Task 7: Claims, NPIs, insurance language

**Files:**
- Modify: `src/lib/data.ts` (providers: remove `npi`, remove unsourced stats)
- Modify: `src/app/about/page.tsx` (remove NPI block and registry links)
- Modify: `src/lib/brand-voice.ts` (tagline: remove “most trusted”)
- Modify: `src/app/page.tsx` (stats band: remove or replace unsourced numbers)
- Modify: `src/components/hero-google-reviews.tsx` (remove hardcoded 5.0/50+)
- Modify: `public/llms*.txt`
- Test: `tests/claims.test.ts`

**Interfaces:**
- Produces: `PROVIDER_SCHEMA_TYPE = 'Person'`; only an MD/DO may be `Physician`.

- [ ] **Step 1: Write the failing test**

```ts
expect(read('src/lib/brand-voice.ts')).not.toMatch(/most trusted/i);
expect(read('src/app/about/page.tsx')).not.toContain('npiregistry');
expect(JSON.stringify(providers)).not.toContain('npi');
expect(read('src/components/hero-google-reviews.tsx')).not.toContain('50+');
```

- [ ] **Step 2: Run to verify it fails**

Run: `npm test -- tests/claims.test.ts`
Expected: FAIL.

- [ ] **Step 3: Apply the copy rules**

- Replace “Houston's most trusted” with a factual line: “Houston-area house calls, telehealth, and a clinic in Katy.”
- Remove the stats band values `1,200+`, `180+`, `< 24h` unless the client supplies a source; replace with “Same-day appointments available”, “Telehealth across Texas”, “Clinic in Katy”.
- Remove both NPIs and the registry links; remove `npi` from the `Provider` type.
- Replace any payer enumeration with “Most insurance accepted.”
- In schema, NPs are `Person` + `employee`; never `Physician`.

- [ ] **Step 4: Run test and build**

Run: `npm test -- tests/claims.test.ts && npm run build`
Expected: PASS.

- [ ] **Step 5: Stop for review**

---

### Task 8: Programmatic pruning and sitemap

**Files:**
- Create: `src/lib/indexing.ts`
- Modify: `src/app/service-areas/[city]/[service]/page.tsx`
- Modify: `src/app/sitemap.ts`
- Test: `tests/indexing.test.ts`

**Interfaces:**
- Produces:
  - `INDEXABLE_CITY_SERVICES = ['ozempic', 'testosterone-therapy', 'primary-care'] as const`
  - `isIndexableCityService(slug: string): boolean`
  - `indexableCityServicePairs(): { city: string; service: string }[]`

- [ ] **Step 1: Write the failing test**

```ts
expect(indexableCityServicePairs()).toHaveLength(63);
expect(isIndexableCityService('ozempic')).toBe(true);
expect(isIndexableCityService('iv-therapy')).toBe(false);
```

- [ ] **Step 2: Run to verify it fails**

Run: `npm test -- tests/indexing.test.ts`
Expected: FAIL.

- [ ] **Step 3: Implement indexing + metadata**

In `generateMetadata`, add `robots: { index: isIndexableCityService(slug), follow: true }`. In `sitemap.ts`, include only indexable pairs; remove `new Date()` freshness for static routes and use real dates (build date is acceptable only for `/`; city/service URLs use a fixed `2026-11-23` until content changes).

- [ ] **Step 4: Run test and build**

Run: `npm test -- tests/indexing.test.ts && npm run build`
Expected: PASS; sitemap has 63 city×service URLs, not 168.

- [ ] **Step 5: Stop for review**

---

### Task 9: Internal linking (footer, breadcrumbs, nearby)

**Files:**
- Create: `src/lib/neighborhoods.ts`
- Modify: `src/components/layout/footer.tsx`
- Modify: `src/app/service-areas/[city]/[service]/page.tsx`
- Modify: `src/app/service-areas/[city]/page.tsx`
- Test: `tests/internal-links.test.ts`

**Interfaces:**
- Produces: `neighborhoodToCity: Record<string, string>` covering every `city.nearby` value; `siblingCities(citySlug: string, limit = 6): City[]` selecting by shared `region` first.

- [ ] **Step 1: Write the failing test**

```ts
for (const c of cities) for (const n of c.nearby) expect(neighborhoodToCity[n]).toBeTruthy();
expect(siblingCities('katy', 6)).toHaveLength(6);
```

- [ ] **Step 2: Run to verify it fails**

Run: `npm test -- tests/internal-links.test.ts`
Expected: FAIL.

- [ ] **Step 3: Implement**

- Footer renders all 8 services and all 21 cities.
- City×service renders a breadcrumb (`Home > Service Areas > {City} > {Service}`), a link to `/services/{slug}`, an “All services in {City}” block, and region-based siblings.
- `nearby` chips become `<Link href={/service-areas/${neighborhoodToCity[n]}}>`.

- [ ] **Step 4: Run test and build**

Run: `npm test -- tests/internal-links.test.ts && npm run build`
Expected: PASS.

- [ ] **Step 5: Stop for review**

---

### Task 10: Generated robots, llms, OG, redirects, verifier

**Files:**
- Create: `src/lib/llms.ts`
- Create: `src/app/llms.txt/route.ts`
- Create: `src/app/llms-full.txt/route.ts`
- Create: `src/app/og-default.png/route.tsx`
- Create: `src/app/logo.png/route.tsx`
- Create: `scripts/verify-seo.mjs`
- Modify: `src/app/robots.ts`
- Modify: `src/app/layout.tsx` (remove `alternates.types`; reference generated images)
- Modify: `next.config.ts` (redirects)
- Delete: `public/llms.txt`, `public/llms-full.txt`, `public/llm.txt`, `public/keywords.txt`
- Test: `tests/llms.test.ts`

**Interfaces:**
- Produces:
  - `buildLlmsTxt(): string`
  - `buildLlmsFullTxt(): string`
  - `GET(): Response` for both routes
  - `verifySeo(root = '.next/server/app'): { failures: string[] }`

- [ ] **Step 1: Write the failing test**

```ts
const txt = buildLlmsTxt();
expect(txt.length).toBeLessThan(20000);
for (const s of services) expect(txt).toContain(`/services/${s.slug}`);
for (const c of cities) expect(txt).toContain(`/service-areas/${c.slug}`);
expect(txt).not.toMatch(/\$\s?\d/);
expect(txt).not.toContain('Noble Clinic');
```

- [ ] **Step 2: Run to verify it fails**

Run: `npm test -- tests/llms.test.ts`
Expected: FAIL.

- [ ] **Step 3: Implement generators and routes**

`llms.txt`: H1, blockquote, sections Core pages / Services / Service areas / About. `llms-full.txt`: adds per-service summaries and FAQ (no prices). Routes return `text/plain; charset=utf-8` with `export const dynamic = 'force-static'`.

- [ ] **Step 4: OG and logo routes**

`og-default.png/route.tsx` returns `new ImageResponse(<div style={{...}}>Noble Health House Calls — House calls, telehealth, and a clinic in Katy</div>, { width: 1200, height: 630 })`. `logo.png/route.tsx` returns 512×512 with the initials “NH”. Point `layout.tsx` OG/schema at these absolute URLs.

- [ ] **Step 5: Robots + redirects**

`robots.ts`: `sitemap: ['https://www.mynoblehousecalls.com/sitemap.xml']` only; keep the AI search-tier allow-list; remove the three llms entries from `sitemap`. `next.config.ts`: 308 `/services/weight-loss` → `/services/ozempic`; 301 `/llm.txt` → `/llms.txt`; add redirects for removed cost posts if Task 6 deleted them.

- [ ] **Step 6: Write `scripts/verify-seo.mjs`**

Walk `.next/server/app/**/*.html`, parse with Cheerio, and fail when:
- zero or more than one `link[rel=canonical]`;
- the canonical is not absolute, or does not equal the URL derived from the file path (`index.html` → `/`, `foo.html` → `/foo`);
- zero `script[type="application/ld+json"]`;
- body text matches `/\$\s?\d/`;
- `LocalBusiness` node whose name contains ` — `;
- more than one `FAQPage` per page;
- title length > 65 or description outside 140–160.

- [ ] **Step 7: Run tests, build, verify**

Run: `npm test && npm run build && npm run verify:seo`
Expected: all tests pass; verifier reports zero failures.

- [ ] **Step 8: Stop for review**

---

## Follow-up plans

- `2026-11-23-content-and-house-calls.md` — `/house-call-doctor-houston` hub, retarget `/service-areas/houston`, expand the six thin cities, blog consolidation with 301s, author/medical-review blocks, comparison tables, answer-first blocks.
- `2026-11-23-noble-connect-rpm.md` — RPM page, schema, home/city integration, ES.
- `2026-11-23-bilingual.md` — next-intl, `/es` surface, hreflang, translations.
- `2026-11-23-warm-local-redesign.md` — tokens, components, templates, accessibility, Lighthouse.

## Spec coverage map

| Spec section | Plan 1 task | Follow-up |
|---|---|---|
| 2.1 deployment drift | 10 (redirects, verifier) | client deploys |
| 2.2 canonicals / schema / llms / headers | 3, 4, 10 | — |
| 2.3 schema entities, FAQ, NPI | 2, 3, 5, 7 | — |
| 2.4 titles/descriptions | 4 | — |
| 2.5 programmatic content | 8 (pruning) | content plan |
| 2.6 GEO citability | 5, 6, 7 | content plan |
| 6.1 house-call hub | — | content plan |
| 6.2 Noble Connect | — | RPM plan |
| 6.3 SEO/GEO changes | 1–10 | content plan |
| 6.4 bilingual | — | bilingual plan |
| 6.5 redesign | — | redesign plan |
| 6.6 conversion | 6, 7 | redesign plan |
| 6.7 measurement | — | content plan / client access |
