import React from 'react';
import { Check, Info } from 'lucide-react';
import { PricingCardItem, SITE_CONFIG } from '../data/site';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { trackEvent } from '../lib/analytics';

interface PricingSectionProps {
  onEnquire: (type: PricingCardItem['enquiryType']) => void;
}

export function PricingSection({ onEnquire }: PricingSectionProps) {
  return (
    <Section
      id="tickets"
      surface="sage"
      eyebrow="05 · Tickets & Prices"
      title="Simple counter tickets & group enquiries"
      subtitle="Entry and boating are ticketed at the park counters. Exact current fares below are placeholders — please confirm rates directly with the park before visiting."
    >
      <div className="mb-8 rounded-2xl bg-[#FFFDF7] border border-[#F0B43C]/60 px-5 py-4 flex items-start gap-3">
        <Info className="w-5 h-5 text-[#12372A] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-sm sm:text-[15px] text-[#12372A] font-medium">
          Prices are indicative placeholders. Confirm current entry fees, boating charges, and timings directly with EOD Subhash Park on {SITE_CONFIG.contact.phoneDisplay}.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {SITE_CONFIG.pricing.map((card) => (
          <Card
            key={card.id}
            variant={card.featured ? 'dark' : 'cream'}
            className="p-6 flex flex-col justify-between"
          >
            <div>
              <h3
                className={`font-display text-xl font-medium ${
                  card.featured ? 'text-[#FAF6EC]' : 'text-[#12372A]'
                }`}
              >
                {card.title}
              </h3>

              <div className="mt-4 pb-4 border-b border-current/12">
                <p
                  className={`font-display text-3xl font-medium tabular-nums ${
                    card.featured ? 'text-[#F0B43C]' : 'text-[#12372A]'
                  }`}
                >
                  {card.priceLabel}
                </p>
                <p
                  className={`text-xs mt-1 ${
                    card.featured ? 'text-[#FAF6EC]/75' : 'text-[#6B8F5E] font-medium'
                  }`}
                >
                  {card.unitLabel}
                </p>
              </div>

              <p
                className={`mt-4 text-sm leading-relaxed ${
                  card.featured ? 'text-[#FAF6EC]/85' : 'text-[#4A3F35]'
                }`}
              >
                {card.summary}
              </p>

              <p
                className={`mt-5 text-xs font-semibold uppercase tracking-[0.1em] ${
                  card.featured ? 'text-[#F0B43C]' : 'text-[#6B8F5E]'
                }`}
              >
                What’s included (Placeholder)
              </p>
              <ul className="mt-2.5 space-y-2">
                {card.includedPlaceholder.map((line) => (
                  <li key={line} className="flex items-start gap-2 text-xs sm:text-[13px] leading-snug">
                    <Check
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        card.featured ? 'text-[#F0B43C]' : 'text-[#2A7F8E]'
                      }`}
                      aria-hidden="true"
                    />
                    <span className={card.featured ? 'text-[#FAF6EC]/85' : 'text-[#4A3F35]'}>
                      {line}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4">
              <Button
                variant={card.featured ? 'marigold' : 'outline'}
                size="sm"
                className="w-full"
                onClick={() => {
                  trackEvent('pricing_enquire_click', { card: card.id });
                  onEnquire(card.enquiryType);
                }}
              >
                Confirm / Enquire
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
