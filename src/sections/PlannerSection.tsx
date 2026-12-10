import React, { useState } from 'react';
import { CheckCircle2, Clock, MessageCircle, Sparkles, Users } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import {
  buildVisitPlan,
  formatPlanForWhatsApp,
  GroupType,
  KidsAgeBand,
  ParkInterest,
  PlannerInput,
  StayDuration,
  VisitPlan,
} from '../lib/planner';
import { trackEvent } from '../lib/analytics';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

interface PlannerSectionProps {
  onOpenGroupEnquiry: () => void;
}

const GROUP_OPTIONS: GroupType[] = [
  'Family with kids',
  'Friends',
  'Couple',
  'School or group',
  'Solo',
];

const KIDS_AGE_OPTIONS: KidsAgeBand[] = [
  'None / Not applicable',
  'Toddlers (2–5)',
  'Kids (6–12)',
  'Teens (13+)',
];

const DURATION_OPTIONS: StayDuration[] = ['1 hour', '2 hours', 'Half day'];

const INTEREST_OPTIONS: ParkInterest[] = [
  'Boating',
  'Play area',
  'Food',
  'Photos',
  'Quiet time',
];

export function PlannerSection({ onOpenGroupEnquiry }: PlannerSectionProps) {
  const [groupType, setGroupType] = useState<GroupType>('Family with kids');
  const [kidsAgeBand, setKidsAgeBand] = useState<KidsAgeBand>('Kids (6–12)');
  const [duration, setDuration] = useState<StayDuration>('2 hours');
  const [interests, setInterests] = useState<ParkInterest[]>(['Boating', 'Play area', 'Food']);
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<VisitPlan | null>(null);

  const toggleInterest = (item: ParkInterest) => {
    setInterests((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    trackEvent('planner_generate', { groupType, duration, interests });

    const input: PlannerInput = {
      groupType,
      kidsAgeBand: groupType === 'Family with kids' || groupType === 'School or group' ? kidsAgeBand : 'None / Not applicable',
      duration,
      interests,
    };

    const generated = await buildVisitPlan(input);
    setPlan(generated);
    setLoading(false);
  };

  const whatsappPlanHref = plan
    ? `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
        formatPlanForWhatsApp(plan)
      )}`
    : '#';

  return (
    <Section
      id="plan"
      surface="cream"
      eyebrow="04 · Plan Your Visit"
      title="Build a calm afternoon itinerary in seconds"
      subtitle="Pick who is joining and what you feel like doing. We will suggest a relaxed flow inside opening hours (11:00 AM – 8:00 PM) plus a practical checklist."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form controls */}
        <Card variant="sage" className="lg:col-span-5 p-6 sm:p-7">
          <form onSubmit={handleGenerate} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-[#12372A] mb-2.5">
                Who is coming?
              </label>
              <div className="flex flex-wrap gap-2">
                {GROUP_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setGroupType(opt)}
                    className={`min-h-[40px] px-3.5 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      groupType === opt
                        ? 'bg-[#12372A] text-[#FAF6EC]'
                        : 'bg-white/80 text-[#4A3F35] hover:bg-white border border-[#12372A]/12'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {(groupType === 'Family with kids' || groupType === 'School or group') && (
              <div>
                <label className="block text-sm font-semibold text-[#12372A] mb-2.5">
                  Kids’ age band
                </label>
                <div className="flex flex-wrap gap-2">
                  {KIDS_AGE_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setKidsAgeBand(opt)}
                      className={`min-h-[40px] px-3.5 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        kidsAgeBand === opt
                          ? 'bg-[#2A7F8E] text-[#FAF6EC]'
                          : 'bg-white/80 text-[#4A3F35] hover:bg-white border border-[#12372A]/12'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-[#12372A] mb-2.5">
                How long will you stay?
              </label>
              <div className="grid grid-cols-3 gap-2">
                {DURATION_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setDuration(opt)}
                    className={`min-h-[42px] px-3 py-2 rounded-2xl text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      duration === opt
                        ? 'bg-[#12372A] text-[#FAF6EC]'
                        : 'bg-white/80 text-[#4A3F35] hover:bg-white border border-[#12372A]/12'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#12372A] mb-2.5">
                What would you like to include?
              </label>
              <div className="flex flex-wrap gap-2">
                {INTEREST_OPTIONS.map((opt) => {
                  const selected = interests.includes(opt);
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => toggleInterest(opt)}
                      aria-pressed={selected}
                      className={`min-h-[40px] px-3.5 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        selected
                          ? 'bg-[#2A7F8E] text-[#FAF6EC]'
                          : 'bg-white/80 text-[#4A3F35] hover:bg-white border border-[#12372A]/12'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <Button type="submit" variant="marigold" size="lg" className="w-full" disabled={loading}>
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              {loading ? 'Putting your plan together…' : 'Create My Park Plan'}
            </Button>
          </form>
        </Card>

        {/* Output area */}
        <div className="lg:col-span-7">
          {loading ? (
            <Card variant="cream" className="p-6 sm:p-8 space-y-5" aria-busy="true">
              <div className="h-6 w-2/3 rounded-lg bg-[#E4ECDD] shimmer-sweep" />
              <div className="h-4 w-full rounded-lg bg-[#E4ECDD]/70 shimmer-sweep" />
              <div className="space-y-3 pt-2">
                {[1, 2, 3].map((row) => (
                  <div
                    key={row}
                    className="h-20 rounded-2xl bg-[#E4ECDD]/60 shimmer-sweep"
                  />
                ))}
              </div>
            </Card>
          ) : plan ? (
            <Card variant="cream" className="p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6B8F5E]">
                  Suggested Itinerary · 11:00 AM – 8:00 PM
                </p>
                <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-medium text-[#12372A]">
                  {plan.headline}
                </h3>
                <p className="mt-2.5 text-[15px] text-[#4A3F35] bg-[#E4ECDD]/60 rounded-2xl p-3.5">
                  {plan.bestTimeNote}
                </p>
              </div>

              <div className="space-y-3">
                {plan.blocks.map((block, idx) => (
                  <div
                    key={`${block.title}-${idx}`}
                    className="rounded-2xl border border-[#12372A]/10 bg-[#FAF6EC]/60 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-display text-lg font-medium text-[#12372A]">
                        {block.title}
                      </h4>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2A7F8E] tabular-nums">
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        {block.timeRange}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[15px] text-[#4A3F35] leading-relaxed">
                      {block.activity}
                    </p>
                    <p className="mt-1.5 text-xs text-[#6B8F5E] font-medium">{block.tip}</p>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-[#12372A]/10">
                <h4 className="font-display text-lg font-medium text-[#12372A] mb-3">
                  Quick Packing Checklist
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {plan.checklist.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-[#4A3F35]"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#6B8F5E] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs font-medium text-[#4A3F35]/80 bg-[#F0B43C]/18 rounded-xl px-3.5 py-2.5">
                {plan.disclaimer}
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <Button
                  href={whatsappPlanHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  onClick={() => trackEvent('planner_send_whatsapp')}
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  Send this plan to my WhatsApp
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    trackEvent('planner_group_tickets_click');
                    onOpenGroupEnquiry();
                  }}
                >
                  <Users className="w-4 h-4 text-[#2A7F8E]" aria-hidden="true" />
                  Ask about group tickets
                </Button>
              </div>
            </Card>
          ) : (
            <Card variant="sage" className="p-8 sm:p-10 text-center flex flex-col items-center justify-center min-h-[360px]">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6B8F5E]">
                Ready when you are
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-medium text-[#12372A] max-w-md">
                Pick your preferences on the left to preview a tailored park afternoon
              </h3>
              <p className="mt-3 text-base text-[#4A3F35]/85 max-w-md">
                Every itinerary stays inside our daily hours ({SITE_CONFIG.hours.displayLabel}) and can be sent straight to WhatsApp.
              </p>
            </Card>
          )}
        </div>
      </div>
    </Section>
  );
}
