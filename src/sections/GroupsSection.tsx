import React from 'react';
import { Cake, GraduationCap, Trees } from 'lucide-react';
import { GroupPackageItem, SITE_CONFIG } from '../data/site';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { EnquiryForm, EnquiryType } from '../components/EnquiryForm';
import { trackEvent } from '../lib/analytics';

interface GroupsSectionProps {
  onSelectType: (type: EnquiryType) => void;
  selectedType: EnquiryType;
}

const ICONS: Record<string, React.ReactNode> = {
  'school-outing': <GraduationCap className="w-6 h-6 text-[#2A7F8E]" aria-hidden="true" />,
  'birthday-lawn': <Cake className="w-6 h-6 text-[#F0B43C]" aria-hidden="true" />,
  'family-picnic': <Trees className="w-6 h-6 text-[#6B8F5E]" aria-hidden="true" />,
};

export function GroupsSection({ onSelectType, selectedType }: GroupsSectionProps) {
  const handlePackageSelect = (pkg: GroupPackageItem) => {
    trackEvent('group_package_select', { packageId: pkg.id });
    onSelectType(pkg.enquiryType);
    const formEl = document.getElementById('enquiry-form');
    formEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <Section
      id="groups"
      surface="cream"
      eyebrow="06 · Groups, Birthdays & Picnics"
      title="Bring the class, the cousins, or a birthday cake"
      subtitle="Planning a school trip, an outdoor kids’ birthday near the play area, or a weekend family picnic? Package details below are placeholders — confirm space rules and rates with the park."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          {SITE_CONFIG.groupPackages.map((pkg) => (
            <Card key={pkg.id} variant="sage" className="p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6B8F5E]">
                    {pkg.audience} · Placeholder
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-medium text-[#12372A]">
                    {pkg.title}
                  </h3>
                </div>
                <div className="w-11 h-11 rounded-2xl bg-white/80 flex items-center justify-center shrink-0">
                  {ICONS[pkg.id]}
                </div>
              </div>

              <p className="mt-2 text-sm font-semibold text-[#2A7F8E]">{pkg.priceLabel}</p>

              <ul className="mt-3 space-y-1.5 text-sm text-[#4A3F35]">
                {pkg.highlights.map((h) => (
                  <li key={h}>• {h}</li>
                ))}
              </ul>

              <div className="mt-5">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handlePackageSelect(pkg)}
                >
                  Use this in enquiry form
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <Card id="enquiry-form" variant="cream" className="lg:col-span-7 p-6 sm:p-8 shadow-sm shadow-[#12372A]/6">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6B8F5E]">
              Direct Park Enquiry
            </p>
            <h3 className="mt-1 font-display text-2xl sm:text-3xl font-medium text-[#12372A]">
              Ask about dates, group size, or bookings
            </h3>
            <p className="mt-1.5 text-sm text-[#4A3F35]/85">
              Submitting records your request and opens a prefilled WhatsApp message to {SITE_CONFIG.contact.phoneDisplay}.
            </p>
          </div>
          <EnquiryForm initialType={selectedType} />
        </Card>
      </div>
    </Section>
  );
}
