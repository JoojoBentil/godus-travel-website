import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

const BASE_URL = 'https://www.godustravelandtouragency.com';

const geist = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Godus Travel And Tour | Your Journey Begins Here',
    template: '%s | Godus Travel And Tour',
  },
  description:
    'Godus Travel And Tour - a premier travel agency based in Kenyasi Bosore, Ashanti Region, Ghana. International tour packages, visa processing, real estate, car services, and local tours. Book via WhatsApp.',
  keywords: [
    'travel agency Ghana',
    'tour packages Ghana',
    'international tours Ghana',
    'visa processing Ghana',
    'local tours Ghana',
    'Godus Travel And Tour',
    'Kenyasi Bosore travel',
    'Ghana travel agent',
    'book tour Ghana',
    'Dubai visa Ghana',
    'UK visa Ghana',
    'Canada visa Ghana',
  ],
  authors: [{ name: 'Godus Travel And Tour' }],
  creator: 'Godus Travel And Tour',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
  },
  alternates: { canonical: BASE_URL },
  openGraph: {
    type: 'website',
    locale: 'en_GH',
    url: BASE_URL,
    siteName: 'Godus Travel And Tour',
    title: 'Godus Travel And Tour | Your Journey Begins Here',
    description:
      'Premier travel agency in Ghana. International tours, visa processing, real estate, car services. Book via WhatsApp.',
    images: [{ url: '/images/logo.jpeg', width: 400, height: 400, alt: 'Godus Travel And Tour Logo' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Godus Travel And Tour | Your Journey Begins Here',
    description: 'Premier travel agency in Ghana. Book your dream journey today.',
  },
  robots: { index: true, follow: true },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'TravelAgency',
  name: 'Godus Travel And Tour',
  url: BASE_URL,
  logo: `${BASE_URL}/images/logo.jpeg`,
  description: 'Premier travel agency based in Kenyasi Bosore, Ashanti Region, Ghana. International tours, visa processing, real estate, and car services.',
  telephone: '+233247301062',
  email: 'godustravelandtouragency848@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'AD 287_7460, Kenyasi Bosore, Off Antoa Road',
    addressRegion: 'Ashanti Region',
    addressCountry: 'GH',
  },
  contactPoint: [
    { '@type': 'ContactPoint', telephone: '+233247301062', contactType: 'customer service' },
    { '@type': 'ContactPoint', telephone: '+233593253001', contactType: 'customer service', contactOption: 'WhatsApp' },
  ],
  sameAs: [
    'https://www.facebook.com/profile.php?id=61597407920376',
    'https://www.instagram.com/godustravelandtouragency848/',
    'https://www.youtube.com/@GODUSTRAVELANDTOURAGENCY',
  ],
  priceRange: '$$',
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday'], opens: '08:00', closes: '18:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday'], opens: '09:00', closes: '16:00' },
  ],
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${geist.variable} h-full`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        <Navbar />
        <main className="flex-1 pt-16 md:pt-20">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
