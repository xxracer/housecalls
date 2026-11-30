import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { getChatGroups } from '@/lib/chat-groups';

const read = (p: string) => readFileSync(p, 'utf8');

describe('hero service carousel and chat', () => {
  it('has one synchronized slide per service in both languages', () => {
    const en = getChatGroups('en');
    const es = getChatGroups('es');
    expect(en).toHaveLength(5);
    expect(es.map((s) => s.id)).toEqual(en.map((s) => s.id));
    for (const slide of [...en, ...es]) {
      expect(slide.body.length).toBeGreaterThan(60);
      expect(slide.image).toMatch(/wixstatic|\/images\//);
      expect(slide.href).toMatch(/(services|servicios|contact|contacto)/);
    }
  });

  it('changes text together with the image', () => {
    const source = read('src/components/hero-service-carousel.tsx');
    expect(source).toContain('aria-live="polite"');
    expect(source).toContain('setInterval');
    expect(source).toContain('item.body');
  });

  it('ships a guided chat: greeting, name, service list, human fallback and booking', () => {
    const source = read('src/components/predefined-chat.tsx');
    expect(source).toContain('How can I help you today?');
    expect(source).toContain('pleasure of speaking with');
    expect(source).toContain('no humans are available');
    expect(source).toContain('/contact');
    expect(source).toContain('/es/contacto');
    expect(source).toContain('911');
    expect(source).toContain('Little Noble');
    expect(source).toContain('Hola, soy Little Noble');
    expect(source).toContain('noble-chat-greeted');
    expect(source).not.toContain('Nobu');
    expect(source).toContain('router.push');
    expect(source).toContain('#booking');
  });
});
