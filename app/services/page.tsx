import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  Globe, MapPin, Plane, BookOpen, CreditCard, FileText, Heart,
  Shield, Star, CheckCircle, Home, Building, Layers, Ship, Car,
  MessageCircle, ArrowRight, Phone,
} from 'lucide-react';
import WhatsAppButton from '@/components/WhatsAppButton';
import {
  services,
  documentServices,
  realEstateServices,
  carServices,
  visaDestinations,
} from '@/data/services';
import { getServiceWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Our Services',
  description:
    'Godus Travel And Tour offers international tours, travel documents, real estate, car importation and sales, and visa processing for Dubai, Germany, Europe, Canada, USA, and Australia.',
  openGraph: {
    title: 'Our Services | Godus Travel And Tour',
    description:
      'Full-service travel agency in Ghana — tours, documents, real estate, cars, and visa packages.',
  },
};

// ── Icon resolver ─────────────────────────────────────────────────────────────
type IconName =
  | 'Globe' | 'MapPin' | 'Plane' | 'BookOpen' | 'CreditCard' | 'FileText'
  | 'Heart' | 'Shield' | 'Star' | 'CheckCircle' | 'Home' | 'Building'
  | 'Layers' | 'Ship' | 'Car' | 'MessageCircle' | 'Phone';

const icons: Record<IconName, React.ComponentType<{ size?: number; className?: string }>> = {
  Globe, MapPin, Plane, BookOpen, CreditCard, FileText,
  Heart, Shield, Star, CheckCircle, Home, Building,
  Layers, Ship, Car, MessageCircle, Phone,
};

function Icon({ name, size = 20, className }: { name: string; size?: number; className?: string }) {
  const C = icons[name as IconName] ?? Globe;
  return <C size={size} className={className} />;
}

// ── Shared section header ─────────────────────────────────────────────────────
function SectionHeader({
  eyebrow, title, subtitle, light = false,
}: { eyebrow: string; title: string; subtitle?: string; light?: boolean }) {
  return (
    <div className="text-center mb-10 sm:mb-14">
      <p className={`font-semibold text-xs sm:text-sm uppercase tracking-widest mb-3 ${light ? 'text-[#F5D51B]' : 'text-[#13B9D5]'}`}>
        {eyebrow}
      </p>
      <h2 className={`text-2xl sm:text-3xl md:text-4xl font-extrabold mb-3 section-heading ${light ? 'text-white' : 'text-gray-900'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`max-w-2xl mx-auto text-sm sm:text-base mt-4 ${light ? 'text-white/80' : 'text-gray-600'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default function ServicesPage() {
  return (
    <>
      {/* ══════════════════════════════════════════════════════════════════════
          HERO
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="relative py-20 sm:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1600&q=80"
            alt="Godus Travel And Tour Services"
            fill className="object-cover" priority sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/85 to-[#13B9D5]/50" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[#F5D51B] font-semibold text-xs sm:text-sm uppercase tracking-widest mb-3">
            What We Offer
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4 sm:mb-5 leading-tight">
            Our Services
          </h1>
          <p className="text-white/85 text-sm sm:text-lg leading-relaxed max-w-2xl mx-auto mb-7">
            Travel packages, visa processing, document services, real estate, and car
            importation — all under one roof.
          </p>
          {/* Quick-jump pills */}
          <div className="flex flex-wrap justify-center gap-2">
            {[
              { label: 'Travel Packages',   href: '#travel'    },
              { label: 'Documents',          href: '#documents' },
              { label: 'Real Estate',        href: '#realestate'},
              { label: 'Car Services',       href: '#cars'      },
              { label: 'Visa Pricing',       href: '#visas'     },
            ].map((p) => (
              <a
                key={p.href} href={p.href}
                className="bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs sm:text-sm font-medium px-4 py-2 rounded-full transition-all"
              >
                {p.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          1. TRAVEL PACKAGES
      ══════════════════════════════════════════════════════════════════════ */}
      <section id="travel" className="py-14 sm:py-20 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Section 01"
            title="Travel Packages"
            subtitle="International and local tour packages planned and managed end-to-end by our team."
          />
          <div className="space-y-14 sm:space-y-20">
            {services.map((service, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={service.id} className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                  {/* Image */}
                  <div className={isEven ? 'lg:order-1' : 'lg:order-2'}>
                    <div className="relative h-60 sm:h-72 md:h-96 rounded-2xl overflow-hidden shadow-xl img-zoom">
                      <Image src={service.image} alt={service.title} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                      <div className="absolute top-4 left-4 bg-[#13B9D5] rounded-xl p-2.5">
                        <Icon name={service.icon} size={20} className="text-white" />
                      </div>
                    </div>
                  </div>
                  {/* Text */}
                  <div className={isEven ? 'lg:order-2' : 'lg:order-1'}>
                    <div className="inline-flex items-center gap-2 bg-[#13B9D5]/10 rounded-full px-3 py-1.5 mb-4">
                      <Icon name={service.icon} size={13} className="text-[#13B9D5]" />
                      <span className="text-[#13B9D5] text-xs font-semibold">0{index + 1}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-gray-900 mb-3 leading-tight">{service.title}</h3>
                    <p className="text-gray-600 leading-relaxed mb-5 text-sm sm:text-base">{service.longDescription}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                      {service.features.map((f) => (
                        <div key={f} className="flex items-start gap-2">
                          <CheckCircle size={14} className="text-[#13B9D5] flex-shrink-0 mt-0.5" />
                          <span className="text-xs sm:text-sm text-gray-700">{f}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <a href={getServiceWhatsAppUrl(service.title)} target="_blank" rel="noopener noreferrer"
                        className="btn-whatsapp flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm">
                        <MessageCircle size={15} /> Enquire on WhatsApp
                      </a>
                      <Link href="/contact" className="btn-secondary flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm">
                        Contact Us <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          2. TRAVEL DOCUMENTS & REGISTRATIONS
      ══════════════════════════════════════════════════════════════════════ */}
      <section id="documents" className="py-14 sm:py-20 bg-gray-50 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Section 02"
            title="Travel Documents & Registrations"
            subtitle="We help you obtain all the official documents you need — quickly and correctly."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {documentServices.map((doc) => (
              <div key={doc.name} className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100 card-hover flex gap-4 items-start">
                <div className="bg-[#13B9D5]/10 rounded-xl p-2.5 flex-shrink-0 mt-0.5">
                  <Icon name={doc.icon} size={18} className="text-[#13B9D5]" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-1">{doc.name}</h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">{doc.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Documents collage image */}
          <div className="mt-10 rounded-2xl overflow-hidden shadow-xl border border-gray-100">
            <Image
              src="/images/gallery/travel_documents_grid_collage.png"
              alt="Godus Travel And Tour — travel documents and services collage"
              width={1200}
              height={600}
              className="w-full object-cover"
              sizes="(max-width: 768px) 100vw, 1200px"
            />
          </div>

          <div className="mt-10 bg-gradient-to-r from-[#13B9D5]/10 to-[#64218F]/10 rounded-2xl p-6 sm:p-8 border border-[#13B9D5]/20 text-center">
            <p className="text-gray-700 text-sm sm:text-base mb-4 max-w-xl mx-auto">
              Not sure which document you need? Contact us on WhatsApp and we will guide you through the right process for your situation.
            </p>
            <a
              href={getServiceWhatsAppUrl('Travel Documents & Registrations')}
              target="_blank" rel="noopener noreferrer"
              className="btn-whatsapp inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm shadow-md"
            >
              <MessageCircle size={16} /> Enquire About Documents
            </a>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          3. REAL ESTATE
      ══════════════════════════════════════════════════════════════════════ */}
      <section id="realestate" className="py-14 sm:py-20 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Section 03 — New"
            title="Real Estate Services"
            subtitle="Renting, selling, and buying property in Ghana — handled professionally by Godus Travel And Tour."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {realEstateServices.map((re) => (
              <div key={re.id} className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 sm:p-7 card-hover text-center">
                <div className="bg-[#64218F]/10 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Icon name={re.icon} size={24} className="text-[#64218F]" />
                </div>
                <h3 className="font-bold text-gray-900 text-base sm:text-lg mb-2">{re.title}</h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-5">{re.description}</p>
                <a
                  href={getServiceWhatsAppUrl(re.title)}
                  target="_blank" rel="noopener noreferrer"
                  className="btn-whatsapp inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm w-full justify-center"
                >
                  <MessageCircle size={15} /> Enquire
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          4. CAR SERVICES
      ══════════════════════════════════════════════════════════════════════ */}
      <section id="cars" className="py-14 sm:py-20 bg-gray-50 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Section 04 — New"
            title="Car Services"
            subtitle="Import a car from outside Ghana or buy directly from our available stock."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {carServices.map((car) => (
              <div key={car.id} className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
                <div className="bg-gradient-to-r from-[#13B9D5] to-[#64218F] p-5 sm:p-6 flex items-center gap-4">
                  <div className="bg-white/20 rounded-xl p-3 flex-shrink-0">
                    <Icon name={car.icon} size={26} className="text-white" />
                  </div>
                  <h3 className="text-white font-bold text-lg sm:text-xl">{car.title}</h3>
                </div>
                <div className="p-5 sm:p-6">
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-5">{car.description}</p>
                  <ul className="space-y-2 mb-6">
                    {car.details.map((d) => (
                      <li key={d} className="flex items-center gap-2 text-xs sm:text-sm text-gray-700">
                        <CheckCircle size={14} className="text-[#13B9D5] flex-shrink-0" />
                        {d}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={getServiceWhatsAppUrl(car.title)}
                    target="_blank" rel="noopener noreferrer"
                    className="btn-whatsapp flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-sm"
                  >
                    <MessageCircle size={16} /> Enquire on WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Import fee explainer */}
          <div className="mt-8 bg-[#F5D51B]/10 border border-[#F5D51B]/30 rounded-2xl p-5 sm:p-6">
            <h4 className="font-bold text-gray-900 text-sm sm:text-base mb-3 flex items-center gap-2">
              <Ship size={16} className="text-[#13B9D5]" />
              How Car Importation Fees Work
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-700">
              <div className="bg-white rounded-xl p-4 border border-gray-100">
                <p className="font-semibold text-gray-900 mb-1">Clearance Fee</p>
                <p className="text-xs text-gray-600">Paid to Customs / the Port for releasing your vehicle. This fee is set by the government and varies by vehicle value.</p>
              </div>
              <div className="bg-white rounded-xl p-4 border border-gray-100">
                <p className="font-semibold text-gray-900 mb-1">Service Fee</p>
                <p className="text-xs text-gray-600">Paid to Godus Travel And Tour for handling the full importation process on your behalf. Contact us for a quote.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          5. VISA PRICING
      ══════════════════════════════════════════════════════════════════════ */}
      <section id="visas" className="py-14 sm:py-20 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Section 05"
            title="Visa Processing & Pricing"
            subtitle="Current visa packages we process. Prices shown are for guidance — contact us on WhatsApp for your personal quote."
          />

          {/* Disclaimer */}
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-10 text-center max-w-3xl mx-auto">
            <p className="text-blue-800 text-xs sm:text-sm">
              <strong>Note:</strong> Prices are subject to change. All visa processing is subject to embassy approval.
              Contact us on WhatsApp to confirm current pricing before making any payment.
            </p>
          </div>

          <div className="space-y-10 sm:space-y-12">
            {visaDestinations.map((dest) => (
              <div key={dest.id} className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
                {/* Card header */}
                <div className="relative h-32 sm:h-40">
                  <Image src={dest.image} alt={dest.country} fill className="object-cover" sizes="100vw" />
                  <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 to-gray-900/40" />
                  <div className="absolute inset-0 flex items-center px-5 sm:px-8 gap-4">
                    <span className="text-4xl sm:text-5xl">{dest.flag}</span>
                    <div>
                      <h3 className="text-white font-extrabold text-xl sm:text-2xl">{dest.country}</h3>
                      <p className="text-white/75 text-xs sm:text-sm">{dest.description}</p>
                    </div>
                  </div>
                </div>

                {/* Pricing table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-100">
                        <th className="text-left px-4 sm:px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wide whitespace-nowrap">Visa Type</th>
                        <th className="text-left px-4 sm:px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wide whitespace-nowrap">Price</th>
                        <th className="text-left px-4 sm:px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wide whitespace-nowrap">Service / Processing Fee</th>
                        <th className="text-left px-4 sm:px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wide hidden sm:table-cell whitespace-nowrap">Notes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {dest.visas.map((visa, i) => (
                        <tr key={i} className="hover:bg-gray-50/60 transition-colors">
                          <td className="px-4 sm:px-6 py-3.5 font-semibold text-gray-900 text-xs sm:text-sm whitespace-nowrap">{visa.type}</td>
                          <td className="px-4 sm:px-6 py-3.5">
                            <span className="inline-block bg-[#13B9D5]/10 text-[#0a8fa6] font-bold text-xs sm:text-sm px-2.5 py-1 rounded-lg whitespace-nowrap">
                              {visa.price}
                            </span>
                          </td>
                          <td className="px-4 sm:px-6 py-3.5 text-gray-700 text-xs sm:text-sm whitespace-nowrap">{visa.fee}</td>
                          <td className="px-4 sm:px-6 py-3.5 text-gray-500 text-xs hidden sm:table-cell">{visa.notes ?? '\u2014'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Europe country list */}
                {dest.covers && dest.covers.length > 0 && (
                  <div className="px-5 sm:px-8 py-4 bg-gray-50 border-t border-gray-100">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Countries covered</p>
                    <div className="flex flex-wrap gap-1.5">
                      {dest.covers.map((c) => (
                        <span key={c} className="text-xs bg-white border border-gray-200 text-gray-600 px-2.5 py-0.5 rounded-full">{c}</span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Enquire button */}
                <div className="px-5 sm:px-8 py-4 border-t border-gray-100 flex justify-end">
                  <a
                    href={getServiceWhatsAppUrl(`${dest.country} Visa`)}
                    target="_blank" rel="noopener noreferrer"
                    className="btn-whatsapp inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm"
                  >
                    <MessageCircle size={15} /> Enquire for {dest.country}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          HOW IT WORKS
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="py-14 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Simple Process" title="How It Works" subtitle="Booking any service with Godus Travel And Tour is easy." />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-8">
            {[
              { step: '01', title: 'Contact Us',  description: 'Reach out on WhatsApp and tell us what you need.',              icon: 'MessageCircle' },
              { step: '02', title: 'We Plan',      description: 'Our team prepares your options, prices, and requirements.',     icon: 'Globe'         },
              { step: '03', title: 'You Confirm',  description: 'Review the details, pay the applicable fees, and confirm.',    icon: 'CheckCircle'   },
              { step: '04', title: 'We Deliver',   description: 'We handle the process and deliver your service.',              icon: 'Star'          },
            ].map((step) => (
              <div key={step.step} className="text-center">
                <div className="relative mx-auto w-12 h-12 sm:w-14 sm:h-14 mb-3 sm:mb-4">
                  <div className="absolute inset-0 bg-[#13B9D5]/10 rounded-2xl" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Icon name={step.icon} size={22} className="text-[#13B9D5]" />
                  </div>
                </div>
                <div className="text-[#13B9D5] font-black text-xs mb-1 tracking-widest">STEP {step.step}</div>
                <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-1">{step.title}</h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          BOTTOM CTA
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="py-14 sm:py-16 bg-gradient-to-r from-[#13B9D5] to-[#64218F]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3 sm:mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-white/90 mb-6 sm:mb-8 text-sm sm:text-base">
            Message us on WhatsApp for any service — travel, documents, real estate, cars, or visas.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <WhatsAppButton
              message={DEFAULT_WHATSAPP_MESSAGE}
              label="Chat on WhatsApp"
              size="lg"
              className="rounded-full shadow-xl w-full sm:w-auto"
            />
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 border border-white/30 text-white px-7 py-3.5 rounded-full font-semibold text-base transition-all"
            >
              <Phone size={16} /> Call Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
