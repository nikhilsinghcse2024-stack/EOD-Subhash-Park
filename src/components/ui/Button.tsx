import React, { useRef, useState } from 'react';
import { useMotionPreferences } from '../../hooks/useMotionPreferences';

type ButtonVariant = 'primary' | 'marigold' | 'forest' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  magnetic?: boolean;
  className?: string;
  children: React.ReactNode;
}

type ButtonProps =
  | (CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined })
  | (CommonProps & React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string });

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#2A7F8E] text-[#FAF6EC] hover:bg-[#236B78] shadow-sm shadow-[#12372A]/10',
  marigold:
    'bg-[#F0B43C] text-[#12372A] hover:bg-[#E4A62C] shadow-sm shadow-[#12372A]/10',
  forest:
    'bg-[#12372A] text-[#FAF6EC] hover:bg-[#194A39] shadow-sm shadow-[#12372A]/15',
  outline:
    'border border-[#12372A]/20 bg-white/70 text-[#12372A] hover:bg-white hover:border-[#12372A]/40',
  ghost: 'text-[#12372A] hover:bg-[#12372A]/8',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-4 py-2 text-sm',
  md: 'min-h-[44px] px-6 py-2.5 text-[15px]',
  lg: 'min-h-[48px] px-7 py-3 text-base',
};

export function Button({
  variant = 'primary',
  size = 'md',
  magnetic = false,
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const { allowHeavyEffects } = useMotionPreferences();
  const ref = useRef<HTMLElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const enableMagnetic = magnetic && allowHeavyEffects;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!enableMagnetic || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.14;
    setOffset({ x: Math.max(-7, Math.min(7, dx)), y: Math.max(-5, Math.min(5, dy)) });
  };

  const handleMouseLeave = () => {
    if (offset.x !== 0 || offset.y !== 0) {
      setOffset({ x: 0, y: 0 });
    }
  };

  const baseClass = `inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight whitespace-nowrap shrink-0 transition-all duration-200 active:scale-[0.98] cursor-pointer ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  const style: React.CSSProperties | undefined = enableMagnetic
    ? { transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }
    : undefined;

  if ('href' in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest;
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        style={style}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={baseClass}
        {...anchorProps}
      >
        {children}
      </a>
    );
  }

  const buttonProps = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={buttonProps.type ?? 'button'}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={baseClass}
      {...buttonProps}
    >
      {children}
    </button>
  );
}
