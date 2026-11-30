import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import { MapPin, Phone } from 'lucide-react';
import { cities } from '@/lib/cities';
import { Button } from '@/components/ui/button';
import { BRAND } from '@/lib/brand-voice';

export const metadata: Metadata = pageMetadata({
  title: 'House Call Service Areas',
  description: 'House call service areas across Greater Houston: Houston, Katy, Sugar Land, The Woodlands, Pearland, Cypress, Spring, and more. Most insurance accepted.',
  path: '/service-areas',
  esPath: '/es/areas-de-servicio',
});

export default function ServiceAreasHubPage() {
  return (
    <div className="bg-background">
        <section className="py-16 md:py-20 bg-primary/5">
          <div className="container mx-auto px-4 text-center max-w-4xl">
            <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl">
              Where we see patients
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Pick your city for the local details — what's included, FAQ, and how to book. We bring the care to your door, your phone, or our Katy clinic.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {cities.map((c) => (
                <Link
                  key={c.slug}
                  href={`/service-areas/${c.slug}`}
                  className="group rounded-none border bg-card p-5 transition-all hover:shadow-lg hover:-translate-y-0.5"
                >
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-1 h-5 w-5 text-primary flex-shrink-0" />
                    <div>
                      <h2 className="font-headline text-xl font-bold group-hover:text-primary transition-colors">{c.name}, TX</h2>
                      <p className="mt-1 text-sm text-muted-foreground">{c.shortHook}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-secondary py-16">
          <div className="container mx-auto px-4 max-w-3xl text-center">
            <h2 className="font-headline text-2xl font-bold mb-3">Not in our list?</h2>
            <p className="text-muted-foreground">
              We see patients anywhere in Texas via telehealth. In-home visits cover all of Greater Houston. If your city isn't listed, call us — we'll figure it out.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild size="lg" className="font-bold">
                <Link href="/contact">Book a visit</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="font-bold">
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
