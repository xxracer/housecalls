'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { BRAND } from '@/lib/brand-voice';
import { getChatGroups } from '@/lib/chat-groups';

export function HeroServiceCarousel({ lang = 'en' }: { lang?: 'en' | 'es' }) {
  const slides = getChatGroups(lang);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const es = lang === 'es';
  const slide = slides[index];

  useEffect(() => {
    if (paused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 7000);
    return () => window.clearInterval(id);
  }, [paused, slides.length]);

  useEffect(() => {
    const next = slides[(index + 1) % slides.length];
    const image = new window.Image();
    image.src = next.image;
  }, [index, slides]);

  return (
    <div className="container relative mx-auto grid grid-cols-1 gap-10 px-4 py-12 lg:grid-cols-12 lg:gap-14 lg:py-20">
      <div
        className="lg:col-span-6"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          {es ? 'Houston · Greater Houston · Telesalud en Texas' : 'Houston · Greater Houston · Telehealth across Texas'}
        </p>

        <h1 className="mt-5 font-headline text-[clamp(2.7rem,6.2vw,5.4rem)] font-semibold leading-[0.94] tracking-[-0.035em]">
          {es ? (
            <>
              Cuidado que <em className="font-normal italic text-primary">llega a ti.</em>
            </>
          ) : (
            <>
              Care that <em className="font-normal italic text-primary">comes to you.</em>
            </>
          )}
        </h1>

        <div className="mt-10 border-t border-border" aria-live="polite">
          {slides.map((item, slideIndex) => {
            const active = slideIndex === index;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setIndex(slideIndex)}
                aria-pressed={active}
                className="group w-full border-b border-border py-4 text-left"
              >
                <div className="flex items-baseline gap-4">
                  <span className={cn('font-mono text-[10px]', active ? 'text-primary' : 'text-muted-foreground')}>
                    {String(slideIndex + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={cn(
                      'font-headline text-2xl font-semibold tracking-tight transition-colors md:text-3xl',
                      active ? 'text-primary' : 'text-foreground group-hover:text-primary',
                    )}
                  >
                    {item.shortLabel}
                  </span>
                  <ArrowRight
                    className={cn(
                      'ml-auto h-4 w-4 transition-all',
                      active ? 'translate-x-0 text-primary opacity-100' : '-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100',
                    )}
                  />
                </div>
                {active && (
                  <p className="mt-2 max-w-2xl pl-8 text-sm leading-7 text-muted-foreground md:text-base">{item.body}</p>
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row">
          <Button asChild size="lg" className="w-full rounded-none font-mono text-[11px] uppercase tracking-[0.18em] sm:w-auto">
            <Link href={es ? '/es/contacto' : '/contact'}>
              {es ? 'Reservar una visita' : 'Book a visit'} <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <a
            href={`tel:${BRAND.phoneE164.replace('+', '')}`}
            className="flex w-full items-center justify-center gap-2 border border-foreground px-5 py-3 font-mono text-[11px] uppercase tracking-[0.18em] sm:w-auto"
          >
            <Phone className="h-4 w-4" /> {BRAND.phone}
          </a>
        </div>
      </div>

      <div className="lg:col-span-6">
        <div className="relative aspect-[4/3] w-full overflow-hidden border border-border bg-secondary">
          <div key={slide.id} className="absolute inset-0 animate-fade-in-up">
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={index === 0}
              quality={78}
              title={slide.alt}
              className={slide.id === 'remote-monitoring' ? 'object-contain p-6' : 'object-cover'}
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between bg-foreground/80 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-background backdrop-blur-sm">
            <span>{String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}</span>
            <span>{slide.shortLabel}</span>
          </div>
        </div>
        <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          {es ? 'Noble Health · Houston, TX' : 'Noble Health · Houston, TX'}
        </p>
      </div>
    </div>
  );
}
