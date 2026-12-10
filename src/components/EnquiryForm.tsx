import React, { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { trackEvent } from '../lib/analytics';
import { Button } from './ui/Button';

export type EnquiryType = 'Group' | 'School Trip' | 'Birthday' | 'Picnic' | 'General';

interface EnquiryFormProps {
  initialType?: EnquiryType;
  initialMessage?: string;
  onSuccess?: () => void;
}

const RATE_LIMIT_KEY = 'eod_subhash_park_last_enquiry_ts';
const RATE_LIMIT_MS = 20_000;

function getTodayIsoDate(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function normalizeIndianPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, '');
  const trimmed = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
  const withoutZero = trimmed.length === 11 && trimmed.startsWith('0') ? trimmed.slice(1) : trimmed;
  if (/^[6-9]\d{9}$/.test(withoutZero)) {
    return withoutZero;
  }
  return null;
}

export function EnquiryForm({
  initialType = 'General',
  initialMessage = '',
  onSuccess,
}: EnquiryFormProps) {
  const todayIso = getTodayIsoDate();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [enquiryType, setEnquiryType] = useState<EnquiryType>(initialType);
  const [peopleCount, setPeopleCount] = useState('4');
  const [preferredDate, setPreferredDate] = useState(todayIso);
  const [message, setMessage] = useState(initialMessage);
  const [honeypot, setHoneypot] = useState('');

  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState<string | null>(null);

  useEffect(() => {
    setEnquiryType(initialType);
  }, [initialType]);

  useEffect(() => {
    if (initialMessage) {
      setMessage(initialMessage);
    }
  }, [initialMessage]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Honeypot check
    if (honeypot.trim().length > 0) {
      setSubmittedWhatsappUrl(`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`);
      return;
    }

    // Rate limit check
    try {
      const lastTs = Number(window.localStorage.getItem(RATE_LIMIT_KEY) || '0');
      if (Date.now() - lastTs < RATE_LIMIT_MS) {
        setErrorMsg('Please wait a few seconds before sending another enquiry.');
        return;
      }
    } catch {
      // Ignore storage failures
    }

    if (name.trim().length < 2) {
      setErrorMsg('Please enter your name.');
      return;
    }

    const validPhone = normalizeIndianPhone(phone);
    if (!validPhone) {
      setErrorMsg('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    const headcount = Number(peopleCount);
    if (!Number.isFinite(headcount) || headcount < 1) {
      setErrorMsg('Please enter the number of visitors (at least 1).');
      return;
    }

    if (!preferredDate || preferredDate < todayIso) {
      setErrorMsg('Please pick today or a future date.');
      return;
    }

    setSubmitting(true);

    const payload = {
      name: name.trim(),
      phone: `+91 ${validPhone}`,
      enquiryType,
      peopleCount: headcount,
      preferredDate,
      message: message.trim(),
      submittedAt: new Date().toISOString(),
    };

    const webhook = SITE_CONFIG.integrations.enquiryWebhookUrl.trim();
    if (webhook) {
      try {
        await fetch(webhook, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      } catch {
        // Proceed smoothly to WhatsApp even if webhook is unreachable
      }
    }

    try {
      window.localStorage.setItem(RATE_LIMIT_KEY, String(Date.now()));
    } catch {
      // Ignore storage errors
    }

    const waText = [
      `Hello EOD Subhash Park! I have an enquiry:`,
      `• Name: ${payload.name}`,
      `• Phone: ${payload.phone}`,
      `• Enquiry Type: ${payload.enquiryType}`,
      `• Group Size: ${payload.peopleCount} people`,
      `• Preferred Date: ${payload.preferredDate}`,
      payload.message ? `• Note: ${payload.message}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
      waText
    )}`;

    trackEvent('enquiry_submit', { enquiryType, peopleCount: headcount });
    setSubmitting(false);
    setSubmittedWhatsappUrl(waUrl);

    // Open WhatsApp safely in a new tab using a programmatic anchor (avoids popup blockers / window.open warnings)
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();

    onSuccess?.();
  };

  if (submittedWhatsappUrl) {
    return (
      <div className="rounded-2xl bg-[#E4ECDD]/70 border border-[#12372A]/12 p-6 text-center space-y-4">
        <CheckCircle2 className="w-10 h-10 text-[#2A7F8E] mx-auto" aria-hidden="true" />
        <h4 className="font-display text-2xl font-medium text-[#12372A]">
          Enquiry ready on WhatsApp
        </h4>
        <p className="text-[15px] text-[#4A3F35] max-w-md mx-auto">
          Thank you, {name}. If WhatsApp did not open automatically, tap below to send your enquiry straight to {SITE_CONFIG.contact.phoneDisplay}.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <Button
            href={submittedWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            Open WhatsApp Message
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setSubmittedWhatsappUrl(null);
              setMessage('');
            }}
          >
            Send another enquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Honeypot field hidden from human visitors */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="park-website-hp">Leave this empty</label>
        <input
          id="park-website-hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enq-name" className="block text-sm font-semibold text-[#12372A] mb-1.5">
            Your Name
          </label>
          <input
            id="enq-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Aarav Sharma"
            className="w-full min-h-[46px] rounded-2xl border border-[#12372A]/18 bg-[#FAF6EC]/60 px-4 text-[15px] text-[#12372A] focus:bg-white focus:border-[#2A7F8E] transition-colors"
          />
        </div>

        <div>
          <label htmlFor="enq-phone" className="block text-sm font-semibold text-[#12372A] mb-1.5">
            Mobile Number (India)
          </label>
          <input
            id="enq-phone"
            type="tel"
            inputMode="numeric"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit mobile number"
            className="w-full min-h-[46px] rounded-2xl border border-[#12372A]/18 bg-[#FAF6EC]/60 px-4 text-[15px] text-[#12372A] focus:bg-white focus:border-[#2A7F8E] transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="enq-type" className="block text-sm font-semibold text-[#12372A] mb-1.5">
            Enquiry Type
          </label>
          <select
            id="enq-type"
            value={enquiryType}
            onChange={(e) => setEnquiryType(e.target.value as EnquiryType)}
            className="w-full min-h-[46px] rounded-2xl border border-[#12372A]/18 bg-[#FAF6EC]/60 px-3.5 text-[15px] text-[#12372A] focus:bg-white focus:border-[#2A7F8E] transition-colors"
          >
            <option value="General">General Visit</option>
            <option value="Group">Group Visit</option>
            <option value="School Trip">School Trip</option>
            <option value="Birthday">Birthday Gathering</option>
            <option value="Picnic">Family Picnic</option>
          </select>
        </div>

        <div>
          <label htmlFor="enq-people" className="block text-sm font-semibold text-[#12372A] mb-1.5">
            People (approx.)
          </label>
          <input
            id="enq-people"
            type="number"
            min={1}
            max={500}
            required
            value={peopleCount}
            onChange={(e) => setPeopleCount(e.target.value)}
            className="w-full min-h-[46px] rounded-2xl border border-[#12372A]/18 bg-[#FAF6EC]/60 px-4 text-[15px] text-[#12372A] tabular-nums focus:bg-white focus:border-[#2A7F8E] transition-colors"
          />
        </div>

        <div>
          <label htmlFor="enq-date" className="block text-sm font-semibold text-[#12372A] mb-1.5">
            Preferred Date
          </label>
          <input
            id="enq-date"
            type="date"
            min={todayIso}
            required
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="w-full min-h-[46px] rounded-2xl border border-[#12372A]/18 bg-[#FAF6EC]/60 px-3.5 text-[15px] text-[#12372A] tabular-nums focus:bg-white focus:border-[#2A7F8E] transition-colors"
          />
        </div>
      </div>

      <div>
        <label htmlFor="enq-msg" className="block text-sm font-semibold text-[#12372A] mb-1.5">
          Message or Questions
        </label>
        <textarea
          id="enq-msg"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about timings, boating questions, school group size, or birthday ideas…"
          className="w-full rounded-2xl border border-[#12372A]/18 bg-[#FAF6EC]/60 p-4 text-[15px] text-[#12372A] focus:bg-white focus:border-[#2A7F8E] transition-colors"
        />
      </div>

      {errorMsg && (
        <p role="alert" className="text-sm font-medium text-[#9B2C2C] bg-[#FEE2E2] rounded-xl px-4 py-2.5">
          {errorMsg}
        </p>
      )}

      <Button type="submit" variant="primary" size="lg" className="w-full" disabled={submitting}>
        <Send className="w-4 h-4" aria-hidden="true" />
        {submitting ? 'Preparing WhatsApp…' : 'Send Enquiry & Open WhatsApp'}
      </Button>
    </form>
  );
}
