import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MapPin, CheckCircle, ArrowLeft, MessageCircle } from 'lucide-react';
import WhatsAppButton from '@/components/WhatsAppButton';
import { destinations } from '@/data/destinations';
import { getDestinationWhatsAppUrl } from '@/lib/whatsapp';

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.id }));
}

export async function generateMetadata(
  props: PageProps<'/destinations/[slug]'>
): Promise<Metadata> {
  const { slug } = await props.params;
  const destination = destinations.find((d) => d.id === slug);
  if (!destination) return { title: 'Destination Not Found' };
  return {
    title: `${destination.name}, ${destination.country}`,
    description: `Explore ${destination.name} with Godus Travel And Tour. ${destination.description}`,
    openGraph: {
      title: `${destination.name} | Godus Travel And Tour`,
      description: destination.description,
    },
  };
}

export default async function DestinationDetailPage(
  props: PageProps<'/destinations/[slug]'>
) {
  const { slug } = await props.params;
  const destination = destinations.find((d) => d.id === slug);
  if (!destination) notFound();

  const whatsappMsg = getDestinationWhatsAppUrl(destination.name);
  const related = destinations
    .filter((d) => d.id !== destination.id && d.country === destination.country)
    .slice(0, 3);
  const otherRelated = destinations
    .filter((d) => d.id !== destination.id && d.country !== destination.country)
    .slice(0, 3);

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative h-[55vh] sm:h-[65vh] overflow-hidden">
        <Image
          src={destination.image}
          alt={`${destination.name}, ${destination.country}`}
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />

        {/* Back button */}
        <div className="absolute top-24 left-4 sm:left-8 z-10">
          <Link
            href="/destinations"
            className="flex items-center gap-2 bg-black/30 hover:bg-black/50 backdrop-blur-sm text-white text-sm font-medium px-4 py-2 rounded-full transition-all"
          >
            <ArrowLeft size={15} /> All Destinations
          </Link>
        </div>

        {/* Title */}
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
          <div className="max-w-5xl mx-auto">
            {destination.tag && (
              <span className="inline-block bg-[#13B9D5] text-white text-xs font-bold px-3 py-1 rounded-full mb-3">
                {destination.tag}
              </span>
            )}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight mb-2">
              {destination.name}
            </h1>
            <p className="text-white/80 flex items-center gap-2 text-sm sm:text-base">
              <MapPin size={15} /> {destination.country} &bull; {destination.region}
            </p>
          </div>
        </div>
      </section>

      {/* ── Content ── */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Main content */}
            <div className="lg:col-span-2">
              <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mb-4">
                About {destination.name}
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8 text-sm sm:text-base">
                {destination.description}
              </p>

              {/* Highlights */}
              <h3 className="text-lg font-bold text-gray-900 mb-4">Top Highlights</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
                {destination.highlights.map((h) => (
                  <div key={h} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3 sm:p-4">
                    <div className="bg-[#13B9D5]/10 rounded-lg p-2 flex-shrink-0">
                      <CheckCircle size={15} className="text-[#13B9D5]" />
                    </div>
                    <span className="text-sm text-gray-700 font-medium">{h}</span>
                  </div>
                ))}
              </div>

              {/* Quick info */}
              <div className="bg-gradient-to-r from-[#13B9D5]/10 to-[#64218F]/10 rounded-2xl p-6 border border-[#13B9D5]/20 mb-8">
                <h3 className="font-bold text-gray-900 mb-4">Quick Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'Country',  value: destination.country  },
                    { label: 'Region',   value: destination.region   },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <p className="text-xs text-gray-400 mb-0.5 uppercase tracking-wide">{label}</p>
                      <p className="text-sm font-semibold text-gray-900">{value}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={whatsappMsg}
                  target="_blank" rel="noopener noreferrer"
                  className="btn-whatsapp flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-base"
                >
                  <MessageCircle size={18} /> Book This Destination
                </a>
                <Link href="/packages" className="btn-primary flex-1 flex items-center justify-center py-3.5 rounded-xl font-bold text-base">
                  View Packages
                </Link>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              {/* Book card */}
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-5 sm:p-6 sticky top-24">
                <h3 className="font-bold text-gray-900 text-base mb-2">Plan Your Trip</h3>
                <p className="text-gray-500 text-xs sm:text-sm mb-5 leading-relaxed">
                  Contact us on WhatsApp to plan your trip to {destination.name}. We handle visas, flights, hotels, and tours.
                </p>
                <WhatsAppButton
                  message={whatsappMsg}
                  label={`Enquire About ${destination.name}`}
                  size="md"
                  className="w-full justify-center rounded-xl mb-3"
                />
                <Link href="/plan-your-trip" className="btn-primary flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold mb-2">
                  ✈️ Get a Free Quote
                </Link>
                <Link href="/contact" className="block text-center text-[#13B9D5] text-sm font-medium hover:underline">
                  Send an Enquiry Form
                </Link>
              </div>

              {/* Quick links */}
              <div className="bg-gray-50 rounded-2xl p-5">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">Helpful Links</p>
                <div className="space-y-2">
                  {[
                    { label: 'View all packages', href: '/packages'      },
                    { label: 'Visa information',  href: '/travel-guide'  },
                    { label: 'All destinations',  href: '/destinations'  },
                  ].map((l) => (
                    <Link key={l.href} href={l.href}
                      className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#13B9D5] transition-colors">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#13B9D5]" />
                      {l.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Related Destinations ── */}
      {(related.length > 0 || otherRelated.length > 0) && (
        <section className="py-12 sm:py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mb-6">
              More Destinations to Explore
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[...(related.length > 0 ? related : otherRelated)].map((d) => (
                <Link
                  key={d.id}
                  href={`/destinations/${d.id}`}
                  className="relative h-48 rounded-2xl overflow-hidden img-zoom group shadow-md"
                >
                  <Image src={d.image} alt={d.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-white font-bold text-sm sm:text-base">{d.name}</p>
                    <p className="text-white/70 text-xs flex items-center gap-1">
                      <MapPin size={11} /> {d.country}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
