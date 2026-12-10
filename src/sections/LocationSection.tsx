import React from 'react';
import { Clock, Instagram, MapPin, Navigation, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { trackEvent } from '../lib/analytics';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export function LocationSection() {
  const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    'EOD Subhash Park, Panchkuian, Civil Lines, Agra, Uttar Pradesh 282003'
  )}&output=embed`;

  return (
    <Section
      id="visit"
      surface="sage"
      eyebrow="12 · Location & Hours"
      title="Find us in Panchkuian, Civil Lines"
      subtitle="Right in the heart of Agra — easy to reach by auto-rickshaw, cab, or family vehicle."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
        {/* Stylized embedded map */}
        <div className="lg:col-span-7 rounded-[28px] overflow-hidden border border-[#12372A]/12 bg-white shadow-sm min-h-[340px] flex flex-col">
          <iframe
            title="Map showing EOD Subhash Park in Panchkuian, Civil Lines, Agra"
            src={mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full flex-1 min-h-[300px] border-0"
          />
          <div className="p-4 sm:p-5 bg-[#FFFDF7] border-t border-[#12372A]/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-5 h-5 text-[#2A7F8E] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm font-medium text-[#12372A]">
                {SITE_CONFIG.contact.addressLine}
              </p>
            </div>
            <Button
              href={SITE_CONFIG.contact.googleMapsPlaceUrl}
              target="_blank"
              rel="noopener noreferrer"
              size="sm"
              variant="primary"
              onClick={() => trackEvent('location_get_directions_click')}
            >
              <Navigation className="w-4 h-4" aria-hidden="true" />
              Get Directions
            </Button>
          </div>
        </div>

        {/* Hours table + direct contact */}
        <Card variant="cream" className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-[#6B8F5E]">
              <Clock className="w-4 h-4" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.12em]">
                Opening Hours
              </span>
            </div>
            <h3 className="mt-1.5 font-display text-2xl font-medium text-[#12372A]">
              Open All Week
            </h3>
            <p className="text-xs text-[#6B8F5E] font-medium mt-1">
              {SITE_CONFIG.hours.seasonalNote}
            </p>

            <dl className="mt-5 divide-y divide-[#12372A]/10 text-sm">
              {SITE_CONFIG.hours.weeklyTable.map((row) => (
                <div key={row.day} className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="font-medium text-[#12372A]">{row.day}</dt>
                  <dd className="text-[#4A3F35] tabular-nums">{row.hours}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-6 pt-5 border-t border-[#12372A]/12 flex flex-col sm:flex-row lg:flex-col gap-3">
            <Button
              href={SITE_CONFIG.contact.phoneHref}
              variant="marigold"
              className="w-full"
              onClick={() => trackEvent('location_call_click')}
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              Call {SITE_CONFIG.contact.phoneDisplay}
            </Button>
            {SITE_CONFIG.contact.instagramUrl && (
              <Button
                href={SITE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                className="w-full"
                onClick={() => trackEvent('location_instagram_click')}
              >
                <Instagram className="w-4 h-4 text-[#2A7F8E]" aria-hidden="true" />
                Follow {SITE_CONFIG.contact.instagramHandle}
              </Button>
            )}
          </div>
        </Card>
      </div>
    </Section>
  );
}
