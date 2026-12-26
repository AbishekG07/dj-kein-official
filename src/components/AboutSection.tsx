import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { artistBio } from '../data/siteConfig';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  onBook: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onBook }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !imageWrapRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageWrapRef.current,
        { y: 40, scale: 1.04 },
        {
          y: -30,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-obsidian py-24 sm:py-32 lg:py-40"
    >
      {/* Decorative dot-matrix accent stripe inspired by reference */}
      <div
        aria-hidden="true"
        className="kein-matrix-dark pointer-events-none absolute right-0 top-12 hidden h-64 w-56 opacity-40 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-10 h-96 w-96 rounded-full bg-crimson/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left editorial portrait using real upright Traktor controller photo */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, clipPath: 'inset(8% 0 0 0)' }}
              whileInView={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden border border-white/15 bg-charcoal"
            >
              <div ref={imageWrapRef} className="aspect-[3/4] w-full overflow-hidden">
                <img
                  src="/assets/artist/dj-kein-traktor-controller-portrait.jpg"
                  srcSet="/assets/artist/dj-kein-traktor-controller-portrait-md.jpg 598w, /assets/artist/dj-kein-traktor-controller-portrait.jpg 1063w"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  alt="DJ KEIN working on a Traktor Kontrol S2 DJ controller with studio headphones"
                  loading="lazy"
                  className="h-full w-full object-cover object-[50%_18%] grade-crimson-noir transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/15 to-crimson/10" />
              <span className="absolute left-4 top-4 border border-white/25 bg-obsidian/75 px-2.5 py-1 font-heading text-[10px] uppercase tracking-[0.2em] text-white/90">
                Traktor S2
              </span>
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <div>
                  <p className="font-heading text-[10px] uppercase tracking-[0.26em] text-crimson">
                    Official Artist Frame
                  </p>
                  <p className="mt-1 font-display text-2xl tracking-[0.04em] text-white">
                    DJ KEIN · ON THE DECKS
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Offset secondary studio prep inset — cleanly stacked below on mobile/tablet, offset only on desktop */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-5 lg:mt-0 lg:absolute lg:-bottom-10 lg:-right-8 w-full max-w-[260px] lg:w-48 overflow-hidden border border-white/20 bg-obsidian shadow-2xl"
            >
              <img
                src="/assets/artist/dj-kein-headphones-prep-md.jpg"
                alt="DJ KEIN preparing studio monitoring headphones before a set"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-[50%_18%] grade-obsidian"
              />
              <div className="flex items-center justify-between px-3 py-2 text-[9px] font-heading uppercase tracking-[0.2em] text-white/70">
                <span>Cue Check</span>
                <span className="text-crimson">● Ready</span>
              </div>
            </motion.div>
          </div>

          {/* Right editorial biography */}
          <div className="lg:col-span-7 lg:pl-6">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 font-heading text-xs font-semibold uppercase tracking-[0.26em] text-crimson"
            >
              <span className="h-[1px] w-8 bg-crimson" aria-hidden="true" />
              {artistBio.eyebrow}
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 font-display text-6xl sm:text-7xl lg:text-[6.25rem] leading-[0.88] tracking-[0.02em] text-white"
            >
              {artistBio.title}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.16 }}
              className="mt-7 font-heading text-xl sm:text-2xl font-medium leading-[1.45] text-white/95"
            >
              {artistBio.lead}
            </motion.p>

            <div className="mt-6 space-y-4 text-sm sm:text-base leading-[1.8] text-white/68">
              {artistBio.paragraphs.map((p, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.22 + idx * 0.08 }}
                >
                  {p}
                </motion.p>
              ))}
            </div>

            {/* Verified Editorial Pillars (zero invented stats) */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.32 }}
              className="mt-10 grid grid-cols-1 sm:grid-cols-3 border-t border-white/15 pt-7 gap-6"
            >
              {artistBio.pillars.map((pillar) => (
                <div key={pillar.label} className="flex flex-col border-l border-crimson/60 pl-4">
                  <span className="font-heading text-[10px] uppercase tracking-[0.24em] text-white/45">
                    {pillar.label}
                  </span>
                  <div className="mt-1.5 flex items-baseline gap-1.5">
                    <span className="font-display text-4xl sm:text-5xl leading-none text-white">
                      {pillar.value}
                    </span>
                    <span className="font-heading text-[11px] font-semibold uppercase tracking-[0.18em] text-crimson">
                      {pillar.unit}
                    </span>
                  </div>
                  <span className="mt-1 text-xs text-white/60">{pillar.detail}</span>
                </div>
              ))}
            </motion.div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <MagneticButton variant="white" size="md" onClick={onBook}>
                Book DJ KEIN For Your Event
              </MagneticButton>
              <a
                href="#genres"
                className="font-heading text-xs uppercase tracking-[0.22em] text-white/65 transition-colors hover:text-crimson"
              >
                Explore Sound Profile →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
