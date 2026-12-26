import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Play } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { MagneticButton } from './MagneticButton';

interface HeroSectionProps {
  ready: boolean;
  onExplore: () => void;
  onBook: () => void;
  onListenPreview: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  ready,
  onExplore,
  onBook,
  onListenPreview,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const wordmarkY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Subtle ambient stage spotlight + drifting red embers/sound-dust canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 42 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.9 + 0.5,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(Math.random() * 0.38 + 0.08),
      a: Math.random() * 0.48 + 0.12,
      red: Math.random() > 0.35,
    }));

    let t = 0;
    const draw = () => {
      t += 0.008;
      ctx.clearRect(0, 0, width, height);

      // Pulsing stage crimson spotlight halo behind the DJ booth
      const cx = width * 0.5 + Math.sin(t) * width * 0.04;
      const cy = height * 0.44 + Math.cos(t * 0.8) * 18;
      const rad = Math.max(width, height) * 0.48;
      const grad = ctx.createRadialGradient(cx, cy, 20, cx, cy, rad);
      grad.addColorStop(0, 'rgba(255, 31, 45, 0.26)');
      grad.addColorStop(0.45, 'rgba(184, 15, 30, 0.08)');
      grad.addColorStop(1, 'rgba(5, 5, 6, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Drifting particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        ctx.fillStyle = p.red ? `rgba(255, 31, 45, ${p.a})` : `rgba(255, 255, 255, ${p.a * 0.65})`;
        ctx.fillRect(p.x, p.y, p.r, p.r);
      });

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const marqueeTop = 'WEDDINGS · SANGEETH · CORPORATE · PRIVATE PARTIES · BIRTHDAYS · SPECIAL CELEBRATIONS · ';
  const marqueeBottom = 'TAMIL · TELUGU · BOLLYWOOD · EDM · HOUSE · POP · R&B · COMMERCIAL REMIXES · ';

  return (
    <>
      <section
        id="hero"
        ref={sectionRef}
        className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-obsidian pt-20 pb-6 sm:pt-24 sm:pb-7"
      >
        {/* Ambient canvas stage atmosphere */}
        <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />

        {/* Subtle geometric notch matrix texture inspired by KEIN logo cuts */}
        <div className="kein-matrix-dark pointer-events-none absolute inset-0 opacity-[0.12]" aria-hidden="true" />
        <div className="film-grain pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

        {/* Optional looping hero video slot (activated automatically when siteConfig.heroVideoUrl is set) */}
        {siteConfig.heroVideoUrl && (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={siteConfig.heroPosterUrl}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40"
          >
            <source src={siteConfig.heroVideoUrl} type="video/mp4" />
          </video>
        )}

        {/* Massive layered background typography — lifted on mobile so foreground tagline stays crystal clear */}
        <motion.div
          style={{ y: wordmarkY }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[26%] sm:top-[44%] z-10 flex -translate-y-1/2 flex-col items-center justify-center select-none overflow-hidden px-2"
        >
          <motion.span
            initial={{ opacity: 0, y: 36 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="font-display whitespace-nowrap text-[24vw] sm:text-[19vw] lg:text-[17vw] leading-[0.8] tracking-[0.04em] text-white/25 sm:text-white/[0.9]"
          >
            DJ KEIN
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.95, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-stroke-crimson -mt-[4vw] whitespace-nowrap text-[24vw] sm:text-[19vw] lg:text-[17vw] leading-[0.8] tracking-[0.04em] opacity-25 sm:opacity-35"
          >
            DJ KEIN
          </motion.span>
        </motion.div>

        {/* Centerpiece actual DJ KEIN live Pioneer neon booth photo + headline stack */}
        <motion.div
          style={{ y: photoY }}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={ready ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.95, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-20 mx-auto my-auto flex w-full max-w-[1400px] flex-col items-center justify-center px-5"
        >
          <div className="relative w-[min(78vw,310px)] sm:w-[min(46vh,390px)] lg:w-[min(44vh,430px)] aspect-square">
            <img
              src={siteConfig.heroPosterUrl}
              srcSet={`${siteConfig.heroPosterMobileUrl} 1080w, ${siteConfig.heroPosterUrl} 1846w`}
              sizes="(max-width: 640px) 78vw, 430px"
              alt="DJ KEIN performing live at a Pioneer DJ booth beneath a glowing red neon sign"
              className="hero-photo-mask h-full w-full object-cover object-[50%_38%]"
              fetchPriority="high"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-obsidian via-obsidian/75 to-transparent"
            />
          </div>

          {/* Crisp centered headline + official wordmark lockup + sharp CTAs */}
          <motion.div
            style={{ opacity: contentOpacity }}
            className="relative z-30 -mt-10 sm:-mt-12 flex flex-col items-center text-center rounded-none px-3 py-2"
          >
            {/* Subtle obsidian backdrop glow behind mobile/desktop headline for spotless legibility */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-8 -inset-y-4 -z-10 bg-obsidian/55 blur-2xl"
            />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="mb-3 flex items-center gap-3"
            >
              <span className="h-[1px] w-7 bg-crimson" aria-hidden="true" />
              <img
                src={siteConfig.logos.whiteOnTransparent}
                alt="DJ KEIN official wordmark"
                className="h-5 sm:h-6 w-auto object-contain"
              />
              <span className="h-[1px] w-7 bg-crimson" aria-hidden="true" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[2.85rem] sm:text-6xl lg:text-[4.25rem] leading-[0.88] tracking-[0.04em] text-white drop-shadow-[0_10px_32px_rgba(0,0,0,0.95)]"
            >
              <span className="block">{siteConfig.heroHeadline[0]}</span>
              <span className="block text-crimson">{siteConfig.heroHeadline[1]}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.38 }}
              className="mt-3 max-w-xl font-heading text-[10px] sm:text-xs font-medium uppercase tracking-[0.24em] text-white/85"
            >
              {siteConfig.heroRoleLine}
            </motion.p>

            {/* Action CTAs — zero border radius for architectural international DJ aesthetic */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.46 }}
              className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
            >
              <MagneticButton variant="white" size="md" onClick={onExplore}>
                Explore My World
              </MagneticButton>
              <MagneticButton variant="crimson" size="md" onClick={onBook}>
                Book DJ KEIN
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </motion.div>

            {/* Quick link to featured Instagram Pop × Kollywood Remix */}
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={ready ? { opacity: 1 } : {}}
              transition={{ duration: 0.55, delay: 0.6 }}
              onClick={onListenPreview}
              className="mt-4 inline-flex items-center gap-2 font-heading text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-white/70 transition-colors hover:text-white"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/35 bg-obsidian/70 text-crimson">
                <Play className="h-2.5 w-2.5 fill-current ml-0.5" />
              </span>
              Listen To Pop × Kollywood Remix
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Bottom flow-positioned stage metadata & scroll indicator (never overlaps CTAs!) */}
        <div className="relative z-30 mx-auto mt-6 flex w-full max-w-[1600px] items-end justify-between px-5 sm:px-8 lg:px-12 text-[10px] font-heading uppercase tracking-[0.24em] text-white/55">
          <div className="hidden sm:flex flex-col gap-0.5">
            <span className="text-white/85">07 Years</span>
            <span>Private Events Scene</span>
          </div>

          <button
            type="button"
            onClick={onExplore}
            aria-label="Scroll down to explore"
            className="mx-auto sm:mx-0 flex flex-col items-center gap-1.5 text-white/70 transition-colors hover:text-crimson"
          >
            <span>Scroll</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="h-4 w-4 text-crimson" />
            </motion.span>
          </button>

          <div className="hidden sm:flex flex-col items-end gap-0.5">
            <span className="text-white/85">{siteConfig.regionLabel}</span>
            <span>Available For Bookings</span>
          </div>
        </div>
      </section>

      {/* Outlined Kinetic Marquee Bridge (directly inspired by reference frames 00:02–00:03) */}
      <div
        aria-hidden="true"
        className="marquee-wrapper relative overflow-hidden border-y border-white/10 bg-charcoal py-6 sm:py-9 select-none"
      >
        <div className="kein-matrix-crimson pointer-events-none absolute inset-0 opacity-[0.14]" />
        <div className="flex whitespace-nowrap">
          <div className="animate-marquee-left flex shrink-0 items-center">
            <span className="font-display text-stroke-white-strong text-5xl sm:text-7xl lg:text-8xl leading-none tracking-[0.04em] pr-8">
              {marqueeTop}
            </span>
            <span className="font-display text-stroke-white-strong text-5xl sm:text-7xl lg:text-8xl leading-none tracking-[0.04em] pr-8">
              {marqueeTop}
            </span>
          </div>
        </div>
        <div className="mt-1 sm:mt-2 flex whitespace-nowrap">
          <div className="animate-marquee-right flex shrink-0 items-center">
            <span className="font-display text-5xl sm:text-7xl lg:text-8xl leading-none tracking-[0.04em] text-white/12 pr-8">
              {marqueeBottom}
            </span>
            <span className="font-display text-5xl sm:text-7xl lg:text-8xl leading-none tracking-[0.04em] text-white/12 pr-8">
              {marqueeBottom}
            </span>
          </div>
        </div>
      </div>
    </>
  );
};
