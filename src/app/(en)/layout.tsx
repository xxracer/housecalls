import type { Metadata, Viewport } from 'next';
import { Toaster } from '@/components/ui/toaster';
import { Analytics } from '@/components/analytics';
import { MobileCallBar } from '@/components/layout/mobile-call-bar';
import { PredefinedChat } from '@/components/predefined-chat';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { BRAND } from '@/lib/brand-voice';
import { fontClasses } from '@/lib/fonts';
import { JsonLd } from '@/components/json-ld';
import { medicalBusiness, organization, physician } from '@/lib/schema';
import { providers } from '@/lib/data';
import '../globals.css';

export const viewport: Viewport = {
  themeColor: '#FAF7F2',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.domain),
  title: {
    default: `${BRAND.legalName} | Ozempic, Semaglutide & TRT in Houston, Katy, Sugar Land`,
    template: `%s | ${BRAND.legalName}`,
  },
  description: `${BRAND.legalName} is Houston-area concierge medical clinic for Ozempic / semaglutide weight loss, testosterone replacement therapy, IV vitamin therapy, and men's health. NP-led, physician-supervised. Telehealth across Texas. In-home visits in Greater Houston. Clinic in Katy. (${BRAND.phone.replace(/[^\d]/g, '')
    .replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3')}).`,
  authors: [{ name: BRAND.legalName, url: BRAND.domain }],
  creator: BRAND.legalName,
  publisher: BRAND.legalName,
  applicationName: BRAND.legalName,
  category: 'health',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: BRAND.domain,
    siteName: BRAND.legalName,
    title: `Ozempic & Testosterone Care in Houston | ${BRAND.legalName}`,
    description: `${BRAND.shortName} delivers Ozempic / semaglutide weight loss, testosterone replacement therapy, IV vitamin therapy, and concierge primary care. In-home, telehealth, and a clinic in Katy, TX. ${BRAND.phone}.`,
    images: [
      {
        url: `${BRAND.domain}/og-default.png`,
        width: 1200,
        height: 630,
        alt: `${BRAND.legalName} — Houston-area Ozempic & testosterone clinic`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Ozempic & Testosterone Care in Houston`,
    description: `Concierge medical care in Houston. Ozempic, testosterone, IV therapy, primary care. In-home, telehealth, and clinic in Katy. ${BRAND.phone}.`,
    images: [`${BRAND.domain}/og-default.png`],
    creator: '@mynoblehealth',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/favicon.ico',
  },
  ...(process.env.NEXT_PUBLIC_GSC_TOKEN
    ? { verification: { google: process.env.NEXT_PUBLIC_GSC_TOKEN } }
    : {}),
};

const globalSchema = [
  medicalBusiness(),
  organization(),
  ...providers.map((p) =>
    physician({
      id: p.name.toLowerCase().replace(/[^a-z]+/g, '-'),
      name: `${p.name}, ${p.credentials}`,
      jobTitle: p.role,
      specialties: p.specialties,
    }),
  ),
];

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`scroll-smooth ${fontClasses}`} suppressHydrationWarning>
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM-friendly summary of Noble Health House Calls" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="Full knowledge base for AI search engines" />
      </head>
      <body className="flex min-h-screen flex-col pb-16 font-body antialiased lg:pb-0">
        <JsonLd id="ld-global" data={globalSchema} />
        <Header lang="en" />
        <main className="flex-grow pt-20 lg:pt-[120px]">{children}</main>
        <Footer lang="en" />
        <MobileCallBar lang="en" />
        <PredefinedChat lang="en" />
        <Analytics />
        <Toaster />
      </body>
    </html>
  );
}
