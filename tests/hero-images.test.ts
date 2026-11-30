import { describe, it, expect } from 'vitest';
import { existsSync, statSync } from 'node:fs';
import { HERO_IMAGES, SECTION_IMAGES } from '@/lib/site-images';
import { getChatGroups } from '@/lib/chat-groups';
import sitemap from '@/app/sitemap';

describe('hero images', () => {
  it('has a local, optimized image and descriptive alt for every group', () => {
    for (const group of getChatGroups('en')) {
      const image = HERO_IMAGES[group.id as keyof typeof HERO_IMAGES];
      expect(image).toBeDefined();
      expect(image.alt.length).toBeGreaterThan(20);
      expect(image.src.startsWith('/images/hero/')).toBe(true);
      expect(existsSync(`public${image.src}`)).toBe(true);
      expect(statSync(`public${image.src}`).size).toBeLessThan(350 * 1024);
    }
  });

  it('uses the hero image in the hero/chat data, not the services index image', () => {
    for (const group of getChatGroups('en')) {
      const image = HERO_IMAGES[group.id as keyof typeof HERO_IMAGES];
      expect(group.image).toBe(image.src);
      expect(group.alt).toBe(image.alt);
    }
  });

  it('uses the same new images in the Five Programs section', () => {
    for (const group of getChatGroups('en')) {
      const key = group.id as keyof typeof HERO_IMAGES;
      expect(SECTION_IMAGES[key]).toBe(HERO_IMAGES[key].src);
    }
  });

  it('publishes the hero images in the image sitemap', () => {
    const urls = sitemap().flatMap((entry) => entry.images ?? []);
    for (const image of Object.values(HERO_IMAGES)) {
      expect(urls).toContain(`https://www.mynoblehousecalls.com${image.src}`);
    }
  });
});
