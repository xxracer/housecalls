import type { MetadataRoute } from 'next';
import { services, blogPosts } from '@/lib/data';
import { cities } from '@/lib/cities';
import { indexableCityServicePairs } from '@/lib/indexing';
import { servicesEs } from '@/lib/i18n/es/services';
import { citiesEs } from '@/lib/i18n/es/cities';
import { blogPostsEs } from '@/lib/i18n/es/blog';
import { HERO_IMAGES, SECTION_IMAGES } from '@/lib/site-images';

const BASE = 'https://www.mynoblehousecalls.com';
const CONTENT_DATE = new Date('2026-11-23');

/**
 * Master sitemap. Only URLs with unique content are listed. City x service
 * combinations outside the indexable set are served with noindex, follow
 * and are deliberately absent here.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  const top: { path: string; priority: number; freq: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
    { path: '/', priority: 1.0, freq: 'weekly' },
    { path: '/services', priority: 0.95, freq: 'weekly' },
    { path: '/house-call-doctor-houston', priority: 0.95, freq: 'monthly' },
    { path: '/about', priority: 0.85, freq: 'monthly' },
    { path: '/contact', priority: 0.9, freq: 'monthly' },
    { path: '/clinic-visit', priority: 0.9, freq: 'monthly' },
    { path: '/referrals', priority: 0.7, freq: 'monthly' },
    { path: '/blog', priority: 0.85, freq: 'weekly' },
    { path: '/service-areas', priority: 0.9, freq: 'monthly' },
  ];

  for (const t of top) {
    entries.push({
      url: `${BASE}${t.path}`,
      lastModified: CONTENT_DATE,
      changeFrequency: t.freq,
      priority: t.priority,
    });
  }

  for (const s of services) {
    entries.push({
      url: `${BASE}/services/${s.slug}`,
      lastModified: CONTENT_DATE,
      changeFrequency: 'monthly',
      priority: 0.9,
      images: [s.image.startsWith('http') ? s.image : `${BASE}${s.image}`],
    });
  }

  for (const p of blogPosts) {
    entries.push({
      url: `${BASE}/blog/${p.slug}`,
      lastModified: new Date(p.date),
      changeFrequency: 'monthly',
      priority: 0.7,
    });
  }

  for (const c of cities) {
    entries.push({
      url: `${BASE}/service-areas/${c.slug}`,
      lastModified: CONTENT_DATE,
      changeFrequency: 'monthly',
      priority: 0.85,
    });
  }

  for (const pair of indexableCityServicePairs()) {
    const service = services.find((item) => item.slug === pair.service);
    entries.push({
      url: `${BASE}/service-areas/${pair.city}/${pair.service}`,
      lastModified: CONTENT_DATE,
      changeFrequency: 'monthly',
      priority: 0.8,
      ...(service
        ? { images: [service.image.startsWith('http') ? service.image : `${BASE}${service.image}`] }
        : {}),
    });
  }

  // Spanish surface
  const topEs = [
    '/es',
    '/es/servicios',
    '/es/areas-de-servicio',
    '/es/medico-a-domicilio-houston',
    '/es/sobre-nosotros',
    '/es/contacto',
    '/es/clinica',
    '/es/referidos',
    '/es/blog',
  ];
  for (const path of topEs) {
    entries.push({ url: `${BASE}${path}`, lastModified: CONTENT_DATE, changeFrequency: 'monthly', priority: path === '/es' ? 0.95 : 0.8 });
  }
  for (const s of servicesEs) {
    entries.push({
      url: `${BASE}/es/servicios/${s.slug}`,
      lastModified: CONTENT_DATE,
      changeFrequency: 'monthly',
      priority: 0.85,
      images: [s.image.startsWith('http') ? s.image : `${BASE}${s.image}`],
    });
  }
  for (const c of citiesEs) {
    entries.push({ url: `${BASE}/es/areas-de-servicio/${c.slug}`, lastModified: CONTENT_DATE, changeFrequency: 'monthly', priority: 0.8 });
  }
  for (const pair of indexableCityServicePairs()) {
    const service = servicesEs.find((item) => item.slug === pair.service);
    entries.push({
      url: `${BASE}/es/areas-de-servicio/${pair.city}/${pair.service}`,
      lastModified: CONTENT_DATE,
      changeFrequency: 'monthly',
      priority: 0.75,
      ...(service
        ? { images: [service.image.startsWith('http') ? service.image : `${BASE}${service.image}`] }
        : {}),
    });
  }
  for (const post of blogPostsEs) {
    entries.push({ url: `${BASE}/es/blog/${post.slug}`, lastModified: new Date(post.date), changeFrequency: 'monthly', priority: 0.7 });
  }

  const home = entries.find((entry) => entry.url === BASE || entry.url === `${BASE}/`);
  if (home) home.images = Object.values(HERO_IMAGES).map((image) => `${BASE}${image.src}`);
  const servicesHub = entries.find((entry) => entry.url === `${BASE}/services`);
  if (servicesHub) servicesHub.images = Object.values(SECTION_IMAGES).map((image) => `${BASE}${image}`);

  return entries;
}
