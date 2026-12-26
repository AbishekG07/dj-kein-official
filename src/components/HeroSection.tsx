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

  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  // Subtle interactive vector background: harmonic synth waves + rotating jog-wheel rings + reactive KEIN notch grid
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = 0;
    let height = 0;

    // Smooth pointer tracking (defaults off-center until user moves cursor)
    const pointer = {
      x: 0,
      y: 0,
      tx: 0,
      ty: 0,
      active: false,
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!pointer.active) {
        pointer.x = width * 0.5;
        pointer.y = height * 0.46;
        pointer.tx = pointer.x;
        pointer.ty = pointer.y;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = e.clientX - rect.left;
      pointer.ty = e.clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      pointer.tx = width * 0.5;
      pointer.ty = height * 0.46;
    };

    resize();
    window.addEventListener('resize', resize);
    const parent = canvas.parentElement;
    parent?.addEventListener('pointermove', handlePointerMove, { passive: true });
    parent?.addEventListener('pointerleave', handlePointerLeave);

    const drawDiamond = (x: number, y: number, r: number, angle: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.lineTo(r * 0.34, -r * 0.34);
      ctx.lineTo(r, 0);
      ctx.lineTo(r * 0.34, r * 0.34);
      ctx.lineTo(0, r);
      ctx.lineTo(-r * 0.34, r * 0.34);
      ctx.lineTo(-r, 0);
      ctx.lineTo(-r * 0.34, -r * 0.34);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    let t = 0;

    const renderFrame = () => {
      if (!prefersReduced) t += 0.011;
      pointer.x += (pointer.tx - pointer.x) * 0.07;
      pointer.y += (pointer.ty - pointer.y) * 0.07;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.46;
      const minSide = Math.min(width, height);

      // 1) Soft reactive radial crimson glow following cursor subtly
      const gx = pointer.active ? pointer.x * 0.25 + cx * 0.75 : cx + Math.sin(t * 0.5) * 28;
      const gy = pointer.active ? pointer.y * 0.25 + cy * 0.75 : cy + Math.cos(t * 0.4) * 18;
      const glow = ctx.createRadialGradient(gx, gy, 10, gx, gy, Math.max(width, height) * 0.52);
      glow.addColorStop(0, 'rgba(255, 31, 45, 0.16)');
      glow.addColorStop(0.45, 'rgba(184, 15, 30, 0.05)');
      glow.addColorStop(1, 'rgba(5, 5, 6, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // 2) Subtle concentric turntable/jog-wheel vector rings anchored behind the KEIN logo
      const ringOffsetX = (pointer.x - cx) * 0.025;
      const ringOffsetY = (pointer.y - cy) * 0.025;
      const rx = cx + ringOffsetX;
      const ry = cy + ringOffsetY;

      const rings = [
        { r: minSide * 0.26, dash: [4, 10], speed: 0.18, color: 'rgba(255,255,255,0.09)', w: 1 },
        { r: minSide * 0.35, dash: [28, 14, 4, 14], speed: -0.12, color: 'rgba(255,31,45,0.2)', w: 1.1 },
        { r: minSide * 0.45, dash: [], speed: 0.05, color: 'rgba(255,255,255,0.055)', w: 1 },
        { r: minSide * 0.58, dash: [2, 18], speed: -0.08, color: 'rgba(255,255,255,0.075)', w: 1.2 },
      ];

      rings.forEach((ring) => {
        ctx.save();
        ctx.translate(rx, ry);
        ctx.rotate(t * ring.speed);
        ctx.beginPath();
        ctx.setLineDash(ring.dash);
        ctx.strokeStyle = ring.color;
        ctx.lineWidth = ring.w;
        ctx.arc(0, 0, ring.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });

      // Delicate cardinal hairline axes echoing architectural deck crosshairs
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, ry);
      ctx.lineTo(width, ry);
      ctx.moveTo(rx, 0);
      ctx.lineTo(rx, height);
      ctx.stroke();
      ctx.restore();

      // 3) Interactive harmonic vector wave lines spanning horizontally across the stage
      const waveCount = 5;
      const step = Math.max(18, Math.floor(width / 72));
      for (let w = 0; w < waveCount; w++) {
        const norm = (w - (waveCount - 1) / 2) / ((waveCount - 1) / 2); // -1..1
        const baseY = cy + norm * Math.min(height * 0.24, 175);
        const isCenterCrimson = w === 2;
        ctx.beginPath();
        ctx.lineWidth = isCenterCrimson ? 1.25 : 0.85;
        ctx.strokeStyle = isCenterCrimson
          ? 'rgba(255, 31, 45, 0.34)'
          : `rgba(255, 255, 255, ${0.11 - Math.abs(norm) * 0.04})`;

        for (let x = 0; x <= width + step; x += step) {
          const dx = x - pointer.x;
          const dy = baseY - pointer.y;
          const dist = Math.hypot(dx, dy);
          const pullRadius = 210;
          const influence = pointer.active && dist < pullRadius
            ? Math.pow(1 - dist / pullRadius, 2) * (dy >= 0 ? 34 : -34)
            : 0;

          const waveY =
            baseY +
            Math.sin(x * 0.0045 + t * (1.1 + w * 0.14) + w * 0.9) * (12 + Math.abs(norm) * 8) +
            Math.cos(x * 0.009 - t * 0.7 + w) * 5 +
            influence;

          if (x === 0) ctx.moveTo(x, waveY);
          else ctx.lineTo(x, waveY);
        }
        ctx.stroke();
      }

      // 4) Interactive diamond-notch vector grid inspired by official KEIN logo cuts
      const gap = width < 640 ? 48 : 62;
      const cols = Math.floor(width / gap);
      const rows = Math.floor(height / gap);
      const offsetX = (width - cols * gap) * 0.5;
      const offsetY = (height - rows * gap) * 0.5;
      const activeNodes: Array<{ x: number; y: number; strength: number }> = [];

      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const x = offsetX + c * gap;
          const y = offsetY + r * gap;
          const dx = pointer.x - x;
          const dy = pointer.y - y;
          const dist = Math.hypot(dx, dy);
          const maxR = width < 640 ? 120 : 195;
          const strength = Math.max(0, 1 - dist / maxR);

          if (strength > 0.08) {
            activeNodes.push({ x, y, strength });
          }

          const pulse = 0.05 + 0.04 * Math.sin(t * 0.9 + c * 0.4 + r * 0.5);
          const size = 2.0 + strength * 4.2;
          const angle = strength * 0.78 + t * 0.12 * (strength > 0.2 ? 1 : 0);

          if (strength > 0.28) {
            ctx.fillStyle = `rgba(255, 31, 45, ${0.22 + strength * 0.6})`;
          } else {
            ctx.fillStyle = `rgba(255, 255, 255, ${pulse + strength * 0.28})`;
          }
          drawDiamond(x, y, size, angle);
        }
      }

      // Connect nearby energized nodes with delicate vector lines near the cursor
      if (pointer.active && activeNodes.length > 1) {
        ctx.save();
        ctx.lineWidth = 0.65;
        for (let i = 0; i < activeNodes.length; i++) {
          const a = activeNodes[i];
          if (a.strength < 0.25) continue;
          for (let j = i + 1; j < activeNodes.length; j++) {
            const b = activeNodes[j];
            if (b.strength < 0.25) continue;
            const d = Math.hypot(a.x - b.x, a.y - b.y);
            if (d <= gap * 1.48) {
              const alpha = Math.min(a.strength, b.strength) * 0.35;
              ctx.strokeStyle = `rgba(255, 31, 45, ${alpha})`;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
        ctx.restore();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      parent?.removeEventListener('pointermove', handlePointerMove);
      parent?.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  const marqueeTop = 'WEDDINGS · SANGEETH · CORPORATE · PRIVATE PARTIES · BIRTHDAYS · SPECIAL CELEBRATIONS · ';
  const marqueeBottom = 'POP · HIP HOP · R&B · HOUSE · COMMERCIAL · EDM · INDIAN REGIONAL · ';

  return (
    <>
      <section
        id="hero"
        ref={sectionRef}
        className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-obsidian pt-20 pb-6 sm:pt-24 sm:pb-8"
      >
        {/* Pure dark interactive vector canvas — no photo background */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        {/* Subtle edge vignette to ground the obsidian stage */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_75%_at_50%_46%,transparent_32%,rgba(5,5,6,0.88)_100%)]"
        />
        <div className="film-grain pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />

        {/* Subtle architectural DJ vector wireframes framing the hero */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
          {/* Left flank: minimalist turntable platter + tonearm blueprint */}
          <motion.svg
            viewBox="0 0 260 260"
            style={{ y: contentY }}
            initial={{ opacity: 0, x: -24 }}
            animate={ready ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.0, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block absolute left-[3%] xl:left-[5%] top-1/2 -translate-y-1/2 w-[210px] xl:w-[250px] h-auto text-white/[0.14]"
            fill="none"
            stroke="currentColor"
          >
            {/* Outer chassis frame */}
            <rect x="14" y="14" width="232" height="232" strokeWidth="1" strokeDasharray="6 6" />
            <path d="M14 34 H34 M226 14 V34 M14 226 H34 M226 246 V226" stroke="#FF1F2D" strokeWidth="1.5" strokeOpacity="0.45" />
            {/* Rotating platter grooves */}
            <motion.g
              animate={{ rotate: 360 }}
              transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '116px 132px' }}
            >
              <circle cx="116" cy="132" r="82" strokeWidth="1" />
              <circle cx="116" cy="132" r="74" strokeWidth="0.8" strokeDasharray="2 7" strokeOpacity="0.8" />
              <circle cx="116" cy="132" r="56" strokeWidth="0.7" strokeOpacity="0.55" />
              <circle cx="116" cy="132" r="36" stroke="#FF1F2D" strokeWidth="1" strokeOpacity="0.45" strokeDasharray="12 8" />
              <line x1="116" y1="62" x2="116" y2="96" stroke="#FF1F2D" strokeWidth="1.2" strokeOpacity="0.6" />
              <circle cx="116" cy="132" r="14" strokeWidth="1" />
              <circle cx="116" cy="132" r="4" fill="#FF1F2D" fillOpacity="0.6" stroke="none" />
            </motion.g>
            {/* Tonearm */}
            <circle cx="212" cy="54" r="15" strokeWidth="1" />
            <circle cx="212" cy="54" r="5" stroke="#FF1F2D" strokeWidth="1" strokeOpacity="0.6" />
            <path d="M212 54 L204 148 L178 176" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="169" y="172" width="12" height="7" transform="rotate(-44 175 175)" stroke="#FF1F2D" strokeWidth="1" strokeOpacity="0.6" />
            {/* Tempo pitch slider ticks */}
            <line x1="214" y1="108" x2="214" y2="216" strokeWidth="0.8" strokeOpacity="0.55" />
            {[114, 128, 142, 156, 170, 184, 198, 212].map((y) => (
              <line key={y} x1="208" y1={y} x2="220" y2={y} strokeWidth={y === 156 ? '1.3' : '0.7'} stroke={y === 156 ? '#FF1F2D' : 'currentColor'} strokeOpacity={y === 156 ? '0.6' : '0.45'} />
            ))}
            <rect x="206" y="151" width="16" height="9" fill="#050506" stroke="#FF1F2D" strokeWidth="1" strokeOpacity="0.65" />
            {/* Cue / Play buttons */}
            <circle cx="40" cy="212" r="10" stroke="#FF1F2D" strokeWidth="1" strokeOpacity="0.5" />
            <circle cx="68" cy="212" r="10" strokeWidth="1" />
          </motion.svg>

          {/* Right flank: minimalist DJ mixer EQ knobs, crossfader & level bars */}
          <motion.svg
            viewBox="0 0 260 260"
            style={{ y: contentY }}
            initial={{ opacity: 0, x: 24 }}
            animate={ready ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.0, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block absolute right-[3%] xl:right-[5%] top-1/2 -translate-y-1/2 w-[210px] xl:w-[250px] h-auto text-white/[0.14]"
            fill="none"
            stroke="currentColor"
          >
            {/* Outer chassis frame */}
            <rect x="14" y="14" width="232" height="232" strokeWidth="1" strokeDasharray="6 6" />
            <path d="M14 34 H34 M226 14 V34 M14 226 H34 M226 246 V226" stroke="#FF1F2D" strokeWidth="1.5" strokeOpacity="0.45" />
            {/* Channel dividers */}
            <line x1="92" y1="26" x2="92" y2="188" strokeWidth="0.7" strokeOpacity="0.45" />
            <line x1="168" y1="26" x2="168" y2="188" strokeWidth="0.7" strokeOpacity="0.45" />
            {/* EQ Rotary Knobs (3 rows × 2 channels) */}
            {[54, 92, 130].map((cy, rowIdx) =>
              [56, 204].map((cx, colIdx) => (
                <g key={`${rowIdx}-${colIdx}`}>
                  <circle cx={cx} cy={cy} r="13" strokeWidth="1" />
                  <circle cx={cx} cy={cy} r="17" strokeDasharray="2 5" strokeWidth="0.7" strokeOpacity="0.55" />
                  <line
                    x1={cx}
                    y1={cy}
                    x2={cx + Math.cos((-2.1 + rowIdx * 0.7 + colIdx * 0.5)) * 11}
                    y2={cy + Math.sin((-2.1 + rowIdx * 0.7 + colIdx * 0.5)) * 11}
                    stroke={rowIdx === 0 ? '#FF1F2D' : 'currentColor'}
                    strokeWidth="1.4"
                    strokeOpacity={rowIdx === 0 ? '0.65' : '0.8'}
                  />
                </g>
              )),
            )}
            {/* Center VU meter bars */}
            {[110, 122, 138, 150].map((x, idx) => (
              <g key={x}>
                {[42, 54, 66, 78, 90, 102, 114, 126].map((y, barIdx) => {
                  const isRed = barIdx < 2;
                  return (
                    <motion.rect
                      key={y}
                      x={x - 3}
                      y={y}
                      width="6"
                      height="6"
                      fill={isRed ? '#FF1F2D' : 'currentColor'}
                      stroke="none"
                      initial={{ opacity: isRed ? 0.25 : 0.2 }}
                      animate={{ opacity: [0.18, isRed ? 0.72 : 0.55, 0.22] }}
                      transition={{
                        duration: 1.6 + (idx % 2) * 0.4,
                        delay: (7 - barIdx) * 0.08 + idx * 0.15,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />
                  );
                })}
              </g>
            ))}
            {/* Vertical channel faders */}
            {[56, 204].map((fx, i) => (
              <g key={fx}>
                <line x1={fx} y1="158" x2={fx} y2="188" strokeWidth="1" />
                <rect x={fx - 9} y={i === 0 ? 166 : 174} width="18" height="7" fill="#050506" stroke="currentColor" strokeWidth="1" />
              </g>
            ))}
            {/* Horizontal crossfader */}
            <line x1="68" y1="216" x2="192" y2="216" strokeWidth="1" strokeOpacity="0.65" />
            {[84, 106, 130, 154, 176].map((x) => (
              <line key={x} x1={x} y1="208" x2={x} y2="224" strokeWidth="0.7" strokeOpacity="0.45" />
            ))}
            <motion.rect
              x="120"
              y="207"
              width="20"
              height="18"
              fill="#050506"
              stroke="#FF1F2D"
              strokeWidth="1.2"
              strokeOpacity="0.7"
              animate={{ x: [104, 136, 114, 128, 104] }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.svg>

          {/* Subtle top-center studio headphones arc silhouette (visible across mobile & desktop!) */}
          <svg
            viewBox="0 0 320 90"
            className="absolute left-1/2 -translate-x-1/2 top-[76px] sm:top-[88px] w-[190px] sm:w-[240px] h-auto text-white/[0.11]"
            fill="none"
            stroke="currentColor"
          >
            <path d="M58 76 C58 24, 262 24, 262 76" strokeWidth="1.2" />
            <path d="M72 76 C72 34, 248 34, 248 76" strokeWidth="0.7" strokeDasharray="3 5" strokeOpacity="0.7" />
            <rect x="44" y="56" width="16" height="28" rx="4" stroke="#FF1F2D" strokeWidth="1" strokeOpacity="0.45" />
            <rect x="260" y="56" width="16" height="28" rx="4" stroke="#FF1F2D" strokeWidth="1" strokeOpacity="0.45" />
          </svg>
        </div>

        {/* Optional future hero video hook (remains inactive while heroVideoUrl is null) */}
        {siteConfig.heroVideoUrl && (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={siteConfig.heroPosterUrl}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
          >
            <source src={siteConfig.heroVideoUrl} type="video/mp4" />
          </video>
        )}

        {/* Centered monumental KEIN official logo + subordinate headline & actions */}
        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          className="relative z-20 mx-auto my-auto flex w-full max-w-[1200px] flex-col items-center px-5 text-center"
        >
          {/* Oversized official KEIN logo — dominant focal mark, noticeably larger than headline below */}
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={ready ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            <img
              src={siteConfig.logos.whiteOnTransparent}
              alt="DJ KEIN Official Logo"
              className="w-[min(86vw,340px)] sm:w-[min(70vw,500px)] lg:w-[min(64vw,620px)] h-auto object-contain drop-shadow-[0_0_55px_rgba(255,31,45,0.22)]"
              fetchPriority="high"
            />
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={ready ? { scaleX: 1, opacity: 1 } : {}}
              transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              aria-hidden="true"
              className="mt-5 sm:mt-6 h-[2px] w-24 sm:w-32 bg-crimson"
            />
          </motion.div>

          {/* Tagline intentionally scaled clearly below the dominant KEIN logo */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 sm:mt-6 font-display text-[1.95rem] sm:text-[2.65rem] lg:text-[3.1rem] leading-[0.94] tracking-[0.06em] text-white"
          >
            <span className="block">{siteConfig.heroHeadline[0]}</span>
            <span className="block text-crimson">{siteConfig.heroHeadline[1]}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.44 }}
            className="mt-4 max-w-xl font-heading text-[10px] sm:text-xs font-medium uppercase tracking-[0.26em] text-white/75"
          >
            {siteConfig.heroRoleLine}
          </motion.p>

          {/* Sharp zero-radius CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.52 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
          >
            <MagneticButton variant="white" size="md" onClick={onExplore}>
              Explore My World
            </MagneticButton>
            <MagneticButton variant="crimson" size="md" onClick={onBook}>
              Book DJ KEIN
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </motion.div>

          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : {}}
            transition={{ duration: 0.55, delay: 0.64 }}
            onClick={onListenPreview}
            className="mt-5 inline-flex items-center gap-2 font-heading text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-white/75 transition-colors hover:text-white"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/35 bg-obsidian/70 text-crimson">
              <Play className="h-2.5 w-2.5 fill-current ml-0.5" />
            </span>
            Listen To Pop × Kollywood Remix
          </motion.button>
        </motion.div>

        {/* Bottom corner stage metadata & fully visible scroll indicator */}
        <div className="relative z-20 mx-auto mt-6 flex w-full max-w-[1600px] items-end justify-between px-5 sm:px-8 lg:px-12 text-[10px] font-heading uppercase tracking-[0.24em] text-white/60">
          <div className="hidden sm:flex flex-col gap-0.5">
            <span className="text-white/90">07 Years</span>
            <span>Private Events Scene</span>
          </div>

          <button
            type="button"
            onClick={onExplore}
            aria-label="Scroll down to explore"
            className="mx-auto sm:mx-0 flex flex-col items-center gap-1.5 text-white/75 transition-colors hover:text-crimson"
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
            <span className="text-white/90">{siteConfig.regionLabel}</span>
            <span>Available For Bookings</span>
          </div>
        </div>
      </section>

      {/* Outlined Kinetic Marquee Bridge */}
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
