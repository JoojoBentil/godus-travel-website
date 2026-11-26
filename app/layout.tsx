import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

const geist = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    default: 'Godus Travel And Tour | Your Journey Begins Here',
    template: '%s | Godus Travel And Tour',
  },
  description:
    'Godus Travel And Tour — a premier travel agency based in Kenyasi Bosore, Ghana. We offer international tour packages and local tours within Ghana. Book via WhatsApp today.',
  keywords: [
    'travel agency Ghana',
    'tour packages Ghana',
    'international tours Ghana',
    'local tours Ghana',
    'Godus Travel And Tour',
    'Kenyasi Bosore travel',
    'Ghana travel agent',
    'book tour Ghana',
  ],
  authors: [{ name: 'Godus Travel And Tour' }],
  creator: 'Godus Travel And Tour',
  openGraph: {
    type: 'website',
    locale: 'en_GH',
    siteName: 'Godus Travel And Tour',
    title: 'Godus Travel And Tour | Your Journey Begins Here',
    description:
      'Premier travel agency in Ghana offering international and local tour packages. Contact us on WhatsApp to plan your dream journey.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Godus Travel And Tour | Your Journey Begins Here',
    description: 'Premier travel agency in Ghana. Book your dream journey today.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${geist.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <Navbar />
        <main className="flex-1 pt-16 md:pt-20">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
