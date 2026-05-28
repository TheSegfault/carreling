import type { Metadata } from 'next';
import { Instrument_Serif, Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const geist = Geist({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://maxime-maret-carrelage.ch';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Maxime Maret Carrelage Sàrl — Carreleur en Valais',
    template: '%s | Maxime Maret Carrelage',
  },
  description:
    'Pose de carrelage, mosaïque, salles de bain, cuisines et terrasses dans tout le Valais (Sion, Sierre, Martigny, Crans-Montana, Verbier). Travail soigné, devis gratuit en 48 h.',
  openGraph: {
    type: 'website',
    locale: 'fr_CH',
    siteName: 'Maxime Maret Carrelage Sàrl',
    title: 'Maxime Maret Carrelage Sàrl — Carreleur en Valais',
    description:
      'Pose de carrelage, mosaïque, salles de bain, cuisines et terrasses dans tout le Valais (Sion, Sierre, Martigny, Crans-Montana, Verbier). Travail soigné, devis gratuit en 48 h.',
    images: [{ url: '/images/hero-portrait.svg', width: 1200, height: 630, alt: 'Atelier Maxime Maret Carrelage — Valais' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Maxime Maret Carrelage Sàrl — Carreleur en Valais',
    description:
      'Pose de carrelage, mosaïque, salles de bain, cuisines et terrasses dans tout le Valais (Sion, Sierre, Martigny, Crans-Montana, Verbier). Travail soigné, devis gratuit en 48 h.',
    images: ['/images/hero-portrait.svg'],
  },
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  keywords: ['carreleur Valais', 'pose carrelage Sion', 'rénovation salle de bain', 'carreleur Sierre', 'mosaïque Valais', 'carreleur Martigny'],
};

const LD = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Maxime Maret Carrelage Sàrl',
  image: '/images/hero-portrait.svg',
  telephone: '+41787387983',
  email: 'maretrenovation@gmail.com',
  url: 'https://maxime-maret-carrelage.ch',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Route de Corbaraye 1',
    addressLocality: 'La Place (Ayent)',
    postalCode: '1966',
    addressRegion: 'Valais',
    addressCountry: 'CH',
  },
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Valais' },
    'Sion', 'Sierre', 'Martigny', 'Crans-Montana', 'Verbier',
  ],
  priceRange: '$$',
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '18:00',
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${instrumentSerif.variable} ${geist.variable} ${geistMono.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(LD) }}
        />
        {children}
      </body>
    </html>
  );
}
