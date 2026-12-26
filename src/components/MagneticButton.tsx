import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface MagneticButtonProps {
  children: React.ReactNode;
  variant?: 'white' | 'outline-white' | 'crimson' | 'black' | 'outline-black';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  external?: boolean;
  ariaLabel?: string;
}

const variantStyles: Record<NonNullable<MagneticButtonProps['variant']>, string> = {
  white:
    'bg-white text-obsidian border border-white hover:bg-crimson hover:border-crimson hover:text-white',
  'outline-white':
    'bg-transparent text-white border border-white/45 hover:border-white hover:bg-white hover:text-obsidian',
  crimson:
    'bg-crimson text-white border border-crimson hover:bg-white hover:border-white hover:text-obsidian',
  black:
    'bg-obsidian text-white border border-obsidian hover:bg-crimson hover:border-crimson hover:text-white',
  'outline-black':
    'bg-transparent text-obsidian border border-obsidian/45 hover:bg-obsidian hover:text-white hover:border-obsidian',
};

const sizeStyles: Record<NonNullable<MagneticButtonProps['size']>, string> = {
  sm: 'px-5 py-2.5 text-[11px]',
  md: 'px-7 py-3.5 text-xs',
  lg: 'px-9 py-4 text-xs sm:text-[13px]',
};

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  variant = 'white',
  size = 'md',
  className = '',
  onClick,
  href,
  type = 'button',
  disabled = false,
  external = false,
  ariaLabel,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * 0.18);
    y.set(offsetY * 0.22);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const sharedClasses = `inline-flex items-center justify-center gap-2.5 rounded-none font-heading font-semibold uppercase tracking-[0.2em] transition-colors duration-300 select-none ${
    variantStyles[variant]
  } ${sizeStyles[size]} ${disabled ? 'opacity-50 pointer-events-none' : 'cursor-pointer'} ${className}`;

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          onClick={onClick}
          aria-label={ariaLabel}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          className={sharedClasses}
          data-cursor="action"
        >
          {children}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
          className={sharedClasses}
          data-cursor="action"
        >
          {children}
        </button>
      )}
    </motion.div>
  );
};
