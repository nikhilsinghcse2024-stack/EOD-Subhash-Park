import { useEffect, useState } from 'react';

export function useMotionPreferences() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setPrefersReducedMotion(motionQuery.matches);
    const updateViewport = () => setIsMobileViewport(window.innerWidth < 768);

    updateMotion();
    updateViewport();

    motionQuery.addEventListener('change', updateMotion);
    window.addEventListener('resize', updateViewport, { passive: true });
    return () => {
      motionQuery.removeEventListener('change', updateMotion);
      window.removeEventListener('resize', updateViewport);
    };
  }, []);

  return {
    prefersReducedMotion,
    isMobileViewport,
    allowHeavyEffects: !prefersReducedMotion && !isMobileViewport,
  };
}
