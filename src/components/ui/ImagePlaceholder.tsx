import React, { useState } from 'react';
import { LeafDoodle, BoatDoodle } from '../ParkMark';

interface ImagePlaceholderProps {
  src?: string;
  alt: string;
  title?: string;
  isPlaceholder?: boolean;
  priority?: boolean;
  aspectClass?: string;
  className?: string;
  showPlaceholderNote?: boolean;
}

export function ImagePlaceholder({
  src,
  alt,
  title = 'EOD Subhash Park',
  isPlaceholder = true,
  priority = false,
  aspectClass = 'aspect-[4/3]',
  className = '',
  showPlaceholderNote = true,
}: ImagePlaceholderProps) {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const showFallback = !src || hasError;

  return (
    <div
      className={`relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#E4ECDD] via-[#FAF6EC] to-[#D6E5DC] ${aspectClass} ${className}`}
    >
      {!showFallback ? (
        <>
          {!loaded && (
            <div
              className="absolute inset-0 shimmer-sweep bg-gradient-to-br from-[#E4ECDD] via-[#F2F5EC] to-[#D8E6DE]"
              aria-hidden="true"
            />
          )}
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            referrerPolicy="no-referrer"
            onLoad={() => setLoaded(true)}
            onError={() => setHasError(true)}
            className={`w-full h-full object-cover transition-opacity duration-500 ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#12372A]/45 via-[#12372A]/10 to-transparent pointer-events-none"
            aria-hidden="true"
          />
          {isPlaceholder && showPlaceholderNote && (
            <span className="absolute bottom-3 left-3.5 text-[11px] font-medium tracking-wide text-[#FAF6EC]/90 bg-[#12372A]/55 backdrop-blur-sm px-2.5 py-1 rounded-md pointer-events-none">
              Illustrative photo · swap in site.ts
            </span>
          )}
        </>
      ) : (
        <div className="shimmer-sweep w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#12372A]">
          <div className="flex items-center gap-3 text-[#6B8F5E] mb-3">
            <LeafDoodle className="w-7 h-7" />
            <BoatDoodle className="w-9 h-7 text-[#2A7F8E]" />
          </div>
          <p className="font-display text-lg font-medium text-[#12372A]">{title}</p>
          <p className="mt-1 text-xs text-[#4A3F35]/80 max-w-[22ch]">
            Photo slot ready — replace with real park photography in site.ts
          </p>
        </div>
      )}
    </div>
  );
}
