import React, { useState } from 'react';
import { ChevronDown, MessageSquarePlus } from 'lucide-react';
import { AttractionItem, SITE_CONFIG } from '../data/site';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ImagePlaceholder } from '../components/ui/ImagePlaceholder';
import { trackEvent } from '../lib/analytics';

interface AttractionsSectionProps {
  onAskAbout: (topic: AttractionItem['enquiryTopic'], subjectNote: string) => void;
}

export function AttractionsSection({ onAskAbout }: AttractionsSectionProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <Section
      id="attractions"
      surface="cream"
      eyebrow="02 · Attractions"
      title="Four simple joys inside the park"
      subtitle="From calm boating on the pond to shaded garden walks and an active play area for kids — explore what awaits inside EOD Subhash Park."
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {SITE_CONFIG.attractions.map((item) => {
          const isOpen = Boolean(expandedIds[item.id]);

          return (
            <Card
              key={item.id}
              variant="cream"
              className={`${item.spanClass ?? 'md:col-span-6'} p-4 sm:p-5 flex flex-col justify-between transition-shadow hover:shadow-md hover:shadow-[#12372A]/6`}
            >
              <div>
                <ImagePlaceholder
                  src={item.image}
                  alt={item.imageAlt}
                  title={item.title}
                  isPlaceholder={item.isPlaceholderImage}
                  aspectClass="aspect-[16/10]"
                />

                <div className="mt-5 px-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6B8F5E]">
                    {item.subtitle}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-medium text-[#12372A]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[16px] leading-relaxed text-[#4A3F35]">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#12372A]/10 px-1">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => toggleCard(item.id)}
                    aria-expanded={isOpen}
                    className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-[#2A7F8E] hover:text-[#12372A] transition-colors cursor-pointer"
                  >
                    <span>{isOpen ? 'Hide details' : 'View timings & fee note'}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      trackEvent('attraction_ask_click', { attraction: item.id });
                      onAskAbout(item.enquiryTopic, `Enquiry regarding ${item.title}`);
                    }}
                  >
                    <MessageSquarePlus className="w-4 h-4 text-[#2A7F8E]" aria-hidden="true" />
                    Ask about this
                  </Button>
                </div>

                {isOpen && (
                  <div className="mt-4 rounded-2xl bg-[#E4ECDD]/65 border border-[#12372A]/10 p-4 text-sm space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6B8F5E]">
                      Placeholder details · Confirm with park
                    </p>
                    <p className="text-[#12372A]">
                      <span className="font-semibold">Fee:</span> {item.placeholderDetails.price}
                    </p>
                    <p className="text-[#12372A]">
                      <span className="font-semibold">Timing / Duration:</span>{' '}
                      {item.placeholderDetails.duration}
                    </p>
                    <p className="text-[#4A3F35]">{item.placeholderDetails.notes}</p>
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
