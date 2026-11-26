import type { Metadata } from 'next';
import Image from 'next/image';
import { MapPin, ArrowRight, MessageCircle } from 'lucide-react';
import DestinationCard from '@/components/DestinationCard';
import WhatsAppButton from '@/components/WhatsAppButton';
import { destinations } from '@/data/destinations';
import { DEFAULT_WHATSAPP_MESSAGE } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Destinations',
  description:
    'Explore popular travel destinations offered by Godus Travel And Tour \u2014 from Ghana\u2019s Cape Coast and Kumasi to Dubai, Maldives, Istanbul, and beyond.',
  openGraph: {
    title: 'Destinations | Godus Travel And Tour',
    description: 'International and local destinations available through Godus Travel And Tour, Ghana.',
  },
};

const ghanaDestinations = destinations.filter((d) => d.country === 'Ghana');
const internationalDestinations = destinations.filter((d) => d.country !== 'Ghana');

export default function DestinationsPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative py-20 sm:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef?w=1600&q=80" alt="Dream destinations" fill className="object-cover" priority sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 to-[#64218F]/50" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[#F5D51B] font-semibold text-xs sm:text-sm uppercase tracking-widest mb-3">Explore the World</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4 sm:mb-5 leading-tight">Dream Destinations</h1>
          <p className="text-white/85 text-sm sm:text-lg leading-relaxed max-w-2xl mx-auto">
            From the vibrant culture of Ghana to the dazzling skylines of the Middle East and the paradise islands of the Indian Ocean — your next adventure is here.
          </p>
        </div>
      </section>

      {/* ── Stats Banner ── */}
      <div className="bg-[#13B9D5] py-6 sm:py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-3 gap-4 text-center">
            {[
              { value: `${destinations.length}+`,             label: 'Destinations'    },
              { value: `${ghanaDestinations.length}`,         label: 'Ghana Locations' },
              { value: `${internationalDestinations.length}+`, label: 'International'  },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-2xl sm:text-3xl font-black text-white">{s.value}</p>
                <p className="text-white/80 text-xs sm:text-sm font-medium mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── International Destinations ── */}
      {internationalDestinations.length > 0 && (
        <section className="py-14 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8 sm:mb-10">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-[#13B9D5]/10 rounded-xl p-2 flex-shrink-0">
                  <MapPin size={18} className="text-[#13B9D5]" />
                </div>
                <div>
                  <p className="text-[#13B9D5] font-semibold text-xs uppercase tracking-widest">Beyond Ghana</p>
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-gray-900">International Destinations</h2>
                </div>
              </div>
              <p className="text-gray-600 max-w-2xl text-sm sm:text-base">
                Explore iconic international destinations with our international tour packages.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {internationalDestinations.map((d) => (
                <DestinationCard key={d.id} destination={d} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Ghana Destinations ── */}
      {ghanaDestinations.length > 0 && (
        <section className="py-14 sm:py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8 sm:mb-10">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-[#64218F]/10 rounded-xl p-2 flex-shrink-0">
                  <MapPin size={18} className="text-[#64218F]" />
                </div>
                <div>
                  <p className="text-[#64218F] font-semibold text-xs uppercase tracking-widest">Explore Ghana</p>
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-gray-900">Local Destinations in Ghana</h2>
                </div>
              </div>
              <p className="text-gray-600 max-w-2xl text-sm sm:text-base">
                Discover the beauty, history, and culture of Ghana with our expertly guided local tour packages.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {ghanaDestinations.map((d) => (
                <DestinationCard key={d.id} destination={d} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Custom Request ── */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-gradient-to-r from-[#13B9D5]/10 to-[#64218F]/10 rounded-2xl p-7 sm:p-10 border border-[#13B9D5]/20 text-center">
            <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">🗺️</div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900 mb-3">Don't See Your Destination?</h3>
            <p className="text-gray-600 mb-2 max-w-xl mx-auto text-sm sm:text-base">
              We can plan trips to virtually any destination worldwide. Contact us on WhatsApp and we'll make it happen.
            </p>
            <p className="text-xs text-gray-400 mb-6 sm:mb-7">More destinations will be added as the company grows — check back soon.</p>
            <a
              href="https://wa.me/233593253001?text=Hello%20Godus%20Travel%20And%20Tour%2C%20I%20am%20interested%20in%20a%20trip%20to%20a%20custom%20destination.%20Please%20let%20me%20know%20what%20you%20can%20arrange."
              target="_blank" rel="noopener noreferrer"
              className="btn-whatsapp inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm shadow-lg"
            >
              <MessageCircle size={16} /> Request a Custom Destination
            </a>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1600&q=80" alt="Travel adventure" fill className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#13B9D5]/90 to-[#64218F]/80" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-4 leading-tight">Ready to Explore?</h2>
          <p className="text-white/90 text-sm sm:text-lg mb-7 sm:mb-8">
            Choose your destination and contact us on WhatsApp to begin planning your unforgettable journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
            <WhatsAppButton message={DEFAULT_WHATSAPP_MESSAGE} label="Book on WhatsApp" size="lg" className="rounded-full shadow-xl w-full sm:w-auto" />
            <a href="/contact" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 border border-white/30 text-white px-7 py-3.5 rounded-full font-semibold text-base transition-all">
              Contact Us <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
