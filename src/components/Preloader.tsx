import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!visible) {
      onComplete();
      return;
    }
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1150);
    return () => window.clearTimeout(timer);
  }, [visible, onComplete]);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="kein-preloader"
          initial={{ opacity: 1 }}
          exit={{ clipPath: 'inset(0 0 100% 0)', opacity: 1 }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-[250] flex cursor-pointer flex-col items-center justify-center bg-obsidian px-6"
          role="presentation"
        >
          <div className="kein-matrix-dark pointer-events-none absolute inset-0 opacity-20" />
          <motion.div
            initial={{ opacity: 0, scale: 0.92, letterSpacing: '0.2em' }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col items-center gap-6"
          >
            <img
              src={siteConfig.logos.whiteOnTransparent}
              alt="DJ KEIN Official Logo"
              className="w-52 sm:w-72 md:w-80 h-auto object-contain"
            />
            <div className="relative h-[2px] w-48 sm:w-64 overflow-hidden bg-white/15">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left bg-crimson"
              />
            </div>
            <p className="font-heading text-[10px] uppercase tracking-[0.38em] text-white/60">
              Feel The Energy · Own The Night
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
