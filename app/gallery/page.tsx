import type { Metadata } from 'next';
import Image from 'next/image';
import { MessageCircle } from 'lucide-react';
import GalleryGrid from '@/components/GalleryGrid';
import VideoGrid from '@/components/VideoGrid';
import { galleryImages, galleryVideos } from '@/data/gallery';
import { DEFAULT_WHATSAPP_MESSAGE, getWhatsAppUrl } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Gallery',
  description:
    'Explore our travel photography and video gallery — destinations, tour experiences, beaches, nature, and cultural sites from Godus Travel And Tour.',
  openGraph: {
    title: 'Gallery | Godus Travel And Tour',
    description:
      'Beautiful travel photographs and videos from Godus Travel And Tour destinations and tours.',
  },
};

export default function GalleryPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative py-20 sm:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/gallery/image_polished_with_watermark.png"
            alt="Godus Travel And Tour Gallery"
            fill className="object-cover object-top" priority sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 to-[#13B9D5]/50" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[#F5D51B] font-semibold text-xs sm:text-sm uppercase tracking-widest mb-3">
            Visual Stories
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4 sm:mb-5 leading-tight">
            Travel Gallery
          </h1>
          <p className="text-white/85 text-sm sm:text-lg leading-relaxed max-w-2xl mx-auto">
            Photos and videos from Godus Travel And Tour — real destinations, real experiences.
            Tap any image or video to view it full size.
          </p>
        </div>
      </section>

      {/* ── Videos ── */}
      <section className="py-12 sm:py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-10">
            <p className="text-[#13B9D5] font-semibold text-xs sm:text-sm uppercase tracking-widest mb-2">
              Watch &amp; Explore
            </p>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white mb-3 section-heading" style={{ '--section-heading-color': '#13B9D5' } as React.CSSProperties}>
              Our Travel Videos
            </h2>
            <p className="text-gray-400 text-xs sm:text-sm max-w-xl mx-auto mt-4">
              Click any video to watch it. Use the arrows to browse all videos.
            </p>
          </div>
          <VideoGrid videos={galleryVideos} />
        </div>
      </section>

      {/* ── Photos ── */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-10">
            <p className="text-[#13B9D5] font-semibold text-xs sm:text-sm uppercase tracking-widest mb-2">
              Our Photo Gallery
            </p>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-gray-900 mb-3 section-heading">
              Memories From the Journey
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm max-w-xl mx-auto mt-4">
              Click or tap any image to open it in full size.
            </p>
          </div>
          <GalleryGrid images={galleryImages} />
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-10 sm:py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-2xl shadow-md p-7 sm:p-8 border border-gray-100 text-center">
            <div className="text-2xl sm:text-3xl mb-3">✈️</div>
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
              Ready to Create Your Own Memories?
            </h3>
            <p className="text-gray-600 text-xs sm:text-sm mb-5 max-w-md mx-auto">
              Contact us on WhatsApp to start planning your trip to any of these incredible destinations.
            </p>
            <a
              href={getWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
              target="_blank" rel="noopener noreferrer"
              className="btn-whatsapp inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-sm shadow-md"
            >
              <MessageCircle size={16} /> Plan Your Trip Now
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
