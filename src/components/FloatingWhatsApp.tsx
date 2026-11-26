'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { getWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from '@/lib/whatsapp';

export default function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);
  const [tooltipOpen, setTooltipOpen] = useState(false);
  const [tooltipDismissed, setTooltipDismissed] = useState(false);

  // Show button after user scrolls 300px
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Auto-show tooltip once after 4 seconds, only on first visit
  useEffect(() => {
    if (tooltipDismissed) return;
    const timer = setTimeout(() => {
      setTooltipOpen(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, [tooltipDismissed]);

  const dismiss = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setTooltipOpen(false);
    setTooltipDismissed(true);
  };

  return (
    <div
      className={`fixed bottom-6 right-5 sm:bottom-8 sm:right-7 z-40 flex flex-col items-end gap-3 transition-all duration-500 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6 pointer-events-none'
      }`}
      aria-label="Contact us on WhatsApp"
    >
      {/* Tooltip bubble */}
      {tooltipOpen && (
        <div className="relative bg-white rounded-2xl shadow-xl border border-gray-100 px-4 py-3 mr-1 max-w-[220px] animate-fade-in">
          {/* Tail */}
          <div className="absolute -bottom-2 right-5 w-4 h-4 bg-white border-r border-b border-gray-100 rotate-45" />

          {/* Dismiss X */}
          <button
            onClick={dismiss}
            className="absolute -top-2 -right-2 bg-gray-100 hover:bg-gray-200 rounded-full p-0.5 transition-colors"
            aria-label="Dismiss"
          >
            <X size={12} className="text-gray-500" />
          </button>

          <p className="text-gray-900 font-semibold text-xs leading-snug">
            Chat with us on WhatsApp!
          </p>
          <p className="text-gray-500 text-xs mt-0.5 leading-snug">
            Book a trip, ask about visas, or get a quote — we reply fast.
          </p>
        </div>
      )}

      {/* Button */}
      <a
        href={getWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => { setTooltipOpen(false); setTooltipDismissed(true); }}
        className="group relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95"
        style={{ backgroundColor: '#25D366' }}
        aria-label="Chat on WhatsApp"
      >
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 animate-ping" />

        {/* WhatsApp SVG icon — official shape */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 48 48"
          className="w-7 h-7 sm:w-8 sm:h-8 relative z-10 fill-white"
          aria-hidden="true"
        >
          <path d="M24 4C13 4 4 13 4 24c0 3.6 1 7 2.7 10L4 44l10.3-2.7C17.1 43 20.5 44 24 44c11 0 20-9 20-20S35 4 24 4zm0 36c-3.1 0-6.1-.8-8.7-2.4l-.6-.4-6.1 1.6 1.6-5.9-.4-.6C8.8 30.1 8 27.1 8 24c0-8.8 7.2-16 16-16s16 7.2 16 16-7.2 16-16 16zm8.7-11.8c-.5-.2-2.8-1.4-3.2-1.5-.4-.2-.7-.2-1 .2-.3.4-1.2 1.5-1.4 1.8-.3.3-.5.3-1 .1-.5-.2-2-.7-3.8-2.3-1.4-1.2-2.4-2.8-2.6-3.2-.3-.5 0-.7.2-1 .2-.2.5-.5.7-.8.2-.3.3-.5.4-.8.2-.3.1-.6 0-.8-.1-.2-1-2.5-1.4-3.4-.4-.9-.7-.8-1-.8h-.8c-.3 0-.8.1-1.2.6-.4.5-1.6 1.6-1.6 3.8s1.6 4.4 1.9 4.7c.2.3 3.2 4.9 7.7 6.9 1.1.5 1.9.7 2.6.9 1.1.3 2.1.3 2.9.2.9-.1 2.8-1.1 3.2-2.2.4-1.1.4-2 .3-2.2-.2-.3-.5-.4-1-.6z" />
        </svg>
      </a>
    </div>
  );
}
