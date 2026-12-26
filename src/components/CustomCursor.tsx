import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [hidden, setHidden] = useState(true);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const ringX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.4 });
  const ringY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setHidden(false);
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, input, select, textarea, [data-cursor="action"]'),
      );
      setHovered(interactive);
    };

    const onLeave = () => setHidden(true);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[180] hidden md:block">
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: hovered ? 1.8 : 1,
          opacity: hidden ? 0 : 1,
          borderColor: hovered ? '#FF1F2D' : 'rgba(255,255,255,0.45)',
        }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="fixed -left-4 -top-4 h-8 w-8 rounded-full border mix-blend-difference"
      />
      <motion.div
        style={{ x: cursorX, y: cursorY }}
        animate={{
          scale: hovered ? 0.5 : 1,
          opacity: hidden ? 0 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="fixed -left-1 -top-1 h-2 w-2 bg-crimson"
      />
    </div>
  );
};
