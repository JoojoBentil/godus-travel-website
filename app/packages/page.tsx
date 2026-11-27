import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle, X, Clock, MessageCircle, ArrowRight, Tag } from 'lucide-react';import WhatsAppButton from '@/components/WhatsAppButton';
import { travelPackages, specialOffers } from '@/data/packages';
import { getWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Packages & Offers',
  description:
    'Explore travel packages from Godus Travel And Tour — Dubai, UK, Europe, Canada, USA, Australia, and Ghana. Visa packages, tour packages, and special offers.',
  openGraph: {
    title: 'Packages & Offers | Godus Travel And Tour',
    description: 'Travel packages and special offers from Godus Travel And Tour, Ghana.',
  },
};

const tagColors: Record<string, string> = {
  Popular:       'bg-[#13B9D5] text-white',
  Featured:      'bg-[#64218F] text-white',
  New:           'bg-green-500 text-white',
  'Special Offer': 'bg-[#F5D51B] text-gray-900',
};

export default function PackagesPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative py-20 sm:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/gallery/image4_polished_with_watermark.png"
            alt="Godus Travel And Tour Packages"
            fill className="object-cover object-top" priority sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/85 to-[#13B9D5]/50" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[#F5D51B] font-semibold text-xs sm:text-sm uppercase tracking-widest mb-3">
            Travel Packages
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
            Packages &amp; Offers
          </h1>
          <p className="text-white/85 text-sm sm:text-lg leading-relaxed max-w-2xl mx-auto mb-7">
            From visa packages to full tour experiences — we have a package for every destination
            and every budget. Contact us for your personalised quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <a
              href={getWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
              target="_blank" rel="noopener noreferrer"
              className="btn-whatsapp w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-bold text-base shadow-xl"
            >
              <MessageCircle size={18} /> Get a Quote on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ── Special Offers Banner ── */}
      <section className="py-10 sm:py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <p className="text-[#13B9D5] font-semibold text-xs uppercase tracking-widest mb-2">Special Offers</p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">Current Promotions</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {specialOffers.map((offer) => (
              <div key={offer.id} className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 sm:p-6 card-hover">
                <span className={`inline-block text-xs font-bold px-3 py-1 rounded-full mb-3 ${offer.color} text-white`}>
                  {offer.badge}
                </span>
                <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-2">{offer.title}</h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4">{offer.description}</p>
                <a
                  href={getWhatsAppUrl(`Hello Godus Travel And Tour, I am interested in your ${offer.title}. Please provide more information.`)}
                  target="_blank" rel="noopener noreferrer"
                  className="btn-whatsapp inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold"
                >
                  <MessageCircle size={13} /> Enquire Now
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── All Packages ── */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-[#13B9D5] font-semibold text-xs sm:text-sm uppercase tracking-widest mb-3">
              All Packages
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-3 section-heading">
              Choose Your Journey
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base mt-4">
              All prices shown are starting prices. Contact us on WhatsApp for your exact personalised quote.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
            {travelPackages.map((pkg) => (
              <div key={pkg.id} className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden card-hover flex flex-col">
                {/* Image */}
                <div className="relative h-48 img-zoom">
                  <Image
                    src={pkg.image}
                    alt={pkg.name}
                    fill
                    className={`object-cover ${pkg.image.startsWith('/') ? 'object-top' : 'object-center'}`}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  {pkg.tag && (
                    <div className="absolute top-3 right-3">
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${tagColors[pkg.tag] || 'bg-gray-800 text-white'}`}>
                        {pkg.tag}
                      </span>
                    </div>
                  )}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
                    <Clock size={12} className="text-white/80" />
                    <span className="text-white/90 text-xs font-medium">{pkg.duration}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <div className="mb-3">
                    <p className="text-[#13B9D5] text-xs font-semibold uppercase tracking-wide mb-1">{pkg.destination}</p>
                    <h3 className="font-bold text-gray-900 text-base sm:text-lg leading-snug">{pkg.name}</h3>
                  </div>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4">{pkg.description}</p>

                  {/* Price */}
                  <div className="mb-4 p-3 bg-gray-50 rounded-xl">
                    {pkg.price ? (
                      <div>
                        <p className="text-xs text-gray-500 mb-0.5">Starting from</p>
                        <p className="text-xl font-black text-[#13B9D5]">
                          {pkg.currency} {Number(pkg.price).toLocaleString()}
                        </p>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Tag size={14} className="text-[#64218F]" />
                        <p className="font-bold text-[#64218F] text-sm">Request a Quote</p>
                      </div>
                    )}
                  </div>

                  {/* Included */}
                  <div className="mb-4">
                    <p className="text-xs font-bold text-gray-700 uppercase tracking-wide mb-2">Included</p>
                    <ul className="space-y-1">
                      {pkg.included.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-1.5 text-xs text-gray-600">
                          <CheckCircle size={12} className="text-green-500 flex-shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Excluded */}
                  <div className="mb-5">
                    <p className="text-xs font-bold text-gray-700 uppercase tracking-wide mb-2">Not Included</p>
                    <ul className="space-y-1">
                      {pkg.excluded.slice(0, 2).map((item) => (
                        <li key={item} className="flex items-start gap-1.5 text-xs text-gray-500">
                          <X size={12} className="text-red-400 flex-shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA */}
                  <div className="mt-auto flex flex-col sm:flex-row gap-2">
                    <a
                      href={getWhatsAppUrl(`Hello Godus Travel And Tour, I am interested in the *${pkg.name}* package. Please provide more information and confirm pricing.`)}
                      target="_blank" rel="noopener noreferrer"
                      className="btn-whatsapp flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold"
                    >
                      <MessageCircle size={15} />
                      {pkg.price ? 'Book Now' : 'Get a Quote'}
                    </a>
                    <Link
                      href="/contact"
                      className="btn-secondary flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-sm font-semibold"
                    >
                      Enquire <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Custom Package CTA ── */}
      <section className="relative py-20 sm:py-24 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/gallery/image2_polished_with_watermark.png"
            alt="Custom travel packages"
            fill className="object-cover object-top" sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#13B9D5]/90 to-[#64218F]/80" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-4 leading-tight">
            Can&apos;t Find the Right Package?
          </h2>
          <p className="text-white/90 text-sm sm:text-lg mb-7 leading-relaxed">
            We build fully custom travel packages around your budget, schedule, and destination.
            Just tell us what you need on WhatsApp.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <Link
              href="/plan-your-trip"
              className="btn-primary w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full font-bold text-base shadow-xl"
            >
              ✈️ Plan Your Trip — Free Quote
            </Link>
            <WhatsAppButton
              message="Hello Godus Travel And Tour, I would like a custom travel package. Please help me plan my trip."
              label="Chat on WhatsApp"
              size="lg"
              className="rounded-full shadow-xl w-full sm:w-auto"
            />
          </div>
        </div>
      </section>
    </>
  );
}
