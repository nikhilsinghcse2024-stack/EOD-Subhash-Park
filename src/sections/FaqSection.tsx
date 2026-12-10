import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { Section } from '../components/ui/Section';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(SITE_CONFIG.faqs[0]?.id ?? null);

  return (
    <Section
      id="faq"
      surface="cream"
      eyebrow="11 · FAQ"
      title="Common questions before you visit"
      subtitle="Helpful answers at a glance. Items marked as placeholders should be confirmed directly with the park."
    >
      <div className="max-w-3xl divide-y divide-[#12372A]/12 border-y border-[#12372A]/12">
        {SITE_CONFIG.faqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div key={faq.id} className="py-1">
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                aria-expanded={isOpen}
                className="w-full py-4.5 text-left flex items-center justify-between gap-4 cursor-pointer group"
              >
                <span className="font-display text-lg sm:text-xl font-medium text-[#12372A] group-hover:text-[#2A7F8E] transition-colors">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#2A7F8E] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div className="pb-5 pr-8 text-[16px] leading-relaxed text-[#4A3F35]">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Section>
  );
}
