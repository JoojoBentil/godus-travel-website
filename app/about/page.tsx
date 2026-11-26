import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Target, Eye, Heart, Globe, Users, Shield, CheckCircle, ArrowRight, MessageCircle } from 'lucide-react';
import WhatsAppButton from '@/components/WhatsAppButton';
import { DEFAULT_WHATSAPP_MESSAGE } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Godus Travel And Tour — a premier travel agency based in Kenyasi Bosore, Ghana. Our mission, vision, values, and why travellers choose us.',
  openGraph: {
    title: 'About Us | Godus Travel And Tour',
    description: 'Godus Travel And Tour — your trusted partner for international and local tours from Ghana.',
  },
};

const values = [
  { icon: Heart,         title: 'Passion for Travel',  description: 'We genuinely love travel and that passion drives every itinerary we create.',          color: 'bg-[#C2185B]/10 text-[#C2185B]' },
  { icon: Shield,        title: 'Integrity',            description: 'Honest, transparent service with no hidden fees and no broken promises.',               color: 'bg-[#13B9D5]/10 text-[#13B9D5]' },
  { icon: Users,         title: 'Client-First',         description: 'Your needs, preferences, and budget guide every decision we make.',                     color: 'bg-[#64218F]/10 text-[#64218F]' },
  { icon: Globe,         title: 'Cultural Respect',     description: 'We approach every destination with deep respect for local cultures and environments.',  color: 'bg-[#F5D51B]/20 text-[#b89900]'  },
  { icon: CheckCircle,   title: 'Excellence',           description: 'We hold ourselves to the highest standards in every aspect of our service.',           color: 'bg-green-50 text-green-600'       },
  { icon: MessageCircle, title: 'Accessibility',        description: 'We make great travel accessible to Ghanaians through simple WhatsApp booking.',        color: 'bg-[#25D366]/10 text-[#25D366]'  },
];

const whyUs = [
  'Personalised itineraries tailored to your interests and budget',
  'Expert knowledge of both Ghanaian and international destinations',
  'Seamless end-to-end travel coordination',
  'Simple WhatsApp booking — no complex forms or systems',
  'Responsive customer support throughout your journey',
  'Commitment to making travel accessible for every Ghanaian',
];

export default function AboutPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative py-20 sm:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="https://images.unsplash.com/photo-1529963183134-61a90db47eaf?w=1600&q=80" alt="About Godus Travel" fill className="object-cover" priority sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 to-[#64218F]/60" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[#13B9D5] font-semibold text-xs sm:text-sm uppercase tracking-widest mb-3">Our Story</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4 sm:mb-5 leading-tight">
            About Godus Travel And Tour
          </h1>
          <p className="text-white/85 text-sm sm:text-lg leading-relaxed max-w-2xl mx-auto">
            A travel agency born from a love of exploration and a desire to make exceptional travel accessible to every Ghanaian.
          </p>
        </div>
      </section>

      {/* ── Company Intro ── */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div>
              <p className="text-[#13B9D5] font-semibold text-xs sm:text-sm uppercase tracking-widest mb-3">Who We Are</p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 sm:mb-5 leading-tight">
                Your Trusted Journey Partner
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4 text-sm sm:text-base">
                Godus Travel And Tour is a premier travel agency headquartered in Kenyasi Bosore, Ghana. We are dedicated to crafting exceptional travel experiences that inspire, enrich, and create lasting memories for our clients.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4 text-sm sm:text-base">
                Whether you are a first-time traveller eager to explore beyond Ghana's borders, or an experienced adventurer seeking a perfectly organised journey, we are your trusted partner from the first enquiry to your safe return home.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6 sm:mb-8 text-sm sm:text-base">
                We specialise in both international tour packages and local tours within Ghana, offering carefully curated itineraries that balance comfort, culture, adventure, and value.
              </p>
              <div className="bg-[#13B9D5]/5 border border-[#13B9D5]/20 rounded-xl p-4 mb-5 sm:mb-6">
                <p className="text-xs sm:text-sm text-[#0a8fa6] font-medium">
                  📝 <strong>Update note:</strong> Replace this section with your company's full history and founding story once available.
                </p>
              </div>
              <WhatsAppButton message={DEFAULT_WHATSAPP_MESSAGE} label="Talk to Us on WhatsApp" size="md" className="rounded-xl" />
            </div>

            {/* 2×2 photo grid */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-6 lg:mt-0">
              {[
                { src: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&q=80', alt: 'Mountain adventure', offset: false },
                { src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80', alt: 'Tropical beach',     offset: true  },
                { src: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80', alt: 'Dubai skyline',      offset: false },
                { src: 'https://images.unsplash.com/photo-1529963183134-61a90db47eaf?w=600&q=80', alt: 'Cape Coast Ghana',   offset: true  },
              ].map(({ src, alt, offset }) => (
                <div key={alt} className={`relative h-40 sm:h-52 md:h-56 rounded-xl sm:rounded-2xl overflow-hidden shadow-lg ${offset ? 'mt-5 sm:mt-8' : ''}`}>
                  <Image src={src} alt={alt} fill className="object-cover" sizes="(max-width: 1024px) 50vw, 25vw" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Mission & Vision ── */}
      <section className="py-14 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-[#13B9D5] font-semibold text-xs sm:text-sm uppercase tracking-widest mb-3">What Drives Us</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 section-heading">Our Mission &amp; Vision</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
            {/* Mission */}
            <div className="bg-white rounded-2xl shadow-md p-6 sm:p-8 border border-gray-100">
              <div className="bg-[#13B9D5]/10 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center mb-4 sm:mb-5">
                <Target size={24} className="text-[#13B9D5]" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed mb-4 text-sm sm:text-base">
                To provide exceptional, personalised travel experiences that connect Ghanaians with the beauty of their own country and the wider world — with professionalism, care, and a genuine love of travel.
              </p>
              <p className="text-xs text-[#0a8fa6] bg-[#13B9D5]/5 rounded-lg px-3 py-2 border border-[#13B9D5]/15">
                ✏️ Update with your official mission statement.
              </p>
            </div>
            {/* Vision */}
            <div className="bg-white rounded-2xl shadow-md p-6 sm:p-8 border border-gray-100">
              <div className="bg-[#64218F]/10 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center mb-4 sm:mb-5">
                <Eye size={24} className="text-[#64218F]" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed mb-4 text-sm sm:text-base">
                To become Ghana's most trusted and celebrated travel agency — known for transforming travel aspirations into reality and inspiring a generation of confident, curious Ghanaian travellers.
              </p>
              <p className="text-xs text-[#64218F]/80 bg-[#64218F]/5 rounded-lg px-3 py-2 border border-[#64218F]/15">
                ✏️ Update with your official vision statement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-[#13B9D5] font-semibold text-xs sm:text-sm uppercase tracking-widest mb-3">What We Believe</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-3 section-heading">Our Values</h2>
            <p className="text-gray-600 max-w-xl mx-auto text-sm sm:text-base mt-4">
              These principles guide every trip we plan and every interaction we have with our clients.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-gray-50 rounded-2xl p-5 sm:p-6 border border-gray-100 card-hover">
                <div className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center mb-3 sm:mb-4 ${v.color}`}>
                  <v.icon size={20} />
                </div>
                <h3 className="text-gray-900 font-bold text-sm sm:text-base mb-2">{v.title}</h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="py-14 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden shadow-2xl">
                <Image src="https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80" alt="Happy travellers on a guided tour" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#13B9D5]/30 to-transparent" />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <p className="text-[#13B9D5] font-semibold text-xs sm:text-sm uppercase tracking-widest mb-3">Our Promise</p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 sm:mb-5 leading-tight">
                Why Travellers Choose Godus
              </h2>
              <p className="text-gray-600 leading-relaxed mb-5 text-sm sm:text-base">
                We are not just selling tours — we are building lasting relationships with travellers who trust us to handle one of life's most exciting activities: travel.
              </p>
              <ul className="space-y-3 mb-7 sm:mb-8">
                {whyUs.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <CheckCircle size={16} className="text-[#13B9D5] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-xs sm:text-sm">{p}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <Link href="/services" className="btn-primary flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl font-semibold text-sm">
                  View Our Services <ArrowRight size={15} />
                </Link>
                <WhatsAppButton message={DEFAULT_WHATSAPP_MESSAGE} label="Contact Us" size="md" className="rounded-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-14 sm:py-16 bg-gradient-to-r from-[#13B9D5] to-[#64218F]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3 sm:mb-4">Ready to Travel with Us?</h2>
          <p className="text-white/90 mb-6 sm:mb-8 text-sm sm:text-base">Message us on WhatsApp and let's start planning your dream journey today.</p>
          <WhatsAppButton message={DEFAULT_WHATSAPP_MESSAGE} label="Book on WhatsApp" size="lg" className="rounded-full shadow-xl mx-auto" />
        </div>
      </section>
    </>
  );
}
