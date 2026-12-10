import React, { useState } from 'react';
import { Award, Flower2, Share2, Trash2, ShoppingBag } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { trackEvent } from '../lib/analytics';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { WaveDivider } from '../components/ParkMark';

const CARD_ICONS: Record<string, React.ReactNode> = {
  bins: <Trash2 className="w-6 h-6 text-[#F0B43C]" aria-hidden="true" />,
  'carry-out': <ShoppingBag className="w-6 h-6 text-[#F0B43C]" aria-hidden="true" />,
  'respect-plants': <Flower2 className="w-6 h-6 text-[#F0B43C]" aria-hidden="true" />,
};

export function CleanPledgeSection() {
  const [pledged, setPledged] = useState(false);

  const shareBadgeUrl = `https://wa.me/?text=${encodeURIComponent(
    `I took the Green Park Pledge for EOD Subhash Park — leave it greener than you found it! ${SITE_CONFIG.brand.siteUrlPlaceholder}`
  )}`;

  return (
    <div className="relative">
      <WaveDivider fill="#12372A" />
      <Section
        id="pledge"
        surface="forest"
        eyebrow={SITE_CONFIG.cleanParkPledge.eyebrow}
        title={SITE_CONFIG.cleanParkPledge.title}
        subtitle={SITE_CONFIG.cleanParkPledge.subtitle}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {SITE_CONFIG.cleanParkPledge.cards.map((card) => (
            <Card key={card.id} variant="dark" className="p-6 flex flex-col justify-between">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-5">
                {CARD_ICONS[card.id]}
              </div>
              <div>
                <h3 className="font-display text-2xl font-medium text-[#FAF6EC]">
                  {card.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#FAF6EC]/85">
                  {card.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-10 rounded-[28px] bg-[#184636] border border-white/15 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {!pledged ? (
            <>
              <div>
                <h3 className="font-display text-2xl text-[#FAF6EC] font-medium">
                  Visiting with family or a school group?
                </h3>
                <p className="mt-1.5 text-[15px] text-[#FAF6EC]/80 max-w-xl">
                  Tap once to take our friendly clean-park pledge and unlock a little Green Visitor badge to share with your group.
                </p>
              </div>
              <Button
                variant="marigold"
                size="lg"
                onClick={() => {
                  setPledged(true);
                  trackEvent('clean_park_pledge_taken');
                }}
              >
                <Award className="w-5 h-5" aria-hidden="true" />
                Take the pledge
              </Button>
            </>
          ) : (
            <div className="w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#F0B43C] text-[#12372A] flex items-center justify-center shrink-0">
                  <Award className="w-7 h-7" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F0B43C]">
                    Badge Unlocked · EOD Subhash Park
                  </p>
                  <h3 className="font-display text-2xl text-[#FAF6EC] font-medium">
                    Green Park Friend
                  </h3>
                  <p className="text-sm text-[#FAF6EC]/80">
                    Thank you for helping keep Civil Lines’ favourite green corner spotless.
                  </p>
                </div>
              </div>

              <Button
                href={shareBadgeUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                onClick={() => trackEvent('pledge_badge_share_whatsapp')}
                className="bg-white/10 border-white/25 text-[#FAF6EC] hover:bg-white/20"
              >
                <Share2 className="w-4 h-4" aria-hidden="true" />
                Share on WhatsApp
              </Button>
            </div>
          )}
        </div>
      </Section>
      <WaveDivider fill="#FAF6EC" className="-mt-1 bg-[#12372A]" />
    </div>
  );
}
