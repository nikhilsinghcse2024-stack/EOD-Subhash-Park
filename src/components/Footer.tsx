import React from 'react';
import { Instagram, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { ParkLogoMark } from './ParkMark';
import { trackEvent } from '../lib/analytics';

interface FooterProps {
  onOpenEnquiry: () => void;
}

export function Footer({ onOpenEnquiry }: FooterProps) {
  const whatsappHref = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    'Hi! I would like to enquire about EOD Subhash Park.'
  )}`;

  return (
    <>
      <footer className="bg-[#12372A] text-[#FAF6EC] pt-16 pb-28 md:pb-14">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/12">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-full bg-[#FAF6EC] flex items-center justify-center shrink-0">
                  <ParkLogoMark className="w-6 h-6" />
                </span>
                <span className="font-display text-2xl font-medium tracking-tight">
                  {SITE_CONFIG.brand.name}
                </span>
              </div>
              <p className="text-[15px] text-[#FAF6EC]/80 max-w-sm leading-relaxed">
                {SITE_CONFIG.contact.addressLine}. {SITE_CONFIG.brand.shortTagline}.
              </p>
              <div className="flex items-center gap-3 pt-1">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Message EOD Subhash Park on WhatsApp"
                  onClick={() => trackEvent('footer_whatsapp_click')}
                  className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#F0B43C] hover:text-[#12372A] flex items-center justify-center transition-colors"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                </a>
                {SITE_CONFIG.contact.instagramUrl && (
                  <a
                    href={SITE_CONFIG.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow EOD Subhash Park on Instagram"
                    onClick={() => trackEvent('footer_instagram_click')}
                    className="inline-flex items-center gap-2 h-11 px-4 rounded-full bg-white/10 hover:bg-[#F0B43C] hover:text-[#12372A] text-sm font-medium transition-colors"
                  >
                    <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{SITE_CONFIG.contact.instagramHandle}</span>
                  </a>
                )}
              </div>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F0B43C]">
                Explore
              </p>
              <ul className="space-y-2.5 text-sm text-[#FAF6EC]/85">
                <li>
                  <a href="#park" className="hover:text-[#F0B43C] transition-colors">
                    The Park
                  </a>
                </li>
                <li>
                  <a href="#attractions" className="hover:text-[#F0B43C] transition-colors">
                    Attractions
                  </a>
                </li>
                <li>
                  <a href="#play" className="hover:text-[#F0B43C] transition-colors">
                    Play Zone Games
                  </a>
                </li>
                <li>
                  <a href="#plan" className="hover:text-[#F0B43C] transition-colors">
                    Plan Your Visit
                  </a>
                </li>
                <li>
                  <a href="#tickets" className="hover:text-[#F0B43C] transition-colors">
                    Tickets & Enquiries
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#F0B43C] transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F0B43C]">
                Hours & Contact
              </p>
              <p className="text-sm text-[#FAF6EC]/85">
                {SITE_CONFIG.hours.daysLabel}: {SITE_CONFIG.hours.displayLabel}
              </p>
              <p className="text-sm">
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  onClick={() => trackEvent('footer_call_click')}
                  className="hover:text-[#F0B43C] transition-colors"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </p>
              <button
                type="button"
                onClick={onOpenEnquiry}
                className="mt-2 inline-flex items-center justify-center min-h-[42px] px-5 rounded-full bg-[#F0B43C] text-[#12372A] text-sm font-semibold hover:bg-[#E4A62C] transition-colors cursor-pointer"
              >
                Group & Party Enquiry
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#FAF6EC]/65">
            <p>© {new Date().getFullYear()} {SITE_CONFIG.brand.name}. All rights reserved.</p>
            <p>Ticket rates, packages & seasonal timings should be confirmed directly with the park.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp button (desktop/tablet) */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with EOD Subhash Park"
        onClick={() => trackEvent('floating_whatsapp_click')}
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 h-12 px-5 rounded-full bg-[#2A7F8E] hover:bg-[#236B78] text-[#FAF6EC] font-semibold text-sm shadow-lg shadow-[#12372A]/25 transition-transform hover:scale-[1.03]"
      >
        <MessageCircle className="w-5 h-5" aria-hidden="true" />
        WhatsApp Us
      </a>

      {/* Sticky mobile bottom bar ("Call" | "Plan Visit" | "WhatsApp") */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FAF6EC]/95 backdrop-blur-md border-t border-[#12372A]/12 px-3 py-1.5">
        <div className="grid grid-cols-3 gap-2">
          <a
            href={SITE_CONFIG.contact.phoneHref}
            onClick={() => trackEvent('mobile_bar_call_click')}
            className="min-h-[42px] rounded-full bg-white border border-[#12372A]/15 text-[#12372A] text-xs font-semibold flex items-center justify-center gap-1.5"
          >
            <Phone className="w-3.5 h-3.5 text-[#2A7F8E]" aria-hidden="true" />
            Call
          </a>
          <a
            href="#plan"
            onClick={() => trackEvent('mobile_bar_plan_click')}
            className="min-h-[42px] rounded-full bg-[#F0B43C] text-[#12372A] text-xs font-semibold flex items-center justify-center"
          >
            Plan Visit
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('mobile_bar_whatsapp_click')}
            className="min-h-[42px] rounded-full bg-[#2A7F8E] text-[#FAF6EC] text-xs font-semibold flex items-center justify-center gap-1.5"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
