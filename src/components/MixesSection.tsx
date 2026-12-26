import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Instagram } from 'lucide-react';
import { embedPlatforms, featuredRemixes } from '../data/mixes';
import { MagneticButton } from './MagneticButton';

export const MixesSection: React.FC = () => {
  const [tab, setTab] = useState<'featured' | 'platforms'>('featured');
  const primaryRemix = featuredRemixes[0];

  return (
    <section
      id="mixes"
      data-header-theme="light"
      className="relative overflow-hidden bg-chalk text-obsidian py-24 sm:py-32 lg:py-36"
    >
      {/* Signature geometric dot-matrix pattern echoed from reference frames 00:07–00:10 */}
      <div className="kein-matrix-light pointer-events-none absolute inset-x-0 top-0 h-20 opacity-60" aria-hidden="true" />
      <div className="kein-matrix-light pointer-events-none absolute inset-x-0 bottom-0 h-20 opacity-60" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Editorial Stark-Light Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-obsidian/15">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-3 font-heading text-xs font-semibold uppercase tracking-[0.26em] text-crimson">
              <span className="h-[1px] w-8 bg-crimson" aria-hidden="true" />
              04 — Featured Audio Remix
            </p>
            <h2 className="mt-4 font-display text-6xl sm:text-7xl lg:text-[6rem] leading-[0.88] tracking-[0.02em] text-obsidian">
              TUNED INTO
              <span className="block">MY WORLD.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col lg:items-end gap-5">
            <p className="text-sm sm:text-base leading-relaxed text-obsidian/70 lg:text-right max-w-md">
              Stream DJ KEIN&apos;s featured Pop × Kollywood remix directly from Instagram below — authentic artist audio, with upcoming platforms ready to connect as new sets drop.
            </p>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setTab('featured')}
                className={`px-5 py-2.5 font-heading text-[11px] font-bold uppercase tracking-[0.2em] border transition-colors ${
                  tab === 'featured'
                    ? 'bg-obsidian text-white border-obsidian'
                    : 'bg-transparent text-obsidian border-obsidian/30 hover:border-obsidian'
                }`}
              >
                Pop × Kollywood
              </button>
              <button
                type="button"
                onClick={() => setTab('platforms')}
                className={`px-5 py-2.5 font-heading text-[11px] font-bold uppercase tracking-[0.2em] border transition-colors ${
                  tab === 'platforms'
                    ? 'bg-obsidian text-white border-obsidian'
                    : 'bg-transparent text-obsidian border-obsidian/30 hover:border-obsidian'
                }`}
              >
                More Platforms
              </button>
            </div>
          </div>
        </div>

        {tab === 'featured' ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.5 }}
            className="mt-10 grid grid-cols-1 lg:grid-cols-12 border border-obsidian bg-white shadow-[0_24px_60px_rgba(5,5,6,0.08)]"
          >
            {/* Left Artwork & Track Editorial Info */}
            <div className="lg:col-span-6 flex flex-col justify-between bg-obsidian text-white">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={primaryRemix.cover}
                  srcSet={`${primaryRemix.coverMobile} 900w, ${primaryRemix.cover} 1600w`}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  alt={primaryRemix.title}
                  style={{ objectPosition: primaryRemix.coverPosition || 'center 32%' }}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/35 to-transparent" />
                <div className="absolute left-6 top-6 inline-flex items-center gap-2 border border-white/30 bg-obsidian/75 backdrop-blur-sm px-3 py-1.5 font-heading text-[10px] font-semibold uppercase tracking-[0.22em] text-white">
                  <Instagram className="h-3.5 w-3.5 text-crimson" />
                  Official Remix Post
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8 lg:p-10">
                <div>
                  <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.24em] text-crimson">
                    {primaryRemix.genre}
                  </p>
                  <h3 className="mt-2 font-display text-5xl sm:text-6xl leading-[0.9] tracking-[0.02em] text-white">
                    {primaryRemix.title}
                  </h3>
                  <p className="mt-2 font-heading text-xs uppercase tracking-[0.18em] text-white/55">
                    {primaryRemix.subtitle}
                  </p>
                  <p className="mt-5 max-w-lg text-sm sm:text-base leading-relaxed text-white/75">
                    {primaryRemix.description}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/15 pt-6">
                  <MagneticButton
                    variant="crimson"
                    size="md"
                    href={primaryRemix.postUrl}
                    external
                  >
                    <Instagram className="h-4 w-4" />
                    Open On Instagram
                    <ArrowUpRight className="h-4 w-4" />
                  </MagneticButton>

                  <span className="font-heading text-[10px] uppercase tracking-[0.2em] text-white/45">
                    <span className="hidden lg:inline">Use audio controls in the embed player →</span>
                    <span className="lg:hidden">Use audio controls in the embed player ↓</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Right Official Instagram Embed Player */}
            <div className="lg:col-span-6 flex flex-col justify-center bg-chalk p-4 sm:p-6 lg:p-8">
              <div className="relative mx-auto w-full max-w-[500px] overflow-hidden border border-obsidian/15 bg-obsidian shadow-sm">
                {/* Tasteful fallback rendered underneath if a browser blocker/policy prevents cross-origin Instagram embeds */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center text-white">
                  <span className="flex h-12 w-12 items-center justify-center border border-crimson/60 bg-charcoal text-crimson">
                    <Instagram className="h-5 w-5" />
                  </span>
                  <p className="mt-4 font-heading text-[10px] font-semibold uppercase tracking-[0.24em] text-crimson">
                    Instagram Player
                  </p>
                  <p className="mt-2 font-display text-3xl tracking-[0.02em] text-white">
                    {primaryRemix.title}
                  </p>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-white/65">
                    If your browser blocks embedded Instagram audio players, tap below to play directly on Instagram.
                  </p>
                  <a
                    href={primaryRemix.postUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 bg-crimson px-5 py-2.5 font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-obsidian"
                  >
                    <Instagram className="h-3.5 w-3.5" />
                    Listen On Instagram
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                <iframe
                  title="DJ KEIN — Pop x Kollywood Remix on Instagram"
                  src={primaryRemix.embedUrl}
                  className="relative z-10 block h-[560px] sm:h-[620px] w-full border-0 bg-transparent"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  loading="lazy"
                />
              </div>
              <p className="mt-4 text-center text-[11px] text-obsidian/55">
                If Instagram restricts playback inside your browser,{' '}
                <a
                  href={primaryRemix.postUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-obsidian underline decoration-crimson underline-offset-4 hover:text-crimson transition-colors"
                >
                  listen directly on Instagram
                </a>
                .
              </p>
            </div>
          </motion.div>
        ) : (
          /* Future embed-ready platform slots */
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {embedPlatforms.map((platform) => (
              <div
                key={platform.id}
                className="border border-obsidian/20 bg-white p-7 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-4xl tracking-[0.02em] text-obsidian">
                      {platform.name}
                    </h3>
                    <span className="border border-obsidian/20 bg-chalk px-2.5 py-1 font-heading text-[10px] uppercase tracking-[0.2em] text-obsidian/70">
                      {platform.status}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-obsidian/68">
                    {platform.hint}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-obsidian/12 pt-4 text-[11px] font-heading uppercase tracking-[0.18em] text-obsidian/55">
                  <span>Integration Ready</span>
                  <ExternalLink className="h-3.5 w-3.5 text-crimson shrink-0" />
                </div>
              </div>
            ))}
            <div className="sm:col-span-2 flex justify-center pt-4">
              <MagneticButton variant="black" size="md" onClick={() => setTab('featured')}>
                Back To Pop × Kollywood Remix
              </MagneticButton>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
