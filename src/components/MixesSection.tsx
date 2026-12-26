import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { featuredRemixes } from '../data/mixes';
import { MagneticButton } from './MagneticButton';

export const MixesSection: React.FC = () => {
  const primaryRemix = featuredRemixes[0];

  return (
    <section
      id="mixes"
      data-header-theme="light"
      className="relative overflow-hidden bg-chalk text-obsidian py-24 sm:py-32 lg:py-36"
    >
      {/* Signature geometric dot-matrix pattern echoed from reference frames */}
      <div className="kein-matrix-light pointer-events-none absolute inset-x-0 top-0 h-20 opacity-60" aria-hidden="true" />
      <div className="kein-matrix-light pointer-events-none absolute inset-x-0 bottom-0 h-20 opacity-60" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Editorial Stark-Light Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-obsidian/15">
          <div>
            <p className="flex items-center gap-3 font-heading text-xs font-semibold uppercase tracking-[0.26em] text-crimson">
              <span className="h-[1px] w-8 bg-crimson" aria-hidden="true" />
              03 — Featured Audio Remix
            </p>
            <h2 className="mt-4 font-display text-6xl sm:text-7xl lg:text-[6rem] leading-[0.88] tracking-[0.02em] text-obsidian">
              TUNED INTO
              <span className="block">MY WORLD.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-obsidian/70 lg:text-right max-w-md">
            Stream DJ KEIN&apos;s featured Pop × Kollywood remix directly on Instagram — authentic artist audio, presented in full keeping with the DJ KEIN visual identity.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.5 }}
          className="mt-10 grid grid-cols-1 lg:grid-cols-12 border border-obsidian bg-obsidian text-white shadow-[0_24px_60px_rgba(5,5,6,0.12)]"
        >
          {/* Left Artwork */}
          <div className="relative lg:col-span-6 aspect-[16/11] lg:aspect-auto lg:min-h-[460px] w-full overflow-hidden">
            <img
              src={primaryRemix.cover}
              srcSet={`${primaryRemix.coverMobile} 900w, ${primaryRemix.cover} 1600w`}
              sizes="(max-width: 1024px) 100vw, 50vw"
              alt={primaryRemix.title}
              style={{ objectPosition: primaryRemix.coverPosition || 'center 32%' }}
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-obsidian/15 lg:to-obsidian/90" />
            <div className="absolute left-6 top-6 inline-flex items-center gap-2 border border-white/30 bg-obsidian/75 backdrop-blur-sm px-3 py-1.5 font-heading text-[10px] font-semibold uppercase tracking-[0.22em] text-white">
              <Instagram className="h-3.5 w-3.5 text-crimson" />
              Official Remix Post
            </div>
          </div>

          {/* Right Editorial Details & Direct Instagram Redirect Only */}
          <div className="relative lg:col-span-6 flex flex-col justify-between p-7 sm:p-10 lg:p-14">
            <div className="kein-matrix-dark pointer-events-none absolute right-0 top-0 h-44 w-44 opacity-20" aria-hidden="true" />

            <div className="relative">
              <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.24em] text-crimson">
                {primaryRemix.genre}
              </p>
              <h3 className="mt-3 font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.88] tracking-[0.02em] text-white">
                {primaryRemix.title}
              </h3>
              <p className="mt-3 font-heading text-xs uppercase tracking-[0.2em] text-white/60">
                {primaryRemix.subtitle}
              </p>
              <p className="mt-6 max-w-lg text-sm sm:text-base leading-relaxed text-white/75">
                {primaryRemix.description}
              </p>

              {/* Minimal architectural waveform accent matching site theme */}
              <div className="mt-8 flex items-end gap-[4px] h-8 opacity-80" aria-hidden="true">
                {[12, 22, 16, 28, 18, 30, 14, 24, 20, 32, 16, 22, 12, 26, 18, 28, 14, 20].map(
                  (h, i) => (
                    <span
                      key={i}
                      className={`w-[3px] ${i % 4 === 0 ? 'bg-crimson' : 'bg-white/30'}`}
                      style={{ height: `${h}px` }}
                    />
                  ),
                )}
              </div>
            </div>

            <div className="relative mt-10 flex flex-wrap items-center gap-4 border-t border-white/15 pt-7">
              <MagneticButton
                variant="crimson"
                size="lg"
                href={primaryRemix.postUrl}
                external
              >
                <Instagram className="h-4 w-4" />
                Listen On Instagram
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
              <span className="font-heading text-[10px] uppercase tracking-[0.22em] text-white/45">
                Redirects to @djkeinofficial
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
