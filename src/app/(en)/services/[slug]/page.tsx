import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { services, serviceBySlug, serviceSeoDescription, serviceAnswer } from '@/lib/data';
import { ComparisonTable } from '@/components/comparison-table';
import { longDescriptionToHtml } from '@/lib/markdown';
import { pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/json-ld';
import { serviceNode, faqPage, breadcrumbs } from '@/lib/schema';
import { Button } from '@/components/ui/button';
import { Check, ArrowRight, Phone, ShieldCheck } from 'lucide-react';
import type { Metadata } from 'next';
import { BRAND } from '@/lib/brand-voice';
import { EnhancedFaq } from '@/components/enhanced-faq';

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamic = 'force-static';
export const revalidate = false;
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceBySlug[slug];
  if (!service) return { title: 'Service Not Found' };
  const label = service.shortTitle ?? service.title;
  return pageMetadata({
    title: `${label} in Houston`,
    description: serviceSeoDescription[service.slug],
    path: `/services/${service.slug}`,
    esPath: `/es/servicios/${service.slug}`,
    image: service.image,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = serviceBySlug[slug];
  if (!service) notFound();

  const pageUrl = `${BRAND.domain}/services/${service.slug}`;
  const schema: unknown[] = [
    serviceNode({
      name: service.title,
      description: service.summary,
      url: pageUrl,
      areaServed: ['Houston', 'Katy', 'Sugar Land', 'The Woodlands', 'Pearland'],
    }),
    faqPage(service.faq),
    breadcrumbs([
      { name: 'Home', url: BRAND.domain },
      { name: 'Services', url: `${BRAND.domain}/services` },
      { name: service.title, url: pageUrl },
    ]),
  ];

  if (service.slug === 'remote-patient-monitoring') {
    schema.push({
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: 'How Noble Connect remote monitoring works',
      step: [
        { '@type': 'HowToStep', position: 1, name: 'Setup during a home visit', text: 'A clinician brings the connected devices, pairs them, and shows you how to use them.' },
        { '@type': 'HowToStep', position: 2, name: 'Daily readings at home', text: 'You take a short reading as part of your routine and the data is transmitted securely.' },
        { '@type': 'HowToStep', position: 3, name: 'Review and escalation', text: 'Your care team reviews trends and calls you or schedules another visit when something looks off.' },
      ],
    });
  }

  const related = service.relatedSlugs
    .map((slug) => serviceBySlug[slug])
    .filter(Boolean);

  return (
    <div className="bg-background">
      <JsonLd id={`svc-schema-${service.slug}`} data={schema} />

        {/* Hero */}
        <section className="bg-secondary/60">
          <div className="container mx-auto px-4 py-16 md:py-20">
            <div className="grid items-center gap-10 md:grid-cols-2">
              <div>
                <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.24em] text-primary">Program</p>
                <h1 className="font-headline text-[clamp(2.4rem,5.4vw,4.6rem)] font-semibold leading-[0.95] tracking-[-0.03em]">
                  {service.title}
                </h1>
                <p className="mt-4 text-lg text-muted-foreground">{service.pitch}</p>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <Button asChild size="lg" className="font-bold">
                    <Link href="/contact">Book a visit <ArrowRight className="ml-2 h-4 w-4" /></Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="font-bold">
                    <a href={`tel:${BRAND.phoneE164.replace('+', '')}`}>
                      <Phone className="mr-2 h-4 w-4" /> {BRAND.phone}
                    </a>
                  </Button>
                </div>
                <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  Texas-licensed NP &middot; Physician supervised &middot; HIPAA-compliant
                </p>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden border border-border">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Answer-first summary */}
        <section className="border-y bg-background py-10">
          <div className="container mx-auto max-w-3xl px-4">
            <p className="text-xl leading-relaxed text-foreground">{serviceAnswer[service.slug]}</p>
            <p className="mt-4 text-xs text-muted-foreground">
              Reviewed by the Noble Health clinical team &middot; Last reviewed November 2026
            </p>
          </div>
        </section>

        {service.slug === 'ozempic' && (
          <section className="py-12">
            <div className="container mx-auto max-w-4xl px-4">
              <ComparisonTable
                title="Semaglutide vs tirzepatide"
                columns={['Semaglutide', 'Tirzepatide']}
                rows={[
                  { label: 'Brand names', cells: ['Ozempic, Wegovy', 'Mounjaro, Zepbound'] },
                  { label: 'Frequency', cells: ['Once weekly', 'Once weekly'] },
                  { label: 'Common side effects', cells: ['Nausea, vomiting, constipation', 'Nausea, diarrhea, constipation'] },
                  { label: 'Often chosen for', cells: ['The most established option', 'Slightly stronger weight-loss effect in trials'] },
                ]}
                caption="Both are GLP-1-based prescription medications. A clinician chooses based on your history, labs, insurance, and tolerance. Individual results vary."
              />
            </div>
          </section>
        )}

        {/* Long-form content */}
        <section className="py-16">
          <div className="container mx-auto max-w-3xl px-4">
            <div className="prose prose-lg max-w-none font-serif prose-headings:font-headline prose-headings:text-foreground prose-headings:tracking-tight prose-p:text-foreground/80 prose-p:leading-8 prose-p:my-5 prose-h2:mt-12 prose-h2:mb-4 prose-h2:text-3xl prose-h3:mt-8 prose-h3:text-xl prose-strong:text-foreground prose-li:text-foreground/80 prose-li:leading-7">
              <div dangerouslySetInnerHTML={{ __html: longDescriptionToHtml(service.longDescription) }} />
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="bg-secondary py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <p className="mb-2 text-center font-mono text-[10px] uppercase tracking-[0.24em] text-primary">02 — Included</p>
            <h2 className="mb-8 text-center font-headline text-4xl font-semibold tracking-[-0.02em]">What's included</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {service.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 bg-card rounded-none p-4 border">
                  <Check className="mt-0.5 h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-base">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Who is this for */}
        <section className="py-16">
          <div className="container mx-auto max-w-3xl px-4">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.24em] text-primary">03 — Eligibility</p>
            <h2 className="mb-6 font-headline text-4xl font-semibold tracking-[-0.02em]">Is this right for you?</h2>
            <ul className="space-y-3">
              {service.whoIsThisFor.map((w) => (
                <li key={w} className="flex items-start gap-3">
                  <Check className="mt-0.5 h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-base">{w}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-primary/5">
          <div className="container mx-auto max-w-3xl px-4">
            <p className="mb-2 text-center font-mono text-[10px] uppercase tracking-[0.24em] text-primary">04 — Questions</p>
            <h2 className="mb-8 text-center font-headline text-4xl font-semibold tracking-[-0.02em]">Frequently asked questions</h2>
            <EnhancedFaq faqData={service.faq} />
          </div>
        </section>

        {/* Related services */}
        {related.length > 0 && (
          <section className="py-16">
            <div className="container mx-auto px-4 max-w-5xl">
              <h2 className="font-headline text-2xl font-bold mb-6">Related services</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/services/${r.slug}`}
                    className="group rounded-none border bg-card p-5 hover:shadow-lg transition-all"
                  >
                    <h3 className="font-headline text-lg font-bold group-hover:text-primary">{r.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{r.pitch}</p>
                    <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                      Read more <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Final CTA */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h2 className="font-headline text-3xl sm:text-4xl font-bold">
              Ready to start?
            </h2>
            <p className="mt-3 text-lg opacity-90">
              Same-day or next-day appointments. Most insurance accepted.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild size="lg" variant="secondary" className="font-bold">
                <Link href="/contact">Book a visit <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="font-bold bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <a href={`tel:${BRAND.phoneE164.replace('+', '')}`}>
                  <Phone className="mr-2 h-4 w-4" /> {BRAND.phone}
                </a>
              </Button>
            </div>
          </div>
        </section>
    </div>
  );
}
