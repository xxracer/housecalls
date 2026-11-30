type FaqItem = {
  question: string;
  answer: string;
};

type EnhancedFaqProps = {
  faqData: FaqItem[];
};

export function EnhancedFaq({ faqData }: EnhancedFaqProps) {
  return (
    <div className="w-full divide-y rounded-none border bg-card">
      {faqData.map((faq) => (
        <details key={faq.question} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-left text-lg font-semibold [&::-webkit-details-marker]:hidden">
            <span>{faq.question}</span>
            <span
              aria-hidden="true"
              className="text-primary transition-transform duration-200 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <div className="px-5 pb-5 text-base text-muted-foreground">{faq.answer}</div>
        </details>
      ))}
    </div>
  );
}
