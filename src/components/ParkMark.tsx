import React from 'react';

export function ParkLogoMark({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Lotus leaf */}
      <path
        d="M14 37c0-11 9-19 20-19 9 0 16 6 18 14-3-1-6 1-10 2-3 2-6 4-11 4-6 0-12-2-17-1z"
        fill="#6B8F5E"
      />
      {/* Tiny boat */}
      <path d="M13 41h38l-5.5 8.5h-27L13 41z" fill="#F0B43C" />
      <path
        d="M32 22v19M32 23.5L43 35H32"
        fill="#FAF6EC"
        stroke="#FAF6EC"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Water ripple */}
      <path
        d="M12 54c6.5-3 13 3 20 0s13.5 3 20 0"
        stroke="#2A7F8E"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WaveDivider({
  fill = '#FAF6EC',
  flip = false,
  className = '',
}: {
  fill?: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`w-full overflow-hidden leading-none pointer-events-none select-none ${
        flip ? 'rotate-180' : ''
      } ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="w-full h-10 sm:h-14 md:h-16 block"
      >
        <path
          d="M0,36 C180,68 360,4 540,36 C720,68 900,8 1080,36 C1260,64 1350,24 1440,36 L1440,72 L0,72 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

export function LeafDoodle({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M10 38C12 20 23 10 38 10c0 15-10 26-28 28Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 38C18 30 26 22 36 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LotusDoodle({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 10c4 6 5 12 0 20-5-8-4-14 0-20Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M24 30c-7-3-11-9-11-15 5 2 9 7 11 15ZM24 30c7-3 11-9 11-15-5 2-9 7-11 15Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M10 35c5-2 9 2 14 0s9 2 14 0"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BoatDoodle({ className = 'w-10 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M10 24h36l-5 8H15l-5-8Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M28 8v16M28 9l10 10H28"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M6 36c6-2.5 11 2.5 17 0s11 2.5 17 0 6-1 10 0"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
