import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Quote, Star } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { trackEvent } from '../lib/analytics';

export function ReviewsSection() {
  const reviews = SITE_CONFIG.reviews;
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + reviews.length) % reviews.length);
  const next = () => setIndex((i) => (i + 1) % reviews.length);

  const active = reviews[index];

  return (
    <Section
      id="reviews"
      surface="cream"
      eyebrow="09 · Visitor Voices"
      title="What Agra families share after visiting"
      subtitle={`Rated ${SITE_CONFIG.rating.score} across ${SITE_CONFIG.rating.reviewCount} Google reviews — here are unedited words from real park visitors.`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-4 space-y-4">
          <Card variant="sage" className="p-6">
            <div className="flex items-center gap-1.5 text-[#F0B43C]">
              {[0, 1, 2, 3, 4].map((n) => (
                <Star key={n} className="w-5 h-5 fill-[#F0B43C]" aria-hidden="true" />
              ))}
            </div>
            <p className="mt-3 font-display text-4xl font-medium text-[#12372A] tabular-nums">
              {SITE_CONFIG.rating.score}
            </p>
            <p className="text-sm font-semibold text-[#12372A]">
              {SITE_CONFIG.rating.scoreLabel}
            </p>
            <p className="text-sm text-[#4A3F35]/85 tabular-nums">
              Based on {SITE_CONFIG.rating.countLabel}
            </p>
          </Card>

          <Button
            href={SITE_CONFIG.contact.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            onClick={() => trackEvent('reviews_read_all_google_click')}
            className="w-full"
          >
            Read all reviews on Google
            <ExternalLink className="w-4 h-4 text-[#2A7F8E]" aria-hidden="true" />
          </Button>
        </div>

        <div className="lg:col-span-8">
          <Card variant="cream" className="p-7 sm:p-10 relative">
            <Quote className="w-9 h-9 text-[#2A7F8E]/30 mb-4" aria-hidden="true" />

            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6B8F5E]">
              {active.category} · {active.sourceLabel}
            </p>

            <blockquote className="mt-3 font-display text-xl sm:text-2xl lg:text-[26px] leading-relaxed text-[#12372A]">
              “{active.quote}”
            </blockquote>

            <div className="mt-7 pt-5 border-t border-[#12372A]/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-[#12372A]">{active.reviewerName}</p>
                <p className="text-xs text-[#4A3F35]/75">{active.sourceLabel}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous review"
                  className="w-11 h-11 rounded-full border border-[#12372A]/18 bg-white hover:bg-[#E4ECDD] text-[#12372A] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <span className="text-xs font-semibold text-[#4A3F35]/80 tabular-nums px-1.5">
                  {index + 1} / {reviews.length}
                </span>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next review"
                  className="w-11 h-11 rounded-full border border-[#12372A]/18 bg-white hover:bg-[#E4ECDD] text-[#12372A] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </Section>
  );
}
