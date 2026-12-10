import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useMotionPreferences } from '../hooks/useMotionPreferences';

export function IntroCurtain() {
  const { prefersReducedMotion } = useMotionPreferences();
  const [visible, setVisible] = useState(!prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1050);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[90] bg-[#FAF6EC] flex flex-col items-center justify-center px-6 pointer-events-none"
          aria-hidden="true"
        >
          <div className="w-64 sm:w-80 relative">
            <motion.div
              initial={{ x: -24, opacity: 0 }}
              animate={{ x: 184, opacity: [0, 1, 1, 0] }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="mb-1"
            >
              <svg viewBox="0 0 64 40" className="w-14 h-9" fill="none">
                <path d="M12 24h40l-6 8H18l-6-8Z" fill="#F0B43C" />
                <path
                  d="M31 7v17M31 8l12 12H31"
                  fill="#12372A"
                  stroke="#12372A"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>
            <svg viewBox="0 0 320 20" className="w-full h-4" fill="none">
              <path
                d="M4 10c24-6 48 6 72 0s48 6 72 0 48 6 72 0 48 6 72 0 20 2 24 0"
                stroke="#2A7F8E"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <p className="mt-4 font-display text-lg text-[#12372A] tracking-tight">
            EOD Subhash Park
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
