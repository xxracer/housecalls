'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, X, Phone, ChevronDown, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { services } from '@/lib/data';
import { servicesEs } from '@/lib/i18n/es/services';
import { SERVICE_GROUPS } from '@/lib/service-groups';
import { BRAND } from '@/lib/brand-voice';

type Lang = 'en' | 'es';

const NAV: Record<Lang, { href: string; label: string }[]> = {
  en: [
    { href: '/services', label: 'Services' },
    { href: '/service-areas', label: 'Service Areas' },
    { href: '/clinic-visit', label: 'Clinic' },
    { href: '/about', label: 'About' },
    { href: '/blog', label: 'Journal' },
    { href: '/contact', label: 'Contact' },
  ],
  es: [
    { href: '/es/servicios', label: 'Servicios' },
    { href: '/es/areas-de-servicio', label: 'Áreas' },
    { href: '/es/clinica', label: 'Clínica' },
    { href: '/es/sobre-nosotros', label: 'Nosotros' },
    { href: '/es/blog', label: 'Blog' },
    { href: '/es/contacto', label: 'Contacto' },
  ],
};

export default function Header({ lang = 'en' }: { lang?: Lang }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  const es = lang === 'es';
  const navLinks = NAV[lang];
  const serviceList = es ? servicesEs : services;
  const serviceHref = (slug: string) => (es ? `/es/servicios/${slug}` : `/services/${slug}`);
  const groupItems = SERVICE_GROUPS.map((group) => {
    const first = serviceList.find((service) => service.slug === group.services[0]);
    return {
      id: group.id,
      label: es ? group.labelEs : group.label,
      pitch: es ? group.pitchEs : group.pitch,
      href: serviceHref(first?.slug ?? group.services[0]),
    };
  });
  const homeHref = es ? '/es' : '/';
  const contactHref = es ? '/es/contacto' : '/contact';
  const servicesHref = es ? '/es/servicios' : '/services';

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 10);
        ticking = false;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setServicesOpen(false);
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        'fixed left-0 right-0 top-0 z-50 transition-all duration-300',
        isScrolled ? 'bg-background/95 shadow-[0_1px_0_hsl(var(--border))] backdrop-blur-sm' : 'bg-background/90 backdrop-blur-sm',
      )}
    >
      {/* Utility bar */}
      <div className="hidden bg-foreground text-background lg:block">
        <div className="container mx-auto flex h-8 items-center justify-between px-6 text-[10px] uppercase tracking-[0.22em]">
          <span className="flex items-center gap-2">
            <MapPin className="h-3 w-3" /> House calls · Telehealth · Katy clinic
          </span>
          <div className="flex items-center gap-5">
            <span className="opacity-70">Mon–Thu 9–5 · Fri 9–12</span>
            <a href={`tel:${BRAND.phoneE164.replace('+', '')}`} className="hover:text-primary-foreground">
              {BRAND.phone}
            </a>
            <Link href={es ? '/' : '/es'} hrefLang={es ? 'en' : 'es'} className="border border-background/30 px-2 py-0.5">
              {es ? 'EN' : 'ES'}
            </Link>
          </div>
        </div>
      </div>

      {/* Main masthead */}
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href={homeHref} className="flex items-center" aria-label="Noble Health House Calls">
          <Image
            src="https://static.wixstatic.com/media/c5947c_2d862695958c47c789944f7026e540fe~mv2.png"
            alt="Noble Health House Calls"
            width={132}
            height={60}
            priority
          />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <Link
              href={servicesHref}
              className={cn(
                'flex items-center gap-1 font-mono text-[11px] font-medium uppercase tracking-[0.18em] transition-colors hover:text-primary',
                pathname.startsWith(servicesHref) ? 'text-primary' : 'text-foreground/75',
              )}
            >
              {es ? 'Servicios' : 'Services'} <ChevronDown className="h-3 w-3" />
            </Link>
            {servicesOpen && (
              <div className="absolute left-0 top-full z-50 w-[560px] pt-3">
                <div className="border border-border bg-card p-5 shadow-[0_20px_60px_-30px_rgba(16,28,26,0.4)]">
                  <div className="grid grid-cols-1 gap-2">
                    {groupItems.map((item, index) => (
                      <Link
                        key={item.id}
                        href={item.href}
                        className="group flex items-baseline gap-3 border-b border-border/60 pb-2 last:border-0"
                      >
                        <span className="font-mono text-[10px] text-muted-foreground">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span>
                          <span className="block font-headline text-lg font-semibold group-hover:text-primary">{item.label}</span>
                          <span className="mt-0.5 block text-xs text-muted-foreground">{item.pitch}</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {navLinks.slice(1).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'font-mono text-[11px] font-medium uppercase tracking-[0.18em] transition-colors hover:text-primary',
                pathname === link.href ? 'text-primary' : 'text-foreground/75',
              )}
            >
              {link.label}
            </Link>
          ))}

          <Button asChild size="sm" className="ml-2 rounded-none px-4 font-mono text-[10px] uppercase tracking-[0.18em]">
            <Link href={contactHref}>{es ? 'Reservar' : 'Book a visit'}</Link>
          </Button>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={`tel:${BRAND.phoneE164.replace('+', '')}`}
            aria-label={es ? 'Llamar a Noble Health' : 'Call Noble Health House Calls'}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground"
          >
            <Phone className="h-4 w-4" />
          </a>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label={es ? 'Abrir menú' : 'Open menu'}>
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[88vw] overflow-y-auto sm:w-[420px]">
              <SheetHeader className="border-b pb-4">
                <SheetTitle className="sr-only">{es ? 'Menú principal' : 'Main Menu'}</SheetTitle>
                <div className="flex items-center justify-between">
                  <Link href={homeHref} onClick={() => setIsOpen(false)}>
                    <Image
                      src="https://static.wixstatic.com/media/c5947c_2d862695958c47c789944f7026e540fe~mv2.png"
                      alt="Noble Health House Calls"
                      width={128}
                      height={58}
                    />
                  </Link>
                  <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} aria-label={es ? 'Cerrar menú' : 'Close menu'}>
                    <X className="h-6 w-6" />
                  </Button>
                </div>
              </SheetHeader>
              <nav className="mt-6 flex flex-col">
                {navLinks.map((link, index) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-baseline gap-3 border-b border-border py-3"
                  >
                    <span className="font-mono text-[10px] text-muted-foreground">{String(index + 1).padStart(2, '0')}</span>
                    <span className="font-headline text-2xl font-semibold">{link.label}</span>
                  </Link>
                ))}
              </nav>
              <div className="mt-6">
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  {es ? 'Lo que tratamos' : 'What we treat'}
                </p>
                <div className="flex flex-col">
                  {groupItems.map((item) => (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="border-b border-border/60 py-2 text-sm text-foreground/80"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="mt-6 flex flex-col gap-3">
                <Button asChild className="w-full rounded-none font-mono text-[11px] uppercase tracking-[0.18em]" size="lg">
                  <Link href={contactHref} onClick={() => setIsOpen(false)}>
                    {es ? 'Reservar una visita' : 'Book a visit'}
                  </Link>
                </Button>
                <a
                  href={`tel:${BRAND.phoneE164.replace('+', '')}`}
                  className="flex items-center justify-center gap-2 bg-secondary py-3 text-sm font-semibold"
                >
                  <Phone className="h-4 w-4" /> {BRAND.phone}
                </a>
                <Link href={es ? '/' : '/es'} hrefLang={es ? 'en' : 'es'} className="text-center font-mono text-[10px] uppercase tracking-[0.18em] underline">
                  {es ? 'Ver en inglés' : 'Ver en español'}
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
