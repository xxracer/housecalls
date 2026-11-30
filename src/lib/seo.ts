import type { Metadata } from 'next';
import { BRAND } from '@/lib/brand-voice';

export const SITE_NAME = BRAND.legalName;
export const TITLE_SUFFIX = '| Noble Health';
export const DEFAULT_OG_IMAGE = `${BRAND.domain}/og-default.png`;

export function canonicalFor(path: string): string {
  const clean = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
  return `${BRAND.domain}${clean}`;
}

export function fitTitle(title: string): string {
  if (title.length > 60) {
    throw new Error(`Title too long (${title.length} chars): ${title}`);
  }
  return title;
}

export function fitDescription(text: string): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length < 140 || clean.length > 160) {
    throw new Error(`Description must be 140-160 chars (${clean.length}): ${clean}`);
  }
  return clean;
}

export function pageMetadata(input: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
  esPath?: string;
}): Metadata {
  const fullTitle = fitTitle(`${input.title} ${TITLE_SUFFIX}`);
  const description = fitDescription(input.description);
  const image = input.image ?? DEFAULT_OG_IMAGE;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: {
      canonical: input.path,
      ...(input.esPath ? { languages: { en: input.path, es: input.esPath, 'x-default': input.path } } : {}),
    },
    openGraph: {
      type: input.type ?? 'website',
      locale: 'en_US',
      url: canonicalFor(input.path),
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
