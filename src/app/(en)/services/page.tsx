import Link from 'next/link';
import Image from 'next/image';
import { JsonLd } from '@/components/json-ld';
import { serviceNode } from '@/lib/schema';
import { services, serviceBySlug } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ServiceCatalog } from '@/components/service-catalog';
import { ArrowRight, Phone, ShieldCheck } from 'lucide-react';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { BRAND } from '@/lib/brand-voice';

export const metadata: Metadata = pageMetadata({
  title: 'Services in Houston & Katy',
  description: 'Medical weight loss, testosterone therapy, IV therapy, primary care, and telehealth. House calls, telehealth, and a Katy clinic. Most insurance accepted.',
  path: '/services',
  esPath: '/es/servicios',
});

const servicesSchema = services.map((s) =>
  serviceNode({
    name: s.title,
    description: s.summary,
    url: `${BRAND.domain}/services/${s.slug}`,
    areaServed: ['Houston', 'Katy', 'Sugar Land', 'The Woodlands', 'Pearland'],
  }),
);

export default function ServicesPage() {
  return (
    <div className="bg-background">
      <JsonLd id="services-schema" data={servicesSchema} />

        <section className="bg-primary/5 py-16 md:py-20">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl">
              Our services
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Medical weight loss, testosterone therapy, primary care, IV therapy, remote monitoring, and more. House calls for eligible patients, telehealth, and a clinic in Katy.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild size="lg" className="font-bold">
                <Link href="/contact">Book a visit <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="font-bold">
                <a href={`tel:${BRAND.phoneE164.replace('+', '')}`}>
                  <Phone className="mr-2 h-4 w-4" /> {BRAND.phone}
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container mx-auto px-4">
            <h2 className="mb-6 font-headline text-2xl font-bold">What we treat</h2>
            <ServiceCatalog lang="en" />
          </div>
        </section>

        <section className="py-12 bg-secondary">
          <div className="container mx-auto px-4 text-center max-w-2xl">
            <ShieldCheck className="mx-auto h-10 w-10 text-primary mb-3" />
            <p className="text-sm text-muted-foreground">
              All services are provided by Texas-licensed nurse practitioners under physician supervision. We do not prescribe controlled substances outside of testosterone (Schedule III, in compliance with DEA rules). For emergencies, call 911.
            </p>
          </div>
        </section>
    </div>
  );
}
