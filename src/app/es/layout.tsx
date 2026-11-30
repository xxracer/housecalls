import type { Metadata, Viewport } from 'next';
import { Toaster } from '@/components/ui/toaster';
import { Analytics } from '@/components/analytics';
import { MobileCallBar } from '@/components/layout/mobile-call-bar';
import { PredefinedChat } from '@/components/predefined-chat';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { JsonLd } from '@/components/json-ld';
import { medicalBusiness, organization } from '@/lib/schema';
import { BRAND } from '@/lib/brand-voice';
import { fontClasses } from '@/lib/fonts';
import '../globals.css';

export const viewport: Viewport = {
  themeColor: '#FAF7F2',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.domain),
  title: {
    default: `Noble Health House Calls | Visitas a domicilio y telesalud en Houston`,
    template: `%s | Noble Health`,
  },
  description:
    'Visitas a domicilio en Greater Houston, telesalud en todo Texas y una clínica en Katy. Pérdida de peso, testosterona, terapia IV y cuidado primario. Aceptamos la mayoría de seguros.',
  robots: { index: true, follow: true },
  ...(process.env.NEXT_PUBLIC_GSC_TOKEN
    ? { verification: { google: process.env.NEXT_PUBLIC_GSC_TOKEN } }
    : {}),
};

export default function EsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`scroll-smooth ${fontClasses}`} suppressHydrationWarning>
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" title="Resumen del sitio para sistemas de IA" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="Base de conocimiento completa" />
      </head>
      <body className="flex min-h-screen flex-col pb-16 font-body antialiased lg:pb-0">
        <JsonLd id="ld-global-es" data={[medicalBusiness(), organization()]} />
        <Header lang="es" />
        <main className="flex-grow pt-20 lg:pt-[120px]">{children}</main>
        <Footer lang="es" />
        <MobileCallBar lang="es" />
        <PredefinedChat lang="es" />
        <Analytics />
        <Toaster />
      </body>
    </html>
  );
}
