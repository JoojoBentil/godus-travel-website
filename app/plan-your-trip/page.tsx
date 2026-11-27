import type { Metadata } from 'next';
import Image from 'next/image';
import { CheckCircle, MessageCircle, Globe, Users, Calendar, DollarSign } from 'lucide-react';
import TripEnquiryForm from '@/components/TripEnquiryForm';

export const metadata: Metadata = {
  title: 'Plan Your Trip — Request a Travel Quote',
  description:
    'Tell Godus Travel And Tour exactly what kind of trip you want. Fill in our free travel quote form and receive personalised package options and pricing via WhatsApp.',
  openGraph: {
    title: 'Plan Your Trip | Godus Travel And Tour',
    description:
      'Request a free, personalised travel quote from Godus Travel And Tour. Fill in our trip planner and we will respond with options and pricing on WhatsApp.',
  },
};

const whyUseForm = [
  { icon: MessageCircle, text: 'Get a reply on WhatsApp within hours'                       },
  { icon: Globe,         text: 'Personalised options for any destination'                   },
  { icon: DollarSign,    text: 'Quotes matched to your budget'                              },
  { icon: Users,         text: 'Packages for solo, couples, families and groups'            },
  { icon: Calendar,      text: 'Flexible dates and itineraries'                             },
  { icon: CheckCircle,   text: 'No commitment — just a free quote'                         },
];

export default function PlanYourTripPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative py-20 sm:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/gallery/image2_polished_with_watermark.png"
            alt="Plan your trip with Godus Travel And Tour"
            fill className="object-cover object-top" priority sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/88 to-[#13B9D5]/55" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-[#F5D51B]/20 border border-[#F5D51B]/40 rounded-full px-4 py-2 mb-5">
            <span className="text-[#F5D51B] text-sm">✈️</span>
            <span className="text-[#F5D51B] font-semibold text-xs sm:text-sm">Free Travel Quote</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
            Plan Your Perfect Trip
          </h1>
          <p className="text-white/85 text-sm sm:text-lg leading-relaxed max-w-2xl mx-auto">
            Tell us where you want to go, when, and how many people are travelling.
            We will send personalised package options and pricing directly to your WhatsApp.
          </p>
        </div>
      </section>

      {/* ── Why use this form ── */}
      <div className="bg-[#13B9D5] py-5 sm:py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {whyUseForm.map(({ icon: Icon, text }) => (
              <div key={text} className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
                <div className="bg-white/15 rounded-lg p-1.5 flex-shrink-0">
                  <Icon size={14} className="text-white" />
                </div>
                <p className="text-white/90 text-xs leading-tight">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main section: form + sidebar ── */}
      <section className="py-12 sm:py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">

            {/* Sidebar */}
            <div className="lg:col-span-2 order-2 lg:order-1 space-y-5">
              {/* How it works */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-6">
                <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-4">How It Works</h3>
                <div className="space-y-4">
                  {[
                    { step: '1', title: 'Fill in the form',    desc: 'Tell us about your destination, dates, budget, and travel purpose. Takes about 2 minutes.' },
                    { step: '2', title: 'WhatsApp opens',      desc: 'Your details open as a formatted message in WhatsApp. Tap Send to submit your request.' },
                    { step: '3', title: 'We respond fast',     desc: 'Our team reviews your request and sends personalised package options and pricing.' },
                    { step: '4', title: 'Book your journey',   desc: 'Choose the package that suits you and confirm your booking on WhatsApp.' },
                  ].map((s) => (
                    <div key={s.step} className="flex gap-3">
                      <div className="w-7 h-7 rounded-full bg-[#13B9D5]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-[#13B9D5] font-black text-xs">{s.step}</span>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 text-xs sm:text-sm">{s.title}</p>
                        <p className="text-gray-500 text-xs leading-relaxed">{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact directly */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-6">
                <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-2">Prefer to Call?</h3>
                <p className="text-gray-500 text-xs sm:text-sm mb-4 leading-relaxed">
                  You can also reach us directly on phone or WhatsApp.
                </p>
                <div className="space-y-2.5">
                  <a href="tel:+233247301062"
                    className="flex items-center gap-2.5 text-sm text-gray-700 hover:text-[#13B9D5] transition-colors">
                    <div className="bg-[#13B9D5]/10 rounded-lg p-1.5"><MessageCircle size={13} className="text-[#13B9D5]" /></div>
                    +233 247 301 062
                  </a>
                  <a href="https://wa.me/233593253001" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-sm text-[#25D366] hover:text-[#1ebe5b] transition-colors font-medium">
                    <div className="bg-[#25D366]/10 rounded-lg p-1.5"><MessageCircle size={13} className="text-[#25D366]" /></div>
                    +233 59 325 3001 (WhatsApp)
                  </a>
                </div>
              </div>

              {/* Popular destinations quick links */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-6">
                <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-3">Popular Destinations</h3>
                <div className="flex flex-wrap gap-2">
                  {['Dubai', 'London', 'Paris', 'Canada', 'USA', 'Australia', 'Malaysia', 'Cape Coast'].map((d) => (
                    <span key={d} className="text-xs bg-gray-50 border border-gray-200 text-gray-600 px-2.5 py-1 rounded-full">
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3 order-1 lg:order-2">
              <TripEnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
