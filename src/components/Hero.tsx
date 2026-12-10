import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, Clock, Gamepad2, MessageCircle, Star } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { getLiveParkStatus } from '../lib/hours';
import { useMotionPreferences } from '../hooks/useMotionPreferences';
import { Button } from './ui/Button';
import { ImagePlaceholder } from './ui/ImagePlaceholder';
import { trackEvent } from '../lib/analytics';

const FLOATING_LEAVES = [
  { left: '8%', top: '18%', delay: 0, duration: 9 },
  { left: '22%', top: '72%', delay: 1.4, duration: 11 },
  { left: '44%', top: '14%', delay: 2.2, duration: 10 },
  { left: '78%', top: '22%', delay: 0.7, duration: 12 },
  { left: '88%', top: '68%', delay: 1.9, duration: 9.5 },
];

export function Hero() {
  const { allowHeavyEffects, prefersReducedMotion } = useMotionPreferences();
  const [status, setStatus] = useState(() => getLiveParkStatus());
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 600], [0, allowHeavyEffects ? 42 : 0]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setStatus(getLiveParkStatus());
    }, 60_000);
    return () => window.clearInterval(id);
  }, []);

  const whatsappQuickUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    'Hi! I would like to ask about visiting EOD Subhash Park.'
  )}`;

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-6 sm:pt-10 pb-16 sm:pb-24 min-h-[calc(100svh-96px)] flex flex-col justify-between"
    >
      {/* Sunlit ambient gradient glow */}
      <div
        className="pointer-events-none absolute -top-24 right-[-10%] w-[520px] h-[520px] rounded-full bg-[#F0B43C]/18 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-[-8%] w-[440px] h-[440px] rounded-full bg-[#2A7F8E]/12 blur-3xl"
        aria-hidden="true"
      />

      {/* Light floating leaf particles — desktop only, disabled on mobile/reduced-motion */}
      {allowHeavyEffects && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {FLOATING_LEAVES.map((leaf, idx) => (
            <motion.svg
              key={idx}
              viewBox="0 0 24 24"
              className="absolute w-5 h-5 text-[#6B8F5E]/30"
              style={{ left: leaf.left, top: leaf.top }}
              animate={{
                y: [0, -18, 0],
                x: [0, 10, 0],
                rotate: [-8, 12, -8],
              }}
              transition={{
                duration: leaf.duration,
                repeat: Infinity,
                delay: leaf.delay,
                ease: 'easeInOut',
              }}
              fill="currentColor"
            >
              <path d="M5 19C6 10 11 5 19 5c0 8-5 13-14 14Z" />
            </motion.svg>
          ))}
        </div>
      )}

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 w-full flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: editorial headline + CTAs + proof */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#6B8F5E]"
            >
              {SITE_CONFIG.hero.eyebrow}
            </motion.p>

            <h1 className="mt-4 font-display text-[42px] sm:text-[54px] lg:text-[64px] font-medium leading-[1.06] tracking-tight text-[#12372A]">
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                {SITE_CONFIG.hero.headlineLead}
              </motion.span>
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="block italic text-[#2A7F8E]"
              >
                {SITE_CONFIG.hero.headlineItalic}
              </motion.span>
            </h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 text-[17px] sm:text-lg leading-relaxed text-[#4A3F35] max-w-xl"
            >
              {SITE_CONFIG.hero.subtext}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Button
                href="#plan"
                variant="primary"
                size="lg"
                magnetic
                onClick={() => trackEvent('hero_plan_visit_click')}
              >
                Plan Your Visit
              </Button>
              <Button
                href={whatsappQuickUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="lg"
                magnetic
                onClick={() => trackEvent('hero_whatsapp_click')}
              >
                <MessageCircle className="w-4 h-4 text-[#2A7F8E]" aria-hidden="true" />
                WhatsApp Us
              </Button>
              <a
                href="#play"
                onClick={() => trackEvent('hero_play_game_chip_click')}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-[#F0B43C]/22 hover:bg-[#F0B43C]/35 text-[#12372A] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <Gamepad2 className="w-4 h-4 text-[#12372A]" aria-hidden="true" />
                Play a game
              </a>
            </motion.div>

            {/* Live hours status + Google rating cards */}
            <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="rounded-[22px] bg-[#FFFDF7] border border-[#12372A]/10 p-4 flex items-start gap-3">
                <Clock
                  className={`w-5 h-5 mt-0.5 shrink-0 ${
                    status.isOpen ? 'text-[#2A7F8E]' : 'text-[#6B8F5E]'
                  }`}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[15px] font-semibold text-[#12372A] leading-snug">
                    {status.headline}
                  </p>
                  <p className="text-xs text-[#4A3F35]/80 mt-0.5">{status.sublabel}</p>
                </div>
              </div>

              <div className="rounded-[22px] bg-[#FFFDF7] border border-[#12372A]/10 p-4 flex items-start gap-3">
                <Star
                  className="w-5 h-5 mt-0.5 shrink-0 text-[#F0B43C] fill-[#F0B43C]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[15px] font-semibold text-[#12372A] leading-snug tabular-nums">
                    {SITE_CONFIG.rating.scoreLabel}
                  </p>
                  <p className="text-xs text-[#4A3F35]/80 mt-0.5 tabular-nums">
                    {SITE_CONFIG.rating.countLabel} on Google
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: sunlit hero media */}
          <div className="lg:col-span-6 flex items-stretch">
            <motion.div
              style={{ y: parallaxY }}
              className="w-full rounded-[32px] p-2 bg-white/70 border border-[#12372A]/10 shadow-sm shadow-[#12372A]/8 flex"
            >
              <ImagePlaceholder
                src={SITE_CONFIG.hero.heroImage}
                alt={SITE_CONFIG.hero.heroImageAlt}
                title="EOD Subhash Park"
                isPlaceholder={SITE_CONFIG.hero.heroImageIsPlaceholder}
                priority
                aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full w-full"
                className="rounded-[26px]"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 w-full mt-10 flex items-center justify-between">
        <a
          href="#park"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#4A3F35]/75 hover:text-[#12372A] transition-colors"
        >
          <ArrowDown className="w-4 h-4 text-[#2A7F8E]" aria-hidden="true" />
          Explore the park
        </a>
        <span className="text-xs text-[#4A3F35]/70 hidden sm:inline">
          {SITE_CONFIG.hours.daysLabel} · {SITE_CONFIG.hours.displayLabel}
        </span>
      </div>
    </section>
  );
}
