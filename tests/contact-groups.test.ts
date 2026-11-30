import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { SERVICE_GROUPS, VISIT_TYPES, groupForService } from '@/lib/service-groups';
import { getChatGroups } from '@/lib/chat-groups';
import { isMarketingSpam } from '@/lib/spam';

const read = (p: string) => readFileSync(p, 'utf8');

describe('service groups, spam filter and email delivery', () => {
  it('groups the services the way the client asked', () => {
    expect(SERVICE_GROUPS.map((g) => g.id)).toEqual([
      'weight-loss',
      'mens-health',
      'remote-monitoring',
      'iv-therapy',
      'primary-transitional',
    ]);
    expect(groupForService('ozempic')).toBe('weight-loss');
    expect(groupForService('weight-loss-injections')).toBe('weight-loss');
    expect(groupForService('testosterone-therapy')).toBe('mens-health');
    expect(groupForService('mens-health')).toBe('mens-health');
    expect(groupForService('primary-care')).toBe('primary-transitional');
    expect(groupForService('transitional-care')).toBe('primary-transitional');
    expect(groupForService('iv-therapy')).toBe('iv-therapy');
    expect(groupForService('remote-patient-monitoring')).toBe('remote-monitoring');
  });

  it('treats telehealth as a visit type and attaches it to primary care, never alone', () => {
    expect(VISIT_TYPES.map((v) => v.id)).toEqual(['telehealth', 'clinic', 'home']);
    expect(SERVICE_GROUPS.some((g) => (g.id as string) === 'telehealth')).toBe(false);
    expect(groupForService('telehealth')).toBe('primary-transitional');
  });

  it('includes remote monitoring in the chat and the form', () => {
    expect(getChatGroups('en').map((g) => g.id)).toContain('remote-monitoring');
    expect(getChatGroups('es').map((g) => g.id)).toContain('remote-monitoring');
    expect(read('src/components/contact-form.tsx')).toContain('SERVICE_GROUPS');
    expect(read('src/components/contact-form.tsx')).toContain('VISIT_TYPES');
  });

  it('blocks SEO / marketing cold outreach but not patient messages', () => {
    expect(isMarketingSpam('We can improve your SEO and get you on the first page of Google')).toBe(true);
    expect(isMarketingSpam('I can make a video about your business and increase traffic')).toBe(true);
    expect(isMarketingSpam('I would like a video visit for weight loss')).toBe(false);
    expect(isMarketingSpam('Please call me about Ozempic')).toBe(false);
    expect(isMarketingSpam('Podemos mejorar el SEO de su sitio y posicionarlo en la primera página de Google')).toBe(true);
    expect(isMarketingSpam('Le hacemos un video para su negocio y más clientes')).toBe(true);
    expect(isMarketingSpam('Quiero una visita por video para pérdida de peso')).toBe(false);
  });

  it('sends leads through Apps Script and no longer through Make', () => {
    const action = read('src/app/actions/contact.ts');
    expect(action).toContain('GOOGLE_APPS_SCRIPT_URL');
    expect(action).toContain('APPS_SCRIPT_SECRET');
    expect(action).toContain('isMarketingSpam');
    expect(action).not.toContain('MAKE_WEBHOOK_URL');
    expect(action).not.toContain('make.com');
  });
});
