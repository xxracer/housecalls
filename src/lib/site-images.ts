/**
 * Named image slots for the site. Replace the files in
 * public/images/sections/ keeping the same names and the design picks them up.
 */
export const SECTION_IMAGES = {
  hero: '/images/sections/hero.jpg',
  'weight-loss': '/images/hero/weight-loss.webp',
  'mens-health': '/images/hero/mens-health.webp',
  'iv-therapy': '/images/hero/iv-therapy.webp',
  'primary-transitional': '/images/hero/primary-transitional.webp',
  'remote-monitoring': '/images/hero/remote-monitoring.webp',
  clinic: '/images/sections/clinic.jpg',
  city: '/images/sections/city.jpg',
} as const;

export type SectionImageKey = keyof typeof SECTION_IMAGES;

/** Hero-only images. The services index keeps SECTION_IMAGES. */
export const HERO_IMAGES = {
  'weight-loss': {
    src: '/images/hero/weight-loss.webp',
    alt: 'Medical weight loss consultation with a Noble Health clinician in Houston',
    title: 'Medical weight loss consultation',
  },
  'mens-health': {
    src: '/images/hero/mens-health.webp',
    alt: 'Testosterone therapy consultation with hormone lab review in Houston',
    title: 'Testosterone therapy consultation',
  },
  'remote-monitoring': {
    src: '/images/hero/remote-monitoring.webp',
    alt: 'Patient using a connected monitoring device at home with Noble Connect',
    title: 'Noble Connect remote monitoring',
  },
  'iv-therapy': {
    src: '/images/hero/iv-therapy.webp',
    alt: 'IV therapy administered by a clinician during a home visit in Houston',
    title: 'IV therapy at home',
  },
  'primary-transitional': {
    src: '/images/hero/primary-transitional.webp',
    alt: 'Clinician examining an older patient at home in Houston',
    title: 'Primary care at home',
  },
} as const;
