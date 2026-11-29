import Link from 'next/link';
import Image from 'next/image';
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Globe,
} from 'lucide-react';
import { getWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from '@/lib/whatsapp';
import FooterYear from './FooterYear';

const quickLinks = [
  { label: 'Home',           href: '/'               },
  { label: 'About Us',       href: '/about'           },
  { label: 'Services',       href: '/services'        },
  { label: 'Destinations',   href: '/destinations'    },
  { label: 'Packages',       href: '/packages'        },
  { label: 'Plan Your Trip', href: '/plan-your-trip'  },
  { label: 'Gallery',        href: '/gallery'         },
  { label: 'Travel Guide',   href: '/travel-guide'    },
  { label: 'Reviews',        href: '/reviews'         },
  { label: 'FAQ',            href: '/faq'             },
  { label: 'Contact Us',     href: '/contact'         },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-white/10 p-1">
                <Image
                  src="/images/logo.jpeg"
                  alt="Godus Travel And Tour Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <p className="font-bold text-lg leading-tight text-white">
                  Godus Travel
                </p>
                <p className="text-xs text-[#13B9D5] font-medium">And Tour</p>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Your trusted travel partner in Ghana. We craft unforgettable
              journeys â€” from the vibrant landscapes of West Africa to the
              world's most iconic destinations.
            </p>
            <p className="text-[#F5D51B] text-sm font-semibold italic">
              "Your Journey Begins Here"
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 pb-2 border-b border-gray-700">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 text-sm hover:text-[#13B9D5] transition-colors flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#13B9D5] flex-shrink-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 pb-2 border-b border-gray-700">
              Our Services
            </h3>
            <ul className="space-y-2">
              {[
                'International Tour Packages',
                'Local Tours Within Ghana',
                'Travel Documents & Registrations',
                'Real Estate Services',
                'Car Importation & Sales',
                'Visa Processing',
              ].map((service) => (
                <li key={service}>
                  <Link
                    href="/services"
                    className="text-gray-400 text-sm hover:text-[#13B9D5] transition-colors flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#64218F] flex-shrink-0" />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 pb-2 border-b border-gray-700">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+233247301062"
                  className="flex items-start gap-3 text-gray-400 text-sm hover:text-[#13B9D5] transition-colors"
                >
                  <Phone size={15} className="text-[#13B9D5] mt-0.5 flex-shrink-0" />
                  <span>+233 247 301 062</span>
                </a>
              </li>
              <li>
                <a
                  href={getWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-gray-400 text-sm hover:text-[#25D366] transition-colors"
                >
                  <MessageCircle size={15} className="text-[#25D366] mt-0.5 flex-shrink-0" />
                  <span>+233 59 325 3001 (WhatsApp)</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:godustravelandtouragency848@gmail.com"
                  className="flex items-start gap-3 text-gray-400 text-sm hover:text-[#13B9D5] transition-colors"
                >
                  <Mail size={15} className="text-[#13B9D5] mt-0.5 flex-shrink-0" />
                  <span>godustravelandtouragency848@gmail.com</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-gray-400 text-sm">
                  <MapPin size={15} className="text-[#13B9D5] mt-0.5 flex-shrink-0" />
                  <span>
                    Kenyasi Bosore, Ghana
                    <br />
                    <span className="text-xs text-gray-500">GPS: 287-7460</span>
                  </span>
                </div>
              </li>
              <li>
                <div className="flex items-start gap-3 text-gray-400 text-sm">
                  <Globe size={15} className="text-[#13B9D5] mt-0.5 flex-shrink-0" />
                  <span>Kenyasi Bosore, Ashanti, Ghana</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-sm text-center sm:text-left">
            &copy; <FooterYear /> Godus Travel And Tour. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Kenyasi Bosore, Ghana &mdash; GPS: 287-7460
          </p>
        </div>
      </div>
    </footer>
  );
}



