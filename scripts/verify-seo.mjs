import fs from 'node:fs';
import path from 'node:path';
import * as cheerio from 'cheerio';

const ROOT = process.argv[2] || '.next/server/app';
const ORIGIN = 'https://www.mynoblehousecalls.com';
const failures = [];

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return entry.name.endsWith('.html') ? [full] : [];
  });
}

function urlFor(rel) {
  let p = rel.replace(/\\/g, '/').replace(/\.html$/, '');
  if (p === 'index') return '/';
  if (p.endsWith('/index')) p = p.slice(0, -'/index'.length);
  return `/${p}`;
}

function collectNodes(value, out = []) {
  if (Array.isArray(value)) {
    for (const item of value) collectNodes(item, out);
  } else if (value && typeof value === 'object') {
    if (typeof value['@type'] === 'string') out.push(value);
    for (const child of Object.values(value)) collectNodes(child, out);
  }
  return out;
}

const files = walk(ROOT);
for (const file of files) {
  const rel = path.relative(ROOT, file);
  if (rel.includes('_not-found') || rel.includes('404')) continue;
  const url = urlFor(rel);
  const html = fs.readFileSync(file, 'utf8');
  const $ = cheerio.load(html);

  const canonicals = $('link[rel="canonical"]');
  if (canonicals.length !== 1) {
    failures.push(`${url}: expected 1 canonical, found ${canonicals.length}`);
  } else {
    const href = canonicals.attr('href') || '';
    const expected = `${ORIGIN}${url === '/' ? '' : url}`;
    if (href !== expected) failures.push(`${url}: canonical ${href} != ${expected}`);
    if (!href.startsWith('http')) failures.push(`${url}: canonical is not absolute`);
  }

  const nodes = [];
  $('script[type="application/ld+json"]').each((_, el) => {
    const raw = $(el).text();
    if (!raw.trim()) {
      failures.push(`${url}: empty JSON-LD script`);
      return;
    }
    if (/\$\s?\d/.test(raw)) failures.push(`${url}: price figure inside JSON-LD`);
    if (raw.includes('priceRange')) failures.push(`${url}: priceRange inside JSON-LD`);
    try {
      collectNodes(JSON.parse(raw), nodes);
    } catch {
      failures.push(`${url}: invalid JSON-LD`);
    }
  });
  if (nodes.length === 0) failures.push(`${url}: no JSON-LD`);

  const faqCount = nodes.filter((n) => n['@type'] === 'FAQPage').length;
  if (faqCount > 1) failures.push(`${url}: ${faqCount} FAQPage nodes`);

  for (const node of nodes) {
    if (node['@type'] === 'LocalBusiness' && String(node.name || '').includes(' — ')) {
      failures.push(`${url}: per-city LocalBusiness "${node.name}"`);
    }
  }

  const title = $('title').first().text();
  if (title.length > 60) failures.push(`${url}: title ${title.length} chars`);
  const description = $('meta[name="description"]').attr('content') || '';
  if (description && (description.length < 140 || description.length > 160)) {
    failures.push(`${url}: description ${description.length} chars`);
  }

  const mains = $('main');
  if (mains.length !== 1) failures.push(`${url}: ${mains.length} <main> landmarks`);

  const robotsMeta = $('meta[name="robots"]').attr('content') || '';
  const pair = url.match(/^\/service-areas\/([^/]+)\/([^/]+)$/);
  if (pair) {
    const indexable = ['ozempic', 'testosterone-therapy', 'primary-care'].includes(pair[2]);
    if (indexable && /\bnoindex\b/.test(robotsMeta)) {
      failures.push(`${url}: indexable pair is noindex`);
    }
    if (!indexable && !/\bnoindex\b/.test(robotsMeta)) {
      failures.push(`${url}: pruned pair is missing noindex`);
    }
  }

  $('script, style, noscript').remove();
  const text = $('body').text();
  if (/\$\s?\d/.test(text)) failures.push(`${url}: price figure in visible text`);
}

const robotsPath = path.join(ROOT, 'robots.txt.body');
if (fs.existsSync(robotsPath)) {
  const robots = fs.readFileSync(robotsPath, 'utf8');
  const sitemaps = robots.split('\n').filter((line) => line.toLowerCase().startsWith('sitemap:'));
  if (sitemaps.length !== 1 || !sitemaps[0].includes('sitemap.xml')) {
    failures.push(`robots.txt: unexpected sitemap lines: ${sitemaps.join(' | ')}`);
  }
}

console.log(`Checked ${files.length} HTML files`);
if (failures.length) {
  console.error(`\n${failures.length} failure(s):`);
  for (const failure of failures.slice(0, 80)) console.error(` - ${failure}`);
  process.exit(1);
}
console.log('SEO verification passed');
