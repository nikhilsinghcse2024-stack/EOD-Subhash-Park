import React, { useState } from 'react';
import { Backpack, Compass, Info, ShieldAlert } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';

type TabKey = 'gettingHere' | 'rulesAndSafety' | 'whatToBring' | 'goodToKnow';

const TABS: Array<{ key: TabKey; label: string; icon: React.ReactNode }> = [
  { key: 'gettingHere', label: 'Getting Here', icon: <Compass className="w-4 h-4" aria-hidden="true" /> },
  { key: 'rulesAndSafety', label: 'Rules & Safety', icon: <ShieldAlert className="w-4 h-4" aria-hidden="true" /> },
  { key: 'whatToBring', label: 'What to Bring', icon: <Backpack className="w-4 h-4" aria-hidden="true" /> },
  { key: 'goodToKnow', label: 'Good to Know', icon: <Info className="w-4 h-4" aria-hidden="true" /> },
];

export function VisitorGuideSection() {
  const [activeTab, setActiveTab] = useState<TabKey>('gettingHere');

  return (
    <Section
      id="guide"
      surface="sage"
      eyebrow="07 · Visitor Guide"
      title="Everything helpful before you step in"
      subtitle="Clear directions, helpful essentials, and placeholder safety notes marked clearly so you know what to confirm with park staff."
    >
      <div
        role="tablist"
        aria-label="Visitor guide categories"
        className="flex flex-wrap gap-2 mb-6"
      >
        {TABS.map((tab) => {
          const selected = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveTab(tab.key)}
              className={`inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                selected
                  ? 'bg-[#12372A] text-[#FAF6EC]'
                  : 'bg-white/80 text-[#4A3F35] hover:bg-white border border-[#12372A]/12'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          );
        })}
      </div>

      <Card variant="cream" className="p-6 sm:p-8" role="tabpanel">
        {activeTab === 'gettingHere' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {SITE_CONFIG.visitorGuide.gettingHere.items.map((item) => (
              <div key={item.label} className="pb-4 border-b border-[#12372A]/10">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6B8F5E]">
                  {item.label}
                </p>
                <p className="mt-1.5 text-[16px] text-[#12372A] leading-relaxed">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'rulesAndSafety' && (
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6B8F5E]">
              {SITE_CONFIG.visitorGuide.rulesAndSafety.title}
            </p>
            <ul className="space-y-3">
              {SITE_CONFIG.visitorGuide.rulesAndSafety.items.map((line) => (
                <li
                  key={line}
                  className="p-4 rounded-2xl bg-[#FAF6EC] border border-[#12372A]/10 text-[16px] text-[#4A3F35]"
                >
                  {line}
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === 'whatToBring' && (
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6B8F5E]">
              {SITE_CONFIG.visitorGuide.whatToBring.title}
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {SITE_CONFIG.visitorGuide.whatToBring.items.map((line) => (
                <li
                  key={line}
                  className="p-4 rounded-2xl bg-[#FAF6EC] border border-[#12372A]/10 text-[16px] text-[#4A3F35]"
                >
                  {line}
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === 'goodToKnow' && (
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6B8F5E]">
              {SITE_CONFIG.visitorGuide.goodToKnow.title}
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {SITE_CONFIG.visitorGuide.goodToKnow.items.map((line) => (
                <li
                  key={line}
                  className="p-4 rounded-2xl bg-[#FAF6EC] border border-[#12372A]/10 text-[16px] text-[#4A3F35]"
                >
                  {line}
                </li>
              ))}
            </ul>
          </div>
        )}
      </Card>
    </Section>
  );
}
