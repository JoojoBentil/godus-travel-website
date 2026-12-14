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
              Your trusted travel partner in Ghana. We craft unforgettable journeys — from the vibrant landscapes of West Africa to the world&apos;s most iconic destinations.
            </p>
            <p className="text-[#F5D51B] text-sm font-semibold italic">
              &ldquo;Your Journey Begins Here&rdquo;
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-5">
              <a
                href="https://www.facebook.com/profile.php?id=61597407920376"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Godus Travel And Tour on Facebook"
                className="bg-[#1877F2]/15 hover:bg-[#1877F2] text-[#1877F2] hover:text-white w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a
                href="https://www.instagram.com/godustravelandtouragency848/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Godus Travel And Tour on Instagram"
                className="bg-[#E1306C]/15 hover:bg-gradient-to-br hover:from-[#f09433] hover:via-[#e6683c] hover:via-[#dc2743] hover:via-[#cc2366] hover:to-[#bc1888] text-[#E1306C] hover:text-white w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@GODUSTRAVELANDTOURAGENCY"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Godus Travel And Tour on YouTube"
                className="bg-[#FF0000]/15 hover:bg-[#FF0000] text-[#FF0000] hover:text-white w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>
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
                    AD 287_7460<br />
                    Kenyasi Bosore, Ghana<br />
                    Off Antoa Road
                  </span>
                </div>
              </li>
              <li>
                <div className="flex items-start gap-3 text-gray-400 text-sm">
                  <Globe size={15} className="text-[#13B9D5] mt-0.5 flex-shrink-0" />
                  <span>Ashanti Region, Ghana</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-sm text-center md:text-left">
            &copy; <FooterYear /> Godus Travel And Tour. All rights reserved.
          </p>
          <p className="text-gray-400 text-xs text-center">
            Created by{' '}
            <a
              href="mailto:bentilowususamuel@gmail.com"
              className="text-[#13B9D5] font-medium hover:underline transition-colors"
            >
              JBen IT Consultant
            </a>
          </p>
          <p className="text-gray-600 text-xs text-center md:text-right">
            AD 287_7460, Kenyasi Bosore, Ghana, Off Antoa Road
          </p>
        </div>
      </div>
    </footer>
  );
}





