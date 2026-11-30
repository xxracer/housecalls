import Link from 'next/link';
import { Calendar, Phone } from 'lucide-react';
import { BRAND } from '@/lib/brand-voice';

export function MobileCallBar({ lang = 'en' }: { lang?: 'en' | 'es' }) {
  const es = lang === 'es';
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t bg-background/95 p-3 backdrop-blur-sm lg:hidden">
      <div className="flex gap-2">
        <a
          href={`tel:${BRAND.phoneE164.replace('+', '')}`}
          className="flex flex-1 items-center justify-center gap-2 rounded-none bg-secondary py-3 text-sm font-bold"
        >
          <Phone className="h-4 w-4" /> {es ? 'Llamar' : 'Call'}
        </a>
        <Link
          href={es ? '/es/contacto' : '/contact'}
          className="flex flex-1 items-center justify-center gap-2 rounded-none bg-primary py-3 text-sm font-bold text-primary-foreground"
        >
          <Calendar className="h-4 w-4" /> {es ? 'Reservar' : 'Book'}
        </Link>
      </div>
    </div>
  );
}
