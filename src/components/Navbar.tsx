'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, MessageCircle, ChevronDown } from 'lucide-react';
import { getWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from '@/lib/whatsapp';

// Primary nav — always visible on desktop
const primaryNav = [
  { label: 'Home',         href: '/'            },
  { label: 'About',        href: '/about'        },
  { label: 'Services',     href: '/services'     },
  { label: 'Destinations', href: '/destinations' },
  { label: 'Packages',     href: '/packages'     },
  { label: 'Gallery',      href: '/gallery'      },
];

// Secondary nav — hidden in "More" dropdown on desktop
const secondaryNav = [
  { label: 'Travel Guide',   href: '/travel-guide'    },
  { label: 'Reviews',        href: '/reviews'          },
  { label: 'FAQ',            href: '/faq'              },
  { label: 'Plan Your Trip', href: '/plan-your-trip'   },
  { label: 'Contact Us',     href: '/contact'          },
];

const allNav = [...primaryNav, ...secondaryNav];

export default function Navbar() {
  const [menuOpen, setMenuOpen]     = useState(false);
  const [moreOpen, setMoreOpen]     = useState(false);
  const [scrolled, setScrolled]     = useState(false);
  const pathname  = usePathname();
  const moreRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setMenuOpen(false); setMoreOpen(false); }, [pathname]);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  // Close "More" dropdown when clicking outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  const secondaryIsActive = secondaryNav.some((i) => isActive(i.href));

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'bg-white/98 backdrop-blur-md shadow-lg'
          : 'bg-white/92 backdrop-blur-sm shadow-sm'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* ── Logo ── */}
          <Link href="/" className="flex items-center gap-2.5 flex-shrink-0 min-w-0">
            <div className="relative w-10 h-10 md:w-11 md:h-11 flex-shrink-0">
              <Image src="/images/logo.jpeg" alt="Godus Travel And Tour" fill className="object-contain" priority />
            </div>
            <div className="hidden sm:block min-w-0">
              <p className="font-bold text-sm md:text-base leading-tight text-gray-900">Godus Travel</p>
              <p className="text-xs text-[#13B9D5] font-medium leading-tight">And Tour</p>
            </div>
          </Link>

          {/* ── Desktop nav ── */}
          <div className="hidden lg:flex items-center gap-0.5">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-2.5 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                  isActive(item.href)
                    ? 'text-[#13B9D5] bg-[#13B9D5]/10'
                    : 'text-gray-700 hover:text-[#13B9D5] hover:bg-gray-50'
                }`}
              >
                {item.label}
              </Link>
            ))}

            {/* ── More dropdown ── */}
            <div ref={moreRef} className="relative">
              <button
                onClick={() => setMoreOpen(!moreOpen)}
                className={`flex items-center gap-1 px-2.5 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                  secondaryIsActive || moreOpen
                    ? 'text-[#13B9D5] bg-[#13B9D5]/10'
                    : 'text-gray-700 hover:text-[#13B9D5] hover:bg-gray-50'
                }`}
              >
                More
                <ChevronDown size={14} className={`transition-transform duration-200 ${moreOpen ? 'rotate-180' : ''}`} />
              </button>

              {moreOpen && (
                <div className="absolute top-full right-0 mt-2 w-44 bg-white rounded-xl shadow-xl border border-gray-100 py-1.5 z-50">
                  {secondaryNav.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center px-4 py-2.5 text-sm font-medium transition-colors ${
                        isActive(item.href)
                          ? 'text-[#13B9D5] bg-[#13B9D5]/5'
                          : 'text-gray-700 hover:text-[#13B9D5] hover:bg-gray-50'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* ── Right: Book Now + hamburger ── */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <a
              href={getWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
              target="_blank" rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 btn-whatsapp px-3 md:px-4 py-2 rounded-full text-sm font-semibold shadow-md whitespace-nowrap"
            >
              <MessageCircle size={15} />
              <span>Book Now</span>
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* ── Mobile drawer ── */}
        {menuOpen && (
          <div className="lg:hidden nav-mobile-open border-t border-gray-100 pb-4 max-h-[80vh] overflow-y-auto">
            <div className="pt-2 flex flex-col">
              {allNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-4 py-3.5 text-base font-medium transition-all border-b border-gray-50 last:border-0 ${
                    isActive(item.href)
                      ? 'text-[#13B9D5] bg-[#13B9D5]/5'
                      : 'text-gray-800 hover:text-[#13B9D5] hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="px-4 pt-4">
                <a
                  href={getWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
                  target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 btn-whatsapp w-full py-3.5 rounded-xl text-base font-semibold shadow-md"
                >
                  <MessageCircle size={18} /> Book Now on WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
