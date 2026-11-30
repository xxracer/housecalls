import Link from 'next/link';
import Image from 'next/image';
import { Twitter, Facebook, Instagram, Phone, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { services } from '@/lib/data';
import { SERVICE_GROUPS } from '@/lib/service-groups';
import { servicesEs } from '@/lib/i18n/es/services';
import { cities } from '@/lib/cities';
import { citiesEs } from '@/lib/i18n/es/cities';
import { BRAND } from '@/lib/brand-voice';

type Lang = 'en' | 'es';

export default function Footer({ lang = 'en' }: { lang?: Lang }) {
  const es = lang === 'es';
  const serviceHref = (slug: string) => (es ? `/es/servicios/${slug}` : `/services/${slug}`);
  const serviceList = es ? servicesEs : services;
  const groupItems = SERVICE_GROUPS.map((group) => {
    const first = serviceList.find((service) => service.slug === group.services[0]);
    return {
      id: group.id,
      label: es ? group.labelEs : group.label,
      href: serviceHref(first?.slug ?? group.services[0]),
    };
  });
  const cityItems = es ? citiesEs : cities;
  const base = es ? '/es' : '';
  const cityHref = (slug: string) => (es ? `/es/areas-de-servicio/${slug}` : `/service-areas/${slug}`);

  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link href={es ? '/es' : '/'} aria-label="Noble Health House Calls">
              <Image
                src="https://static.wixstatic.com/media/c5947c_2d862695958c47c789944f7026e540fe~mv2.png"
                alt="Noble Health House Calls"
                width={200}
                height={91}
                className="brightness-0 invert"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm opacity-80">
              {es
                ? 'Visitas a domicilio en Greater Houston, telesalud en todo Texas y una clínica en Katy. Atención supervisada por médicos para pérdida de peso, testosterona, terapia IV y cuidado primario.'
                : "Houston-area house calls, telehealth across Texas, and a clinic in Katy. Physician-supervised care for medical weight loss, testosterone therapy, IV therapy, and primary care."}
            </p>
            <div className="mt-6 space-y-2 text-sm">
              <a href={`tel:${BRAND.phoneE164.replace('+', '')}`} className="flex items-center gap-2 hover:opacity-80">
                <Phone className="h-4 w-4" /> {BRAND.phone}
              </a>
              <a href={`mailto:${BRAND.email}`} className="flex items-center gap-2 hover:opacity-80">
                <Mail className="h-4 w-4" /> {BRAND.email}
              </a>
              <div className="flex items-start gap-2 opacity-80">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0" />
                <span>
                  {BRAND.clinic.street}<br />
                  {BRAND.clinic.city}, {BRAND.clinic.region} {BRAND.clinic.postal}
                </span>
              </div>
            </div>
            <div className="mt-6 flex items-center gap-3">
              <a href="https://www.facebook.com/mynoblehealth" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:opacity-80">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://www.instagram.com/mynoblehealth" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:opacity-80">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="https://twitter.com/mynoblehealth" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="hover:opacity-80">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-headline text-sm font-semibold uppercase tracking-wider">
              {es ? 'Servicios' : 'Services'}
            </h3>
            <nav className="mt-4 flex flex-col space-y-2 text-sm">
              {groupItems.map((s) => (
                <Link key={s.id} href={s.href} className="opacity-80 hover:opacity-100">
                  {s.label}
                </Link>
              ))}
              <Link href={es ? '/es/servicios' : '/services'} className="mt-1 font-semibold opacity-80 hover:opacity-100">
                {es ? 'Ver todos los servicios →' : 'View all services →'}
              </Link>
            </nav>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-headline text-sm font-semibold uppercase tracking-wider">
              {es ? 'Clínica' : 'Clinic'}
            </h3>
            <nav className="mt-4 flex flex-col space-y-2 text-sm">
              <Link href={es ? '/es/sobre-nosotros' : '/about'} className="opacity-80 hover:opacity-100">
                {es ? 'Nosotros' : 'About'}
              </Link>
              <Link href={es ? '/es/medico-a-domicilio-houston' : '/house-call-doctor-houston'} className="opacity-80 hover:opacity-100">
                {es ? 'Visitas a domicilio' : 'House calls in Houston'}
              </Link>
              <Link href={es ? '/es/clinica' : '/clinic-visit'} className="opacity-80 hover:opacity-100">
                {es ? 'Visitar la clínica' : 'Visit the clinic'}
              </Link>
              <Link href={es ? '/es/areas-de-servicio' : '/service-areas'} className="opacity-80 hover:opacity-100">
                {es ? 'Áreas de servicio' : 'Service areas'}
              </Link>
              <Link href={es ? '/es/blog' : '/blog'} className="opacity-80 hover:opacity-100">
                Blog
              </Link>
              <Link href={es ? '/es/contacto' : '/contact'} className="opacity-80 hover:opacity-100">
                {es ? 'Contacto' : 'Contact'}
              </Link>
              <Link href={es ? '/es/referidos' : '/referrals'} className="opacity-80 hover:opacity-100">
                {es ? 'Referidos de proveedores' : 'Provider referrals'}
              </Link>
            </nav>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-headline text-sm font-semibold uppercase tracking-wider">
              {es ? 'Áreas principales' : 'Top service areas'}
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-sm">
              {cityItems.map((c) => (
                <Link key={c.slug} href={cityHref(c.slug)} className="opacity-80 hover:opacity-100">
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-background/20 pt-8 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <a href="https://www.bestofkaty.org/category/6230/best-health-clinic" target="_blank" rel="noopener noreferrer">
              <Image
                src="https://static.wixstatic.com/media/c5947c_1e384bebdd4b45869da07ac409e8548f~mv2.png"
                alt="Best of Katy — Best Health Clinic (winner)"
                width={150}
                height={50}
                className="brightness-0 invert"
              />
            </a>
          </div>
          <p className="flex max-w-md items-start gap-2 text-xs opacity-70">
            <ShieldCheck className="mt-0.5 h-4 w-4 flex-shrink-0" />
            {es
              ? 'Cumplimiento HIPAA. Enfermera certificada en Texas y supervisión médica. Aceptamos la mayoría de seguros. Para emergencias llame al 911.'
              : 'HIPAA-compliant. Texas-licensed NP and supervising physician. Most insurance accepted. For emergencies call 911.'}
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-background/20 pt-6 text-xs opacity-70 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {BRAND.legalName}</p>
        </div>
      </div>
    </footer>
  );
}
