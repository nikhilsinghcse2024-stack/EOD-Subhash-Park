import React from 'react';

interface SectionProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  surface?: 'cream' | 'sage' | 'forest';
  className?: string;
  children: React.ReactNode;
}

const SURFACE_CLASSES = {
  cream: 'bg-[#FAF6EC] text-[#4A3F35]',
  sage: 'bg-[#E4ECDD] text-[#4A3F35]',
  forest: 'bg-[#12372A] text-[#FAF6EC]',
};

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  surface = 'cream',
  className = '',
  children,
}: SectionProps) {
  const isDark = surface === 'forest';

  return (
    <section
      id={id}
      className={`relative py-20 sm:py-24 lg:py-28 scroll-mt-24 ${SURFACE_CLASSES[surface]} ${className}`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {(eyebrow || title || subtitle) && (
          <header className="max-w-3xl mb-12 sm:mb-14">
            {eyebrow && (
              <p
                className={`text-[13px] font-semibold tracking-[0.12em] uppercase mb-3 ${
                  isDark ? 'text-[#F0B43C]' : 'text-[#6B8F5E]'
                }`}
              >
                {eyebrow}
              </p>
            )}
            {title && (
              <h2
                className={`font-display text-3xl sm:text-4xl lg:text-[44px] font-medium leading-[1.15] tracking-tight ${
                  isDark ? 'text-[#FAF6EC]' : 'text-[#12372A]'
                }`}
              >
                {title}
              </h2>
            )}
            {subtitle && (
              <p
                className={`mt-4 text-[17px] sm:text-lg leading-relaxed ${
                  isDark ? 'text-[#FAF6EC]/85' : 'text-[#4A3F35]/90'
                }`}
              >
                {subtitle}
              </p>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
