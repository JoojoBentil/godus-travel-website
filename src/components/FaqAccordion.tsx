'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { FaqItem } from '@/data/faq';

interface FaqAccordionProps {
  items: FaqItem[];
  categoryId: string;
}

export default function FaqAccordion({ items, categoryId }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div
            key={`${categoryId}-${i}`}
            className={`bg-white rounded-2xl border transition-all duration-200 ${
              isOpen ? 'border-[#13B9D5] shadow-md' : 'border-gray-100 shadow-sm'
            }`}
          >
            <button
              onClick={() => toggle(i)}
              className="w-full flex items-start justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left"
              aria-expanded={isOpen}
            >
              <span className={`font-semibold text-sm sm:text-base leading-snug transition-colors ${isOpen ? 'text-[#13B9D5]' : 'text-gray-900'}`}>
                {item.question}
              </span>
              <span className={`flex-shrink-0 mt-0.5 w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                isOpen ? 'bg-[#13B9D5] text-white' : 'bg-gray-100 text-gray-500'
              }`}>
                {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </span>
            </button>

            {isOpen && (
              <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                <div className="border-t border-gray-100 pt-4">
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
