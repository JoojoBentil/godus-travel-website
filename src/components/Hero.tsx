'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Plane, Globe, ShieldCheck, Headphones, Gift } from 'lucide-react';
import { getWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from '@/lib/whatsapp';

interface HeroProps {
  title?: string;
  subtitle?: string;
  description?: string;
  image?: string;
  showScroll?: boolean;
  compact?: boolean;
}

const trustBadges = [
  { icon: Globe,       label: 'Worldwide',    sub: 'Destinations'       },
  { icon: ShieldCheck, label: 'Safe &',       sub: 'Reliable Travel'    },
  { icon: Headphones,  label: '24/7',         sub: 'Customer Support'   },
];

export default function Hero({
  title = 'Discover The World With Godus Travel And Tour',
  image = '/images/gallery/new hero background.png',   // ← your hero image
  showScroll = true,
  compact = false,
}: HeroProps) {

  /* ── Compact variant (page banners) ── */
  if (compact) {
    return (
      <section className="relative h-52 sm:h-64 md:h-80 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={image}
            alt="Godus Travel And Tour"
            fill className="object-cover object-top" priority sizes="100vw"
          />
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
    <section className="relative min-h-[100svh] flex items-center overflow-hidden bg-[#050d1f]">

      {/* Background — solid deep navy, replaced by hero image once uploaded */}
      <div className="absolute inset-0">
        {/* Hero background image — place yours at /public/images/hero-bg.png */}
        <Image
          src={image}
          alt="Godus Travel And Tour hero background"
          fill
          className="object-cover object-center opacity-90"
          priority
          sizes="100vw"
        />
        {/* Deep navy overlay — heavier on left so text is readable */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050d1f]/95 via-[#050d1f]/70 to-[#050d1f]/20" />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050d1f] to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-48 sm:pt-56 pb-24 sm:pb-32">

        {/* "Your Journey Begins Here" — top right, sits below the navbar */}
        <div className="absolute top-24 right-5 sm:right-8 lg:right-12">
          <div className="inline-flex items-center gap-2 bg-[#F5D51B]/20 border border-[#F5D51B]/40 backdrop-blur-sm rounded-full px-4 py-1.5 shadow-lg">
            <Plane size={14} className="text-[#F5D51B]" />
            <span className="text-[#F5D51B] font-semibold text-xs sm:text-sm tracking-wide whitespace-nowrap">
              Your Journey Begins Here
            </span>
          </div>
        </div>

        <div className="max-w-xl lg:max-w-2xl">

          {/* Main headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-[1.1] mb-5 drop-shadow-2xl">
            Tell us where<br />
            do you want{' '}
            <span className="text-[#F5D51B]">to go</span>
          </h1>

          {/* Sub-headline */}
          <p className="text-white/75 text-base sm:text-lg mb-8 leading-relaxed">
            and we will make your dream journey a reality — flights, visas, hotels, and more, all handled for you.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-12 sm:mb-16">
            <Link
              href="/plan-your-trip"
              className="inline-flex items-center justify-center gap-2 bg-[#F5D51B] hover:bg-yellow-400 text-gray-900 font-bold px-7 py-4 rounded-full text-sm sm:text-base transition-all shadow-2xl shadow-[#F5D51B]/30 w-full sm:w-auto"
            >
              <Plane size={18} />
              Place your plan to say YES!
            </Link>
            <a
              href={getWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white/40 hover:border-white text-white font-semibold px-7 py-4 rounded-full text-sm sm:text-base transition-all w-full sm:w-auto"
            >
              <Gift size={18} />
              Book on WhatsApp
            </a>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-4 sm:gap-6">
            {trustBadges.map((badge, i) => (
              <div key={badge.label} className="flex items-center gap-2.5">
                {i > 0 && <div className="hidden sm:block w-px h-8 bg-white/15" />}
                <div className="bg-[#F5D51B]/15 rounded-full p-2 flex-shrink-0">
                  <badge.icon size={16} className="text-[#F5D51B]" />
                </div>
                <div>
                  <p className="text-white font-semibold text-xs sm:text-sm leading-tight">{badge.label}</p>
                  <p className="text-white/55 text-xs leading-tight">{badge.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      {showScroll && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce">
          <div className="w-5 h-8 rounded-full border-2 border-white/30 flex items-start justify-center pt-1">
            <div className="w-1 h-2 rounded-full bg-white/50 animate-pulse" />
          </div>
        </div>
      )}
    </section>
  );
}
