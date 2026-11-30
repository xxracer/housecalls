import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import { EnhancedFaq } from '@/components/enhanced-faq';

const faq = [
  { question: 'What is semaglutide?', answer: 'A once-weekly GLP-1 injectable.' },
];

describe('FAQ content is in the DOM', () => {
  it('renders both the question and the answer in server markup', () => {
    const html = renderToStaticMarkup(<EnhancedFaq faqData={faq} />);
    expect(html).toContain('What is semaglutide?');
    expect(html).toContain('A once-weekly GLP-1 injectable.');
  });

  it('does not inject schema on the client', () => {
    const source = readFileSync('src/components/enhanced-faq.tsx', 'utf8');
    expect(source).not.toContain('useEffect');
    expect(source).not.toContain('document.head');
  });
});
