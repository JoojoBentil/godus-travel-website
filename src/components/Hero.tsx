'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Plane, Globe, ShieldCheck, Headphones, Gift } from 'lucide-react';
import { getWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from '@/lib/whatsapp';

interface HeroProps {
  title?: string;
  image?: string;
  showScroll?: boolean;
  compact?: boolean;
}

const trustBadges = [
  { icon: Globe,       label: 'Worldwide',  sub: 'Destinations'    },
  { icon: ShieldCheck, label: 'Safe &',     sub: 'Reliable Travel' },
  { icon: Headphones,  label: '24/7',       sub: 'Customer Support'},
];

export default function Hero({
  title = 'Discover The World With Godus Travel And Tour',
  image = '/images/gallery/best back.png',
  showScroll = true,
  compact = false,
}: HeroProps) {

  /* ── Compact variant — page section banners ── */
  if (compact) {
    return (
      <section className="relative h-52 sm:h-64 md:h-80 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image src={image} alt="Godus Travel And Tour" fill
            className="object-cover object-center" priority sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628]/85 to-[#0a1628]/50" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white drop-shadow-lg leading-tight">
            {title}
          </h1>
        </div>
      </section>
    );
  }

  /* ── Full hero ── */
  return (
    <section className="relative min-h-[100svh] flex flex-col overflow-hidden bg-[#050d1f]">

      {/* ── Background image ── */}
      <div className="absolute inset-0">
        <Image
          src={image}
          alt="Godus Travel And Tour"
          fill
          className="object-cover object-center sm:object-center"
          priority
          sizes="100vw"
        />
        {/* On mobile: heavier overall overlay so text is readable over the globe */}
        <div className="absolute inset-0 bg-[#050d1f]/70 sm:bg-transparent" />
        {/* On sm+: left-heavy gradient so globe on right stays visible */}
        <div className="absolute inset-0 hidden sm:block bg-gradient-to-r from-[#050d1f]/92 via-[#050d1f]/65 to-[#050d1f]/10" />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#050d1f] to-transparent" />
      </div>

      {/* ── Top bar: Logo + tagline ── */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-20 sm:pt-24 flex items-center justify-between">

        {/* Logo — left */}
        <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
          <div className="relative w-14 h-14 sm:w-16 sm:h-16 flex-shrink-0">
            <Image
              src="/images/gallery/hero logo.jpeg"
              alt="Godus Travel And Tour Logo"
              fill
              className="object-contain drop-shadow-xl"
              priority
            />
          </div>
        </Link>

        {/* Tagline pill — right */}
        <div className="inline-flex items-center gap-1.5 bg-[#F5D51B]/20 border border-[#F5D51B]/40 backdrop-blur-sm rounded-full px-3 sm:px-4 py-1.5 shadow-lg">
          <Plane size={12} className="text-[#F5D51B] flex-shrink-0" />
          <span className="text-[#F5D51B] font-semibold text-xs sm:text-sm tracking-wide whitespace-nowrap">
            Your Journey Begins Here
          </span>
        </div>
      </div>

      {/* ── Main content ── */}
      <div className="relative z-10 flex-1 flex items-center w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-16">
        <div className="w-full sm:max-w-lg lg:max-w-xl">

          {/* Headline */}
          <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-[1.1] mb-4 sm:mb-5 drop-shadow-2xl">
            Tell us where<br />
            do you want{' '}
            <span className="text-[#F5D51B]">to go</span>
          </h1>

          {/* Sub-headline */}
          <p className="text-white/80 text-sm sm:text-base md:text-lg mb-7 sm:mb-8 leading-relaxed max-w-sm sm:max-w-none">
            and we will make your dream journey a reality — flights, visas, hotels, and more, all handled for you.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col xs:flex-row sm:flex-row gap-3 mb-10 sm:mb-14">
            <Link
              href="/plan-your-trip"
              className="inline-flex items-center justify-center gap-2 bg-[#F5D51B] hover:bg-yellow-400 active:scale-95 text-gray-900 font-bold px-6 sm:px-7 py-3.5 sm:py-4 rounded-full text-sm sm:text-base transition-all shadow-2xl shadow-[#F5D51B]/30"
            >
              <Plane size={16} />
              Place your plan to say YES!
            </Link>
            <a
              href={getWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white/40 hover:border-white active:scale-95 text-white font-semibold px-6 sm:px-7 py-3.5 sm:py-4 rounded-full text-sm sm:text-base transition-all"
            >
              <Gift size={16} />
              Book on WhatsApp
            </a>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-3 sm:gap-6">
            {trustBadges.map((badge, i) => (
              <div key={badge.label} className="flex items-center gap-2">
                {i > 0 && <div className="hidden sm:block w-px h-7 bg-white/15" />}
                <div className="bg-[#F5D51B]/15 rounded-full p-1.5 sm:p-2 flex-shrink-0">
                  <badge.icon size={14} className="text-[#F5D51B]" />
                </div>
                <div>
                  <p className="text-white font-semibold text-xs leading-tight">{badge.label}</p>
                  <p className="text-white/50 text-xs leading-tight">{badge.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      {showScroll && (
        <div className="relative z-10 pb-6 flex justify-center">
          <div className="flex flex-col items-center gap-1 animate-bounce">
            <div className="w-5 h-8 rounded-full border-2 border-white/30 flex items-start justify-center pt-1">
              <div className="w-1 h-2 rounded-full bg-white/50 animate-pulse" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
