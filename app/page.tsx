import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import PromoVideo from '@/components/PromoVideo';
import {
  Globe, Shield, Clock, Users,
  Star, ArrowRight, MessageCircle, CheckCircle, HelpCircle,
} from 'lucide-react';
import Hero from '@/components/Hero';
import ServiceCard from '@/components/ServiceCard';
import DestinationCard from '@/components/DestinationCard';
import WhatsAppButton from '@/components/WhatsAppButton';
import { services } from '@/data/services';
import { destinations } from '@/data/destinations';
import { faqCategories } from '@/data/faq';
import { getWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Godus Travel And Tour | Your Journey Begins Here',
  description:
    'Godus Travel And Tour â€” premium travel experiences from Ghana. International tour packages and local tours within Ghana. Book via WhatsApp.',
  openGraph: {
    title: 'Godus Travel And Tour | Your Journey Begins Here',
    description: 'Premium travel agency in AD 287_7460, Kenyasi Bosore, Ghana, Off Antoa Road offering international and local tours.',
  },
};

const whyChooseUs = [
  { icon: Shield,        title: 'Trusted & Reliable',    description: 'We handle every detail of your journey with care and professionalism, so you can travel with complete peace of mind.' },
  { icon: Globe,         title: 'Global Destinations',   description: 'From Ghana\u2019s beautiful landscapes to world-famous international destinations \u2014 we open the door to anywhere.' },
  { icon: Users,         title: 'Personalised Service',  description: 'Every trip is tailored to your interests, budget, and travel style. We listen before we plan.' },
  { icon: Clock,         title: 'Seamless Planning',     description: 'Flights, hotels, transfers, guided tours, and visas \u2014 we coordinate everything so your journey is effortless.' },
  { icon: Star,          title: 'Memorable Experiences', description: 'We focus on creating experiences that go beyond sightseeing \u2014 authentic, meaningful, and unforgettable.' },
  { icon: MessageCircle, title: 'WhatsApp Booking',      description: 'Book, enquire, and plan your entire trip through a simple WhatsApp conversation \u2014 fast, easy, and direct.' },
];

const photoStrip = [
  { src: '/images/gallery/image2_polished_with_watermark.png', alt: 'Godus Travel And Tour experience' },
  { src: '/images/gallery/image4_polished_with_watermark.png', alt: 'Godus Travel And Tour destination' },
  { src: '/images/gallery/image6_polished_with_watermark.png', alt: 'Godus Travel And Tour travel highlight' },
  { src: '/images/gallery/image8_polished_with_watermark.png', alt: 'Godus Travel And Tour tour' },
];

export default function HomePage() {
  const featuredDestinations = destinations.slice(0, 3);
  const popularDestinations = destinations.slice(3, 6);

  return (
    <>
      {/* â”€â”€ Hero â”€â”€ */}
      <Hero showScroll />


      {/* Promotional Video */}
      <section className="py-14 sm:py-20 bg-gray-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-10">
            <p className="text-[#13B9D5] font-semibold text-xs sm:text-sm uppercase tracking-widest mb-3">
              Watch &amp; Discover
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-4 leading-tight">
              Experience the World with{' '}
              <span className="text-[#13B9D5]">Godus Travel</span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
              Discover exciting destinations, unforgettable experiences and travel opportunities with Godus Travel And Tour.
            </p>
          </div>
          <PromoVideo src="/videos/video.mp4" title="Godus Travel And Tour" />
          <div className="text-center mt-8">
            <a
              href={getWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm shadow-lg"
            >
              <MessageCircle size={16} /> Book Your Journey on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* â”€â”€ Company Introduction â”€â”€ */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div>
              <p className="text-[#13B9D5] font-semibold text-xs sm:text-sm uppercase tracking-widest mb-3">About Godus Travel</p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
                Your Premier Travel Partner
                <span className="block text-[#13B9D5]">in Ghana</span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4 text-sm sm:text-base">
                Based in AD 287_7460, Kenyasi Bosore, Ghana, Off Antoa Road, Godus Travel And Tour is dedicated to crafting
                exceptional travel experiences for every type of traveller. Whether you dream of
                exploring Ghana's rich cultural heritage or venturing to iconic destinations
                around the globe, we bring your journey to life.
              </p>
              <p className="text-gray-600 leading-relaxed mb-7 text-sm sm:text-base">
                We offer personalised international tour packages and expertly guided local tours
                within Ghana â€” all planned with professionalism, care, and passion for travel.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/about" className="btn-primary flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl font-semibold text-sm">
                  Learn About Us <ArrowRight size={15} />
                </Link>
                <WhatsAppButton message={DEFAULT_WHATSAPP_MESSAGE} label="Start Planning" size="md" className="rounded-xl" />
              </div>
            </div>

            <div className="relative mt-4 lg:mt-0">
              <div className="relative h-64 sm:h-80 md:h-96 rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/gallery/image3_polished_with_watermark.png"
                  alt="Godus Travel And Tour"
                  fill className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#64218F]/30 to-transparent" />
              </div>
              <div className="absolute -bottom-4 left-4 sm:-bottom-5 sm:-left-5 bg-white rounded-2xl shadow-xl p-3 sm:p-4 flex items-center gap-2 sm:gap-3">
                <div className="bg-[#13B9D5]/10 rounded-xl p-2">
                  <Globe size={18} className="text-[#13B9D5]" />
                </div>
                <div>
                  <p className="text-gray-900 font-bold text-xs sm:text-sm">International</p>
                  <p className="text-gray-500 text-xs">&amp; Local Tours</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* â”€â”€ Services â”€â”€ */}
      <section className="py-14 sm:py-20 wave-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-[#13B9D5] font-semibold text-xs sm:text-sm uppercase tracking-widest mb-3">What We Offer</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-3 section-heading">Our Travel Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base mt-4">
              From international adventures to discovering Ghana's hidden gems, we have a service designed for every traveller.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} variant="featured" />
            ))}
          </div>
          <div className="text-center mt-8 sm:mt-10">
            <Link href="/services" className="inline-flex items-center gap-2 btn-secondary px-7 py-3 rounded-full font-semibold text-sm">
              View All Services <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* â”€â”€ Destinations â”€â”€ */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-[#13B9D5] font-semibold text-xs sm:text-sm uppercase tracking-widest mb-3">Explore The World</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-3 section-heading">Popular Destinations</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base mt-4">
              From the vibrant cities of West Africa to iconic international landmarks â€” your next adventure is waiting.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {featuredDestinations.map((d) => (
              <DestinationCard key={d.id} destination={d} />
            ))}
          </div>
          {popularDestinations.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 mt-4 sm:mt-6">
              {popularDestinations.map((d) => (
                <DestinationCard key={d.id} destination={d} variant="compact" />
              ))}
            </div>
          )}
          <div className="text-center mt-8 sm:mt-10">
            <Link href="/destinations" className="inline-flex items-center gap-2 btn-primary px-7 py-3 rounded-full font-semibold text-sm">
              See All Destinations <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* â”€â”€ Why Choose Godus â”€â”€ */}
      <section className="py-14 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-[#13B9D5] font-semibold text-xs sm:text-sm uppercase tracking-widest mb-3">Why Travel With Us</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-3 section-heading">Why Choose Godus</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base mt-4">
              We are more than a travel agency â€” we are your dedicated journey partner from the first enquiry to your safe return home.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {whyChooseUs.map((item) => (
              <div key={item.title} className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100 card-hover">
                <div className="bg-[#13B9D5]/10 w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center mb-3 sm:mb-4">
                  <item.icon size={20} className="text-[#13B9D5]" />
                </div>
                <h3 className="text-gray-900 font-bold text-sm sm:text-base mb-2">{item.title}</h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* â”€â”€ FAQ Teaser â”€â”€ */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-[#13B9D5] font-semibold text-xs sm:text-sm uppercase tracking-widest mb-3">Quick Answers</p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-4 leading-tight">Common Questions</h2>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6">
                From booking and visa processing to car importation and real estate â€” find quick answers to our most frequently asked questions.
              </p>
              <Link href="/faq" className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm">
                <HelpCircle size={16} /> View All FAQs <ArrowRight size={15} />
              </Link>
            </div>
            <div className="space-y-3">
              {faqCategories.flatMap((c) => c.items).slice(0, 4).map((item) => (
                <Link key={item.question} href="/faq"
                  className="flex items-start gap-3 bg-gray-50 hover:bg-[#13B9D5]/5 border border-gray-100 hover:border-[#13B9D5]/20 rounded-xl p-4 transition-all group">
                  <div className="bg-[#13B9D5]/10 rounded-lg p-1.5 flex-shrink-0 mt-0.5">
                    <HelpCircle size={13} className="text-[#13B9D5]" />
                  </div>
                  <span className="text-gray-700 group-hover:text-[#13B9D5] text-sm font-medium leading-snug transition-colors">
                    {item.question}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* â”€â”€ Photo Strip â”€â”€ */}
      <section className="py-12 sm:py-16 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-7 sm:mb-10">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-gray-900 mb-2">Travel the World with Us</h2>
            <p className="text-gray-500 text-xs sm:text-sm">Beautiful destinations, extraordinary memories.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3">
            {photoStrip.map(({ src, alt }, i) => (
              <div key={i} className="relative rounded-xl sm:rounded-2xl overflow-hidden img-zoom h-36 sm:h-48 md:h-52">
                <Image src={src} alt={alt} fill className="object-cover object-top" sizes="(max-width: 768px) 50vw, 25vw" />
              </div>
            ))}
          </div>
          <div className="text-center mt-6 sm:mt-8">
            <Link href="/gallery" className="inline-flex items-center gap-1.5 text-[#13B9D5] font-semibold text-sm hover:underline">
              View Full Gallery <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* â”€â”€ CTA â”€â”€ */}
      <section className="relative py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/gallery/image7_polished_with_watermark.png"
            alt="Godus Travel And Tour â€” book your journey"
            fill className="object-cover" sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#13B9D5]/90 to-[#64218F]/80" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-4 leading-tight">
            Ready to Start Your Adventure?
          </h2>
          <p className="text-white/90 text-sm sm:text-lg mb-7 sm:mb-8 leading-relaxed">
            Contact Godus Travel And Tour on WhatsApp today. Tell us your dream destination and we'll handle everything from there.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
            <a href={getWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)} target="_blank" rel="noopener noreferrer"
              className="btn-whatsapp w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full font-bold text-base shadow-xl">
              <MessageCircle size={20} /> Book Now on WhatsApp
            </a>
            <Link href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 border border-white/30 text-white px-7 py-4 rounded-full font-semibold text-base transition-all">
              Get In Touch
            </Link>
          </div>
          <div className="mt-7 flex flex-wrap justify-center gap-4 sm:gap-6 text-white/80 text-xs sm:text-sm">
            {['No booking fees', 'WhatsApp support', 'Personalised itineraries'].map((p) => (
              <div key={p} className="flex items-center gap-1.5">
                <CheckCircle size={14} className="text-[#F5D51B]" /> {p}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
