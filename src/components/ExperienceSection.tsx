import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { performanceStrengths } from '../data/siteConfig';

gsap.registerPlugin(ScrollTrigger);

export const ExperienceSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !bgTextRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgTextRef.current,
        { xPercent: -6 },
        {
          xPercent: 6,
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
      id="experience"
      ref={sectionRef}
      className="relative overflow-hidden bg-charcoal py-24 sm:py-32 lg:py-36 border-t border-white/10"
    >
      {/* Monumental parallax background typography */}
      <div
        ref={bgTextRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-14 inset-x-0 flex justify-center whitespace-nowrap select-none overflow-hidden"
      >
        <span className="font-display text-stroke-white text-[18vw] leading-none tracking-[0.04em] opacity-25">
          READ THE CROWD · OWN THE NIGHT
        </span>
      </div>

      <div className="kein-matrix-dark pointer-events-none absolute right-0 bottom-0 h-56 w-72 opacity-20" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Clean Editorial Typography (no images) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="flex items-center gap-3 font-heading text-xs font-semibold uppercase tracking-[0.26em] text-crimson">
              <span className="h-[1px] w-8 bg-crimson" aria-hidden="true" />
              05 — Live Performance Philosophy
            </p>
            <h2 className="mt-4 font-display text-6xl sm:text-7xl lg:text-[6.25rem] leading-[0.88] tracking-[0.02em] text-white">
              MUSIC THAT
              <span className="block text-crimson">MOVES PEOPLE.</span>
            </h2>
            <p className="mt-6 max-w-lg text-sm sm:text-base leading-relaxed text-white/68">
              Great DJing isn&apos;t a static playlist — it is live conversation. DJ KEIN reads tension, nostalgia, and tempo in real time, turning diverse crowds into one unified dance floor.
            </p>
            <div className="mt-8 h-[2px] w-20 bg-crimson" aria-hidden="true" />
          </div>

          {/* Right: Five Performance Pillars */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-white/15 border-y border-white/15">
              {performanceStrengths.map((item, idx) => (
                <motion.div
                  key={item.code}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                  className="group py-7 sm:py-8 flex gap-6 sm:gap-8 items-start"
                >
                  <span className="font-display text-4xl sm:text-5xl leading-none text-crimson pt-1">
                    {item.code}
                  </span>
                  <div>
                    <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-[0.02em] text-white transition-colors group-hover:text-crimson">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm sm:text-base leading-relaxed text-white/65">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
