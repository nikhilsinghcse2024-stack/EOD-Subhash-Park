import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'motion/react';
import { useMotionPreferences } from './hooks/useMotionPreferences';
import { IntroCurtain } from './components/IntroCurtain';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WaveDivider } from './components/ParkMark';
import { ParkIntroSection } from './sections/ParkIntroSection';
import { AttractionsSection } from './sections/AttractionsSection';
import { PlayZoneSection } from './sections/PlayZoneSection';
import { PlannerSection } from './sections/PlannerSection';
import { PricingSection } from './sections/PricingSection';
import { GroupsSection } from './sections/GroupsSection';
import { VisitorGuideSection } from './sections/VisitorGuideSection';
import { CleanPledgeSection } from './sections/CleanPledgeSection';
import { ReviewsSection } from './sections/ReviewsSection';
import { GallerySection } from './sections/GallerySection';
import { FaqSection } from './sections/FaqSection';
import { LocationSection } from './sections/LocationSection';
import { Footer } from './components/Footer';
import { EnquiryModal } from './components/EnquiryModal';
import { EnquiryType } from './components/EnquiryForm';

export default function App() {
  const { prefersReducedMotion } = useMotionPreferences();
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<EnquiryType>('General');
  const [modalNote, setModalNote] = useState('');
  const [inlineFormType, setInlineFormType] = useState<EnquiryType>('Group');

  useEffect(() => {
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [prefersReducedMotion]);

  const openEnquiry = (type: EnquiryType = 'General', note = '') => {
    setModalType(type);
    setModalNote(note);
    setModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF6EC] text-[#4A3F35] relative">
        {/* Subtle paper-grain texture overlay */}
        <div
          className="paper-grain fixed inset-0 pointer-events-none opacity-45 z-0"
          aria-hidden="true"
        />

        <IntroCurtain />

        <div className="relative z-10">
          <Navbar onOpenEnquiry={(type = 'General') => openEnquiry(type)} />

          <main>
            <Hero />
            <WaveDivider fill="#E4ECDD" />
            <ParkIntroSection />
            <WaveDivider fill="#FAF6EC" className="bg-[#E4ECDD]" />
            <AttractionsSection
              onAskAbout={(topic, note) => openEnquiry(topic, note)}
            />
            <PlayZoneSection />
            <PlannerSection
              onOpenGroupEnquiry={() => openEnquiry('Group', 'Group ticket enquiry')}
            />
            <WaveDivider fill="#E4ECDD" />
            <PricingSection onEnquire={(type) => openEnquiry(type)} />
            <WaveDivider fill="#FAF6EC" className="bg-[#E4ECDD]" />
            <GroupsSection
              selectedType={inlineFormType}
              onSelectType={(type) => setInlineFormType(type)}
            />
            <WaveDivider fill="#E4ECDD" />
            <VisitorGuideSection />
            <CleanPledgeSection />
            <ReviewsSection />
            <WaveDivider fill="#E4ECDD" />
            <GallerySection />
            <WaveDivider fill="#FAF6EC" className="bg-[#E4ECDD]" />
            <FaqSection />
            <WaveDivider fill="#E4ECDD" />
            <LocationSection />
          </main>

          <Footer onOpenEnquiry={() => openEnquiry('Group')} />
        </div>

        <EnquiryModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          initialType={modalType}
          initialMessage={modalNote}
        />
      </div>
    </MotionConfig>
  );
}
