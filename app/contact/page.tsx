import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, Mail, MapPin, MessageCircle, Clock, ExternalLink } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import WhatsAppButton from '@/components/WhatsAppButton';
import { getWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Contact Godus Travel And Tour in Kenyasi Bosore, Ghana. Call +233 247 301 062, WhatsApp +233 59 325 3001, or email godustravelandtouragency848@gmail.com.',
  openGraph: {
    title: 'Contact Us | Godus Travel And Tour',
    description: 'Get in touch with Godus Travel And Tour. Phone, WhatsApp, email, and location details.',
  },
};

const contactInfo = [
  { icon: Phone,         label: 'Phone',     value: '+233 247 301 062',      href: 'tel:+233247301062',                       color: 'bg-[#13B9D5]/10 text-[#13B9D5]', description: 'Call us directly',         external: false },
  { icon: MessageCircle, label: 'WhatsApp',  value: '+233 59 325 3001',      href: getWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE),  color: 'bg-[#25D366]/10 text-[#25D366]', description: 'Primary booking channel',  external: true  },
  { icon: Mail,          label: 'Email',     value: 'godustravelandtouragency848@gmail.com',href: 'mailto:godustravelandtouragency848@gmail.com',           color: 'bg-[#64218F]/10 text-[#64218F]', description: 'Send us an email',         external: false },
  { icon: MapPin,        label: 'Location',  value: 'Kenyasi Bosore, Ghana', href: 'https://maps.google.com/?q=Kenyasi+Bosore+Ghana', color: 'bg-[#F5D51B]/20 text-[#b89900]', description: 'GPS: 287-7460', external: true },
];

export default function ContactPage() {
  return (
    <>
      {/* â”€â”€ Hero â”€â”€ */}
      <section className="relative py-20 sm:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/images/gallery/image6_polished_with_watermark.png" alt="Contact Godus Travel And Tour" fill className="object-cover object-top" priority sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/85 to-[#13B9D5]/50" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[#F5D51B] font-semibold text-xs sm:text-sm uppercase tracking-widest mb-3">Get In Touch</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4 sm:mb-5 leading-tight">Contact Us</h1>
          <p className="text-white/85 text-sm sm:text-lg leading-relaxed max-w-2xl mx-auto mb-7">
            Ready to start planning? Have a question? Reach Godus Travel And Tour through any of the channels below.
          </p>
          <Link
            href="/plan-your-trip"
            className="inline-flex items-center gap-2 bg-[#F5D51B] hover:bg-yellow-400 text-gray-900 font-bold px-7 py-3.5 rounded-full text-sm sm:text-base transition-all shadow-xl"
          >
            ✈️ Plan Your Trip — Free Quote
          </Link>
        </div>
      </section>

      {/* â”€â”€ WhatsApp bar â”€â”€ */}
      <div className="bg-[#25D366] py-4 sm:py-5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-center sm:text-left">
          <div className="text-white">
            <p className="font-bold text-sm sm:text-base">WhatsApp is our primary booking channel</p>
            <p className="text-white/85 text-xs sm:text-sm">The fastest way to plan your trip</p>
          </div>
          <a
            href={getWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
            target="_blank" rel="noopener noreferrer"
            className="flex-shrink-0 bg-white text-[#25D366] font-bold px-6 py-2.5 rounded-full text-sm flex items-center gap-2 hover:bg-gray-50 transition-colors shadow-md"
          >
            <MessageCircle size={15} /> Open WhatsApp Now
          </a>
        </div>
      </div>

      {/* â”€â”€ Contact cards â”€â”€ */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-10">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-gray-900 section-heading mb-3">Ways to Reach Us</h2>
            <p className="text-gray-500 text-xs sm:text-sm max-w-lg mx-auto mt-4">Choose the contact method that works best for you.</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {contactInfo.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className="bg-white rounded-2xl shadow-md border border-gray-100 p-4 sm:p-6 card-hover group text-center block"
              >
                <div className={`w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 ${item.color}`}>
                  <item.icon size={20} />
                </div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">{item.label}</p>
                <p className="font-bold text-gray-900 text-xs sm:text-sm mb-1 group-hover:text-[#13B9D5] transition-colors leading-snug break-all">
                  {item.value}
                </p>
                <p className="text-xs text-gray-400 hidden sm:block">{item.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* â”€â”€ Sidebar + Form â”€â”€ */}
      <section className="py-12 sm:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10">

            {/* Sidebar â€” rendered after form on mobile, before on desktop */}
            <div className="lg:col-span-2 space-y-5 order-2 lg:order-1">

              {/* Business Hours */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-[#13B9D5]/10 rounded-xl p-2 flex-shrink-0">
                    <Clock size={17} className="text-[#13B9D5]" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm sm:text-base">Business Hours</h3>
                </div>
                <div className="space-y-2">
                  {[
                    { days: 'Monday â€“ Friday', hours: '8:00 AM â€“ 6:00 PM' },
                    { days: 'Saturday',         hours: '9:00 AM â€“ 4:00 PM' },
                    { days: 'Sunday',            hours: 'WhatsApp only'     },
                  ].map(({ days, hours }) => (
                    <div key={days} className="flex justify-between text-xs sm:text-sm">
                      <span className="text-gray-600">{days}</span>
                      <span className="text-gray-900 font-medium">{hours}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-500 bg-[#13B9D5]/5 rounded-xl px-3 py-2 mt-4">
                  âœï¸ Update these hours once confirmed.
                </p>
              </div>

              {/* Quick WhatsApp */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-6">
                <h3 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">Quick Contact</h3>
                <p className="text-gray-600 text-xs sm:text-sm mb-4 leading-relaxed">
                  The fastest way to reach us is on WhatsApp. We respond promptly to all messages.
                </p>
                <WhatsAppButton message={DEFAULT_WHATSAPP_MESSAGE} label="Chat on WhatsApp" size="md" className="w-full justify-center rounded-xl" />
              </div>

              {/* Address */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-[#64218F]/10 rounded-xl p-2 flex-shrink-0">
                    <MapPin size={17} className="text-[#64218F]" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm sm:text-base">Our Location</h3>
                </div>
                <address className="not-italic text-xs sm:text-sm text-gray-600 leading-relaxed space-y-1">
                  <p className="font-semibold text-gray-900">Godus Travel And Tour</p>
                  <p>Kenyasi Bosore</p>
                  <p>Ashanti Region, Ghana</p>
                  <p className="text-xs text-gray-400 mt-1">GPS: 287-7460</p>
                </address>
                <a
                  href="https://maps.google.com/?q=Kenyasi+Bosore+Ghana"
                  target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#13B9D5] text-xs sm:text-sm font-medium mt-3 hover:underline"
                >
                  <ExternalLink size={13} /> View on Google Maps
                </a>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3 order-1 lg:order-2">
              <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 sm:p-8">
                <div className="mb-5 sm:mb-6">
                  <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mb-1 sm:mb-2">Send an Enquiry</h2>
                  <p className="text-gray-500 text-xs sm:text-sm">
                    Fill in your details. When you submit, your message opens in WhatsApp pre-filled and ready to send.
                  </p>
                </div>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* â”€â”€ Map â”€â”€ */}
      <section className="py-8 sm:py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-5 text-center">Find Us on the Map</h2>
          <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-200 h-56 sm:h-72">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127400.11220437!2d-2.2767!3d7.1900!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdb95c76b3bef9b%3A0xa2e1cf52f27c7cae!2sKenyasi%2C%20Ghana!5e0!3m2!1sen!2sgh!4v1700000000000"
              width="100%" height="100%"
              style={{ border: 0 }}
              allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Godus Travel And Tour location â€” Kenyasi Bosore, Ghana"
            />
          </div>
          <p className="text-center text-xs text-gray-400 mt-2">
            Kenyasi Bosore, Ashanti Region, Ghana &bull; GPS: 287-7460
          </p>
        </div>
      </section>
    </>
  );
}



