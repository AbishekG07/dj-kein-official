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
      className="relative overflow-hidden bg-charcoal py-24 sm:py-32 lg:py-40 border-t border-white/10"
    >
      {/* Monumental parallax background typography */}
      <div
        ref={bgTextRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-14 inset-x-0 flex justify-center whitespace-nowrap select-none overflow-hidden"
      >
        <span className="font-display text-stroke-white text-[18vw] leading-none tracking-[0.04em] opacity-30">
          READ THE CROWD · OWN THE NIGHT
        </span>
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left: Heading & Layered Photo Composition */}
          <div className="lg:col-span-6">
            <p className="flex items-center gap-3 font-heading text-xs font-semibold uppercase tracking-[0.26em] text-crimson">
              <span className="h-[1px] w-8 bg-crimson" aria-hidden="true" />
              06 — Live Performance Philosophy
            </p>
            <h2 className="mt-4 font-display text-6xl sm:text-7xl lg:text-[6.25rem] leading-[0.88] tracking-[0.02em] text-white">
              MUSIC THAT
              <span className="block text-crimson">MOVES PEOPLE.</span>
            </h2>
            <p className="mt-6 max-w-lg text-sm sm:text-base leading-relaxed text-white/68">
              Great DJing isn&apos;t a static playlist — it is live conversation. DJ KEIN reads tension, nostalgia, and tempo in real time, turning diverse crowds into one unified dance floor.
            </p>

            {/* Layered real artist photo composition */}
            <div className="mt-10 grid grid-cols-12 gap-4 items-end">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.48 }}
                className="col-span-7 overflow-hidden border border-white/15 bg-obsidian"
              >
                <img
                  src="/assets/events/dj-kein-controller-outdoor-action.jpg"
                  srcSet="/assets/events/dj-kein-controller-outdoor-action-md.jpg 598w, /assets/events/dj-kein-controller-outdoor-action.jpg 1063w"
                  sizes="(max-width: 1024px) 58vw, 28vw"
                  alt="DJ KEIN holding portable DJ controller rig"
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover object-[50%_20%] grade-obsidian"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className="col-span-5 flex flex-col gap-4"
              >
                <div className="overflow-hidden border border-crimson/50 bg-obsidian">
                  <img
                    src="/assets/hero/dj-kein-live-neon-booth-md.jpg"
                    alt="DJ KEIN Pioneer DJ neon booth"
                    loading="lazy"
                    className="aspect-square w-full object-cover object-[50%_32%]"
                  />
                </div>
                <div className="overflow-hidden border border-white/15 bg-obsidian">
                  <img
                    src="/assets/artist/dj-kein-portrait-shades-adjust-md.jpg"
                    alt="DJ KEIN portrait adjusting sunglasses"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover object-[50%_18%] grade-obsidian"
                  />
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right: Five Performance Pillars */}
          <div className="lg:col-span-6 lg:pt-20">
            <div className="divide-y divide-white/15 border-y border-white/15">
              {performanceStrengths.map((item, idx) => (
                <motion.div
                  key={item.code}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                  className="group py-7 flex gap-6 items-start"
                >
                  <span className="font-display text-4xl leading-none text-crimson pt-1">
                    {item.code}
                  </span>
                  <div>
                    <h3 className="font-display text-3xl sm:text-4xl tracking-[0.02em] text-white transition-colors group-hover:text-crimson">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/65">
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
