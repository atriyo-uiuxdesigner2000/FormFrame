import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FaqItem } from '../data/bodyShapes';

interface FaqSectionProps {
  title?: string;
  faqs: FaqItem[];
}

export const FaqSection: React.FC<FaqSectionProps> = ({
  title = 'Frequently Asked Questions',
  faqs,
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (faqs.length === 0) return null;

  return (
    <section
      aria-labelledby="faq-heading"
      className="bg-white border border-stone-200 rounded-2xl p-5 sm:p-8"
    >
      <h2
        id="faq-heading"
        className="font-serif text-2xl sm:text-3xl font-semibold text-[#18181B] mb-5"
      >
        {title}
      </h2>

      <div className="divide-y divide-stone-200">
        {faqs.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.question} className="py-4 first:pt-0 last:pb-0">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full flex items-center justify-between gap-4 text-left cursor-pointer py-1"
              >
                <span className="text-sm sm:text-base font-semibold text-[#18181B]">
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-stone-500 shrink-0 transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <p className="text-sm text-stone-600 mt-2 leading-relaxed pr-6">
                  {item.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
