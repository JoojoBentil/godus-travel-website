import Image from 'next/image';
import { MessageCircle, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { getWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from '@/lib/whatsapp';

interface HeroProps {
  title?: string;
  subtitle?: string;
  description?: string;
  image?: string;
  showScroll?: boolean;
  compact?: boolean;
}

export default function Hero({
  title = 'Discover The World With Godus Travel And Tour',
  subtitle = 'Your Journey Begins Here',
  description = 'Expert travel planning from Ghana to the world. Unforgettable experiences, seamless journeys, lasting memories.',
  image = 'https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1600&q=80',
  showScroll = true,
  compact = false,
}: HeroProps) {
  return (
    <section
      className={`relative flex items-center justify-center overflow-hidden ${
        compact ? 'h-52 sm:h-64 md:h-80' : 'min-h-[100svh]'
      }`}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={image}
          alt="Beautiful travel destination"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        <div className="hero-overlay absolute inset-0" />
      </div>

      {/* Full hero content */}
      {!compact && (
        <div className="relative z-10 w-full max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 text-center py-20">
          {/* Pill badge */}
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-5 sm:mb-6">
            <span className="w-2 h-2 rounded-full bg-[#F5D51B] animate-pulse flex-shrink-0" />
            <span className="text-white text-xs sm:text-sm font-medium">{subtitle}</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight mb-4 sm:mb-6 drop-shadow-lg">
            Discover The World
            <span className="block text-[#13B9D5]">With Godus Travel</span>
          </h1>

          {/* Description */}
          <p className="text-white/90 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed px-2">
            {description}
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
            <a
              href={getWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-base font-bold shadow-xl"
            >
              <MessageCircle size={20} />
              Book Now on WhatsApp
            </a>
            <Link
              href="/destinations"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/30 text-white px-7 py-4 rounded-full text-base font-semibold transition-all duration-200"
            >
              Explore Destinations
            </Link>
          </div>
        </div>
      )}

      {/* Compact hero — page banners */}
      {compact && (
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white drop-shadow-lg leading-tight">
            {title}
          </h1>
        </div>
      )}

      {/* Scroll indicator */}
      {showScroll && !compact && (
        <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown size={26} className="text-white/70" />
        </div>
      )}
    </section>
  );
}
