import React, { useRef } from 'react';
import { X } from 'lucide-react';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { EnquiryForm, EnquiryType } from './EnquiryForm';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialType: EnquiryType;
  initialMessage: string;
}

export function EnquiryModal({
  isOpen,
  onClose,
  initialType,
  initialMessage,
}: EnquiryModalProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  useFocusTrap(isOpen, panelRef, onClose);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#12372A]/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-modal-title"
        className="w-full max-w-xl rounded-[28px] bg-[#FFFDF7] border border-[#12372A]/12 p-6 sm:p-8 shadow-xl my-auto"
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6B8F5E]">
              EOD Subhash Park · Civil Lines, Agra
            </p>
            <h2
              id="enquiry-modal-title"
              className="mt-1 font-display text-2xl sm:text-3xl font-medium text-[#12372A]"
            >
              Send a Quick Enquiry
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry modal"
            className="w-10 h-10 rounded-full bg-[#E4ECDD] hover:bg-[#D4E2C9] text-[#12372A] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <EnquiryForm initialType={initialType} initialMessage={initialMessage} />
      </div>
    </div>
  );
}
