import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  Plane, FileText, Shield, Heart, CreditCard, Globe,
  Briefcase, CheckCircle, AlertTriangle, MessageCircle,
} from 'lucide-react';
import WhatsAppButton from '@/components/WhatsAppButton';
import {
  travelTips, documentChecklists, countryGuides, disclaimer,
} from '@/data/travel-guide';
import { DEFAULT_WHATSAPP_MESSAGE } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Travel Guide',
  description:
    'Free travel guide from Godus Travel And Tour — visa tips, document checklists, country guides, airport advice, and international travel preparation for Ghanaians.',
  openGraph: {
    title: 'Travel Guide | Godus Travel And Tour',
    description: 'Practical travel tips, document checklists, and country guides from Godus Travel And Tour.',
  },
};

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Plane, FileText, Shield, Heart, CreditCard, Globe, Briefcase, CheckCircle,
};

function TipIcon({ name, ...props }: { name: string; size?: number; className?: string }) {
  const C = iconMap[name] ?? Globe;
  return <C {...props} />;
}

export default function TravelGuidePage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative py-20 sm:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/gallery/image5_polished_with_watermark.png"
            alt="Travel guide — Godus Travel And Tour"
            fill className="object-cover object-top" priority sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/85 to-[#64218F]/50" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[#F5D51B] font-semibold text-xs sm:text-sm uppercase tracking-widest mb-3">
            Travel Resources
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
            Travel Guide
          </h1>
          <p className="text-white/85 text-sm sm:text-lg leading-relaxed max-w-2xl mx-auto">
            Practical travel tips, document checklists, and country-specific guides to help you
            prepare for your international journey with confidence.
          </p>
        </div>
      </section>

      {/* ── Disclaimer ── */}
      <div className="bg-amber-50 border-b border-amber-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-start gap-3">
          <AlertTriangle size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
          <p className="text-amber-800 text-xs sm:text-sm leading-relaxed">{disclaimer}</p>
        </div>
      </div>

      {/* ── Jump links ── */}
      <div className="bg-white border-b border-gray-100 sticky top-16 md:top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex gap-2 overflow-x-auto py-3">
            {[
              { label: 'Travel Tips',  href: '#tips'       },
              { label: 'Documents',    href: '#documents'  },
              { label: 'Country Guides', href: '#countries' },
            ].map((l) => (
              <a key={l.href} href={l.href}
                className="flex-shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-medium text-gray-600 hover:text-[#13B9D5] hover:bg-[#13B9D5]/8 transition-all border border-gray-100 hover:border-[#13B9D5]/30 whitespace-nowrap">
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ── Travel Tips ── */}
      <section id="tips" className="py-14 sm:py-20 bg-white scroll-mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-[#13B9D5] font-semibold text-xs sm:text-sm uppercase tracking-widest mb-3">Prepare Well</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-3 section-heading">
              Essential Travel Tips
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base mt-4">
              Everything you need to know before, during, and after your international journey.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {travelTips.map((section) => (
              <div key={section.title} className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 sm:p-6 card-hover">
                <div className="bg-[#13B9D5]/10 w-11 h-11 rounded-xl flex items-center justify-center mb-4">
                  <TipIcon name={section.icon} size={20} className="text-[#13B9D5]" />
                </div>
                <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-3">{section.title}</h3>
                <ul className="space-y-2">
                  {section.tips.map((tip) => (
                    <li key={tip} className="flex items-start gap-2 text-xs sm:text-sm text-gray-600">
                      <CheckCircle size={12} className="text-[#13B9D5] flex-shrink-0 mt-0.5" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Document Checklists ── */}
      <section id="documents" className="py-14 sm:py-20 bg-gray-50 scroll-mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-[#13B9D5] font-semibold text-xs sm:text-sm uppercase tracking-widest mb-3">Be Prepared</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-3 section-heading">
              Document Checklists
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base mt-4">
              Make sure you have everything before you apply or travel.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {documentChecklists.map((list) => (
              <div key={list.category} className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">
                <div className="flex items-center gap-3 mb-5">
                  <div className="bg-[#64218F]/10 rounded-xl p-2.5">
                    <TipIcon name={list.icon} size={20} className="text-[#64218F]" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm sm:text-base">{list.category}</h3>
                </div>
                <ul className="space-y-2.5">
                  {list.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <div className="w-5 h-5 rounded border-2 border-gray-200 flex-shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-[#13B9D5]/5 border border-[#13B9D5]/20 rounded-2xl p-6 sm:p-8 text-center">
            <p className="text-gray-700 text-sm sm:text-base mb-4 max-w-xl mx-auto">
              Not sure which documents you need for your specific destination? Our team will give you a personalised checklist on WhatsApp.
            </p>
            <WhatsAppButton
              message="Hello Godus Travel And Tour, I need help with my travel documents. Can you give me a checklist for my destination?"
              label="Get Your Personalised Checklist"
              size="md"
              className="rounded-xl mx-auto"
            />
          </div>
        </div>
      </section>

      {/* ── Country Guides ── */}
      <section id="countries" className="py-14 sm:py-20 bg-white scroll-mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-[#13B9D5] font-semibold text-xs sm:text-sm uppercase tracking-widest mb-3">Destination Info</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-3 section-heading">
              Country Travel Guides
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base mt-4">
              Key information for Ghanaian travellers visiting each destination.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {countryGuides.map((guide) => (
              <div key={guide.id} className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
                {/* Header */}
                <div className="bg-gradient-to-r from-[#13B9D5]/10 to-[#64218F]/10 px-5 sm:px-6 py-4 border-b border-gray-100 flex items-center gap-3">
                  <span className="text-3xl">{guide.flag}</span>
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm sm:text-base">{guide.country}</h3>
                    <p className="text-xs text-gray-500">{guide.language} &bull; {guide.currency}</p>
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  {/* Info grid */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    {[
                      { label: 'Currency', value: guide.currency },
                      { label: 'Timezone', value: guide.timezone },
                      { label: 'Best Time', value: guide.bestTime },
                      { label: 'Visa Required', value: guide.visaRequired ? 'Yes' : 'No' },
                    ].map(({ label, value }) => (
                      <div key={label} className="bg-gray-50 rounded-xl px-3 py-2">
                        <p className="text-xs text-gray-400 mb-0.5">{label}</p>
                        <p className="text-xs sm:text-sm font-semibold text-gray-900 leading-snug">{value}</p>
                      </div>
                    ))}
                  </div>

                  {/* Visa note */}
                  <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 mb-4">
                    <p className="text-xs text-amber-800 leading-relaxed">
                      <strong>Visa note:</strong> {guide.visaNote}
                    </p>
                  </div>

                  {/* Tips */}
                  <div>
                    <p className="text-xs font-bold text-gray-700 uppercase tracking-wide mb-2">Travel Tips</p>
                    <ul className="space-y-1.5">
                      {guide.tips.slice(0, 3).map((tip) => (
                        <li key={tip} className="flex items-start gap-2 text-xs text-gray-600">
                          <CheckCircle size={11} className="text-[#13B9D5] flex-shrink-0 mt-0.5" />
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA */}
                  <div className="mt-4 pt-4 border-t border-gray-100 flex gap-2">
                    <a
                      href={`https://wa.me/233593253001?text=${encodeURIComponent(`Hello Godus Travel And Tour, I need help planning a trip to ${guide.country}. Please provide information on visa requirements and packages.`)}`}
                      target="_blank" rel="noopener noreferrer"
                      className="btn-whatsapp flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold"
                    >
                      <MessageCircle size={13} /> Plan This Trip
                    </a>
                    <Link href="/destinations" className="btn-secondary flex-1 flex items-center justify-center py-2.5 rounded-xl text-xs font-semibold">
                      View Destination
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Need Help ── */}
      <section className="py-14 sm:py-16 bg-gradient-to-r from-[#13B9D5] to-[#64218F]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
            Need Personal Travel Advice?
          </h2>
          <p className="text-white/90 mb-7 text-sm sm:text-base">
            Our team is on WhatsApp to answer your questions and guide you through every step.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <WhatsAppButton message={DEFAULT_WHATSAPP_MESSAGE} label="Chat on WhatsApp" size="lg" className="rounded-full shadow-xl w-full sm:w-auto" />
            <Link href="/faq" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 border border-white/30 text-white px-7 py-3.5 rounded-full font-semibold text-base transition-all">
              Read FAQ
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
