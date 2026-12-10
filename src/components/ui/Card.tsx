import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'cream' | 'sage' | 'glass' | 'dark';
  className?: string;
}

const CARD_VARIANTS = {
  cream: 'bg-[#FFFDF7] border border-[#12372A]/10 text-[#4A3F35]',
  sage: 'bg-[#E4ECDD]/70 border border-[#12372A]/10 text-[#4A3F35]',
  glass: 'bg-white/75 backdrop-blur-md border border-white/70 text-[#4A3F35] shadow-sm shadow-[#12372A]/5',
  dark: 'bg-[#184636] border border-white/12 text-[#FAF6EC]',
};

export function Card({ children, variant = 'cream', className = '', ...rest }: CardProps) {
  return (
    <div className={`rounded-[28px] ${CARD_VARIANTS[variant]} ${className}`} {...rest}>
      {children}
    </div>
  );
}
