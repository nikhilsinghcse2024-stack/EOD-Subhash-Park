import React, { useRef, useState } from 'react';
import { Menu, X, Phone, MapPin, Clock, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { ParkLogoMark } from './ParkMark';
import { Button } from './ui/Button';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { trackEvent } from '../lib/analytics';

interface NavbarProps {
  onOpenEnquiry: (topic?: 'General' | 'Group' | 'School Trip' | 'Birthday' | 'Picnic') => void;
}

const NAV_LINKS = [
  { label: 'Park', href: '#park' },
  { label: 'Attractions', href: '#attractions' },
  { label: 'Play', href: '#play' },
  { label: 'Plan', href: '#plan' },
  { label: 'Visit', href: '#visit' },
];

export function Navbar({ onOpenEnquiry }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  useFocusTrap(mobileMenuOpen, drawerRef, () => setMobileMenuOpen(false));

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    trackEvent('nav_click', { target: href });
  };

  return (
    <>
      {/* 1. Slim top bar (scrolls with page so fixed mobile height stays compact) */}
      <div className="relative z-40 bg-[#12372A] text-[#FAF6EC]/90 text-xs sm:text-[13px] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 min-w-0">
            <MapPin className="w-3.5 h-3.5 text-[#F0B43C] shrink-0" aria-hidden="true" />
            <span className="truncate">{SITE_CONFIG.contact.addressShort}</span>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden md:inline-flex items-center gap-1.5 text-[#FAF6EC]/80 whitespace-nowrap">
              <Clock className="w-3.5 h-3.5 text-[#F0B43C]" aria-hidden="true" />
              Today · {SITE_CONFIG.hours.displayLabel}
            </span>
            <a
              href={SITE_CONFIG.contact.phoneHref}
              onClick={() => trackEvent('topbar_call_click')}
              className="inline-flex items-center gap-1.5 font-medium text-[#FAF6EC] hover:text-[#F0B43C] transition-colors whitespace-nowrap shrink-0"
            >
              <Phone className="w-3.5 h-3.5 text-[#F0B43C]" aria-hidden="true" />
              <span>{SITE_CONFIG.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* 2. Floating glass sticky navbar */}
      <header className="sticky top-2 sm:top-3 z-40 px-3 sm:px-6 mt-2 sm:mt-3 pointer-events-none">
        <div className="max-w-6xl mx-auto pointer-events-auto rounded-full bg-[#FAF6EC]/85 backdrop-blur-md border border-[#12372A]/12 shadow-sm shadow-[#12372A]/8 px-2.5 sm:px-4 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-8">
          {/* Zone 1: Brand mark + staggered 3-line lockup */}
          <a
            href="#top"
            aria-label="EOD Subhash Park home"
            className="flex items-center gap-2 sm:gap-2.5 shrink-0 focus-visible:rounded-full"
          >
            <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/90 border border-[#12372A]/12 shadow-xs flex items-center justify-center shrink-0">
              <ParkLogoMark className="w-5 h-5 sm:w-6 sm:h-6" />
            </span>
            <span className="flex flex-col font-display text-[#12372A] tracking-tight leading-[1.05] shrink-0 select-none">
              <span className="pl-4 sm:pl-5 text-[10px] sm:text-[11px] font-semibold tracking-[0.08em] text-[#6B8F5E]">
                EOD
              </span>
              <span className="pl-2 sm:pl-2.5 text-[12px] sm:text-[13px] font-semibold whitespace-nowrap">
                Subhash
              </span>
              <span className="pl-4 sm:pl-5 text-[12px] sm:text-[13px] font-semibold italic text-[#2A7F8E] whitespace-nowrap">
                Park
              </span>
            </span>
          </a>

          {/* Zone 2: Desktop nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-[15px] font-medium text-[#4A3F35]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className="hover:text-[#12372A] underline-offset-4 hover:underline decoration-[#2A7F8E] decoration-2 transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action + mobile menu toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <Button
              href="#plan"
              size="sm"
              variant="primary"
              onClick={() => trackEvent('navbar_plan_visit_click')}
              className="px-3.5 sm:px-5 text-[13px] sm:text-sm"
            >
              Plan Your Visit
            </Button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden w-11 h-11 rounded-full border border-[#12372A]/15 bg-white/80 flex items-center justify-center text-[#12372A] hover:bg-white transition-colors shrink-0 cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile menu */}
      {mobileMenuOpen && (
        <div
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="fixed inset-0 z-50 bg-[#12372A] text-[#FAF6EC] flex flex-col justify-between p-6 overflow-y-auto"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="w-11 h-11 rounded-full bg-[#FAF6EC] flex items-center justify-center">
                <ParkLogoMark className="w-6 h-6" />
              </span>
              <span className="font-display text-xl font-medium whitespace-nowrap">
                {SITE_CONFIG.brand.name}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="w-11 h-11 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-[#FAF6EC] cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile links" className="my-8 flex flex-col gap-2">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className="flex items-baseline justify-between py-3.5 border-b border-white/12 font-display text-3xl text-[#FAF6EC] hover:text-[#F0B43C] transition-colors"
              >
                <span>{link.label}</span>
                <span className="text-xs font-sans text-[#FAF6EC]/50 tabular-nums">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="space-y-4">
            <p className="text-sm text-[#FAF6EC]/75">
              {SITE_CONFIG.contact.addressLine} · {SITE_CONFIG.hours.displayLabel}
            </p>
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="marigold"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEnquiry('General');
                }}
                className="w-full"
              >
                Send Enquiry
              </Button>
              <Button
                href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                onClick={() => trackEvent('mobile_menu_whatsapp_click')}
                className="w-full bg-white/10 border-white/25 text-[#FAF6EC] hover:bg-white/20"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                WhatsApp
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
