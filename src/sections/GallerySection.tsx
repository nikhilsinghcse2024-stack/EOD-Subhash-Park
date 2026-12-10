import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GalleryItem, SITE_CONFIG } from '../data/site';
import { Section } from '../components/ui/Section';
import { ImagePlaceholder } from '../components/ui/ImagePlaceholder';
import { useFocusTrap } from '../hooks/useFocusTrap';

export function GallerySection() {
  const items = SITE_CONFIG.gallery;
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const lightboxRef = useRef<HTMLDivElement | null>(null);

  useFocusTrap(activeIdx !== null, lightboxRef, () => setActiveIdx(null));

  const currentItem: GalleryItem | null = activeIdx !== null ? items[activeIdx] : null;

  const showPrev = () =>
    setActiveIdx((idx) => (idx === null ? null : (idx - 1 + items.length) % items.length));
  const showNext = () =>
    setActiveIdx((idx) => (idx === null ? null : (idx + 1) % items.length));

  return (
    <Section
      id="gallery"
      surface="sage"
      eyebrow="10 · Gallery"
      title="Sunlight, greenery, and quiet corners"
      subtitle="Illustrative park frames below are easy to swap in src/data/site.ts with your own photographs of EOD Subhash Park."
    >
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
        {items.map((item, idx) => {
          const aspectClass =
            item.aspect === 'portrait'
              ? 'aspect-[3/4]'
              : item.aspect === 'square'
                ? 'aspect-square'
                : 'aspect-[4/3]';

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className="group relative block w-full text-left break-inside-avoid rounded-[26px] bg-white/80 p-2.5 border border-[#12372A]/10 hover:border-[#2A7F8E]/50 transition-all cursor-pointer"
            >
              <ImagePlaceholder
                src={item.src}
                alt={item.title}
                title={item.title}
                isPlaceholder={item.isPlaceholder}
                aspectClass={aspectClass}
                showPlaceholderNote={false}
                className="rounded-[20px]"
              />
              <div className="mt-3 px-1.5 pb-1 flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-lg font-medium text-[#12372A]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#4A3F35]/80 mt-0.5">{item.caption}</p>
                </div>
                <Expand
                  className="w-4 h-4 text-[#2A7F8E] shrink-0 mt-1 opacity-75 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Accessible Lightbox */}
      {currentItem && (
        <div
          ref={lightboxRef}
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveIdx(null);
          }}
          className="fixed inset-0 z-50 bg-[#12372A]/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="w-full max-w-3xl rounded-[28px] bg-[#FFFDF7] p-4 sm:p-6 shadow-2xl">
            <div className="flex items-center justify-between gap-4 pb-3">
              <div>
                <h3 className="font-display text-xl font-medium text-[#12372A]">
                  {currentItem.title}
                </h3>
                <p className="text-xs text-[#4A3F35]/80">{currentItem.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveIdx(null)}
                aria-label="Close photo lightbox"
                className="w-10 h-10 rounded-full bg-[#E4ECDD] hover:bg-[#D4E2C9] text-[#12372A] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <ImagePlaceholder
              src={currentItem.src}
              alt={currentItem.title}
              title={currentItem.title}
              isPlaceholder={currentItem.isPlaceholder}
              aspectClass="aspect-[16/10]"
            />

            <div className="mt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={showPrev}
                className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-full border border-[#12372A]/18 text-sm font-semibold text-[#12372A] hover:bg-[#E4ECDD] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                Previous
              </button>
              <span className="text-xs font-semibold text-[#4A3F35]/75 tabular-nums">
                {(activeIdx ?? 0) + 1} / {items.length}
              </span>
              <button
                type="button"
                onClick={showNext}
                className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-full border border-[#12372A]/18 text-sm font-semibold text-[#12372A] hover:bg-[#E4ECDD] cursor-pointer"
              >
                Next
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}
