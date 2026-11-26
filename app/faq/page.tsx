import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  MessageCircle, FileText, Globe, Home, HelpCircle, ArrowRight,
} from 'lucide-react';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { faqCategories } from '@/data/faq';
import { getWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'FAQ — Frequently Asked Questions',
  description:
    'Answers to the most common questions about booking trips, visa processing, travel documents, real estate, and car services at Godus Travel And Tour.',
  openGraph: {
    title: 'FAQ | Godus Travel And Tour',
    description:
      'Frequently asked questions about booking, visas, travel packages, real estate, and car services at Godus Travel And Tour, Ghana.',
  },
};

const categoryIcons: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  MessageCircle,
  FileText,
  Globe,
  Home,
  HelpCircle,
};

function CategoryIcon({ name, ...props }: { name: string; size?: number; className?: string }) {
  const C = categoryIcons[name] ?? HelpCircle;
  return <C {...props} />;
}

export default function FaqPage() {
  const totalQuestions = faqCategories.reduce((sum, c) => sum + c.items.length, 0);

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative py-20 sm:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1600&q=80"
            alt="Frequently asked questions about Godus Travel And Tour"
            fill className="object-cover" priority sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/85 to-[#13B9D5]/50" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[#F5D51B] font-semibold text-xs sm:text-sm uppercase tracking-widest mb-3">
            Got Questions?
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-white/85 text-sm sm:text-lg leading-relaxed max-w-2xl mx-auto mb-7">
            Find answers to the most common questions about our travel services, visa packages,
            documents, real estate, and car services.
          </p>
          {/* Stats row */}
          <div className="inline-flex items-center gap-6 bg-white/15 backdrop-blur-sm border border-white/20 rounded-2xl px-6 py-3">
            <div className="text-center">
              <p className="text-white font-black text-xl">{totalQuestions}</p>
              <p className="text-white/70 text-xs">Questions answered</p>
            </div>
            <div className="w-px h-8 bg-white/20" />
            <div className="text-center">
              <p className="text-white font-black text-xl">{faqCategories.length}</p>
              <p className="text-white/70 text-xs">Categories</p>
            </div>
            <div className="w-px h-8 bg-white/20" />
            <div className="text-center">
              <p className="text-white font-black text-xl">24/7</p>
              <p className="text-white/70 text-xs">WhatsApp support</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Category jump nav ── */}
      <div className="bg-white border-b border-gray-100 sticky top-16 md:top-20 z-30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex gap-1 sm:gap-2 overflow-x-auto py-3 scrollbar-hide">
            {faqCategories.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className="flex-shrink-0 flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium text-gray-600 hover:text-[#13B9D5] hover:bg-[#13B9D5]/8 transition-all whitespace-nowrap border border-gray-100 hover:border-[#13B9D5]/30"
              >
                <CategoryIcon name={cat.icon} size={13} />
                {cat.title}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ── FAQ sections ── */}
      <section className="py-12 sm:py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-14 sm:space-y-16">
          {faqCategories.map((cat) => (
            <div key={cat.id} id={cat.id} className="scroll-mt-32">
              {/* Category header */}
              <div className="flex items-center gap-3 mb-6 sm:mb-8">
                <div className="bg-[#13B9D5]/10 rounded-xl p-2.5 flex-shrink-0">
                  <CategoryIcon name={cat.icon} size={20} className="text-[#13B9D5]" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl md:text-2xl font-extrabold text-gray-900">
                    {cat.title}
                  </h2>
                  <p className="text-gray-400 text-xs sm:text-sm">
                    {cat.items.length} question{cat.items.length !== 1 ? 's' : ''}
                  </p>
                </div>
              </div>

              <FaqAccordion items={cat.items} categoryId={cat.id} />
            </div>
          ))}
        </div>
      </section>

      {/* ── Still have questions ── */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-gradient-to-r from-[#13B9D5]/10 to-[#64218F]/10 border border-[#13B9D5]/20 rounded-2xl p-7 sm:p-10 text-center">
            <div className="w-14 h-14 bg-[#25D366]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <MessageCircle size={26} className="text-[#25D366]" />
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mb-2">
              Still have a question?
            </h2>
            <p className="text-gray-600 text-sm sm:text-base mb-6 max-w-md mx-auto leading-relaxed">
              If you didn't find the answer you were looking for, send us a message on
              WhatsApp — we reply quickly and are happy to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
              <WhatsAppButton
                message={DEFAULT_WHATSAPP_MESSAGE}
                label="Ask on WhatsApp"
                size="lg"
                className="rounded-full shadow-lg w-full sm:w-auto"
              />
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border-2 border-[#13B9D5] text-[#13B9D5] hover:bg-[#13B9D5] hover:text-white px-7 py-3.5 rounded-full font-semibold text-base transition-all"
              >
                Contact Page
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Popular links ── */}
      <section className="py-10 sm:py-12 bg-gray-50 border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <p className="text-center text-xs sm:text-sm font-semibold text-gray-500 uppercase tracking-widest mb-6">
            Explore More
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {[
              { label: 'Our Services',  href: '/services',      icon: Globe        },
              { label: 'Destinations',  href: '/destinations',  icon: Globe        },
              { label: 'Visa Pricing',  href: '/services#visas', icon: FileText    },
              { label: 'Contact Us',    href: '/contact',       icon: MessageCircle },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex flex-col items-center gap-2 bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-sm hover:border-[#13B9D5]/30 hover:shadow-md transition-all group text-center"
              >
                <div className="bg-[#13B9D5]/10 rounded-xl p-2.5 group-hover:bg-[#13B9D5]/20 transition-colors">
                  <item.icon size={18} className="text-[#13B9D5]" />
                </div>
                <span className="text-gray-700 font-semibold text-xs sm:text-sm group-hover:text-[#13B9D5] transition-colors">
                  {item.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
