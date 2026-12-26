import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { genres, GenreItem } from '../data/genres';

interface GenresSectionProps {
  onOpenFeaturedRemix: () => void;
}

const GenreArtwork: React.FC<{ style: GenreItem['patternStyle']; accent: string }> = ({
  style,
  accent,
}) => {
  switch (style) {
    case 'rings':
      return (
        <svg viewBox="0 0 240 240" className="h-full w-full opacity-55 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-12" aria-hidden="true">
          {[28, 52, 76, 100, 124].map((r, i) => (
            <circle
              key={r}
              cx="190"
              cy="120"
              r={r}
              fill="none"
              stroke={i % 2 === 0 ? accent : 'rgba(255,255,255,0.22)'}
              strokeWidth={i === 1 ? '2' : '1'}
              strokeDasharray={i === 2 ? '8 6' : undefined}
            />
          ))}
        </svg>
      );
    case 'bars':
      return (
        <svg viewBox="0 0 240 240" className="h-full w-full opacity-60 transition-transform duration-700 group-hover:translate-x-2" aria-hidden="true">
          {Array.from({ length: 14 }).map((_, i) => {
            const h = 30 + ((i * 37) % 130);
            return (
              <rect
                key={i}
                x={20 + i * 16}
                y={220 - h}
                width="6"
                height={h}
                fill={i % 3 === 0 ? accent : 'rgba(255,255,255,0.18)'}
              />
            );
          })}
        </svg>
      );
    case 'diamond':
      return (
        <svg viewBox="0 0 240 240" className="h-full w-full opacity-55 transition-transform duration-700 group-hover:rotate-45" aria-hidden="true">
          {[32, 58, 84, 110].map((s, i) => (
            <rect
              key={s}
              x={140 - s / 2}
              y={120 - s / 2}
              width={s}
              height={s}
              transform={`rotate(45 140 120)`}
              fill="none"
              stroke={i === 1 ? accent : 'rgba(255,255,255,0.24)'}
              strokeWidth={i === 1 ? '2' : '1'}
            />
          ))}
        </svg>
      );
    case 'prism':
      return (
        <svg viewBox="0 0 240 240" className="h-full w-full opacity-65 transition-transform duration-700 group-hover:scale-105" aria-hidden="true">
          <polygon points="150,20 230,210 70,210" fill="none" stroke={accent} strokeWidth="2" />
          <polygon points="150,55 205,195 95,195" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
          <line x1="0" y1="150" x2="240" y2="95" stroke={accent} strokeWidth="1" strokeOpacity="0.65" />
          <line x1="0" y1="168" x2="240" y2="128" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
        </svg>
      );
    case 'wave':
      return (
        <svg viewBox="0 0 240 240" className="h-full w-full opacity-60 transition-transform duration-700 group-hover:-translate-x-2" aria-hidden="true">
          {[0, 26, 52, 78].map((offset, i) => (
            <path
              key={offset}
              d={`M -10 ${90 + offset} Q 50 ${30 + offset}, 120 ${90 + offset} T 250 ${90 + offset}`}
              fill="none"
              stroke={i === 1 ? accent : 'rgba(255,255,255,0.22)'}
              strokeWidth={i === 1 ? '2' : '1'}
            />
          ))}
        </svg>
      );
    case 'vinyl':
      return (
        <svg viewBox="0 0 240 240" className="h-full w-full opacity-60 transition-transform duration-1000 group-hover:rotate-90" aria-hidden="true">
          <circle cx="170" cy="120" r="105" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
          <circle cx="170" cy="120" r="88" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="6" strokeDasharray="3 5" />
          <circle cx="170" cy="120" r="64" fill="none" stroke={accent} strokeWidth="1.5" strokeOpacity="0.7" />
          <circle cx="170" cy="120" r="30" fill="none" stroke={accent} strokeWidth="2" />
          <circle cx="170" cy="120" r="7" fill={accent} />
        </svg>
      );
    case 'grid':
      return (
        <svg viewBox="0 0 240 240" className="h-full w-full opacity-55 transition-transform duration-700 group-hover:scale-110" aria-hidden="true">
          {Array.from({ length: 6 }).map((_, r) =>
            Array.from({ length: 6 }).map((__, c) => (
              <path
                key={`${r}-${c}`}
                d={`M ${60 + c * 32} ${20 + r * 36} l 3 6 l 6 3 l -6 3 l -3 6 l -3 -6 l -6 -3 l 6 -3 z`}
                fill={(r + c) % 4 === 0 ? accent : 'rgba(255,255,255,0.18)'}
              />
            )),
          )}
        </svg>
      );
    case 'pulse':
    default:
      return (
        <svg viewBox="0 0 240 240" className="h-full w-full opacity-65 transition-transform duration-700 group-hover:scale-105" aria-hidden="true">
          <polyline
            points="0,125 55,125 75,65 95,180 120,40 145,165 165,95 185,125 240,125"
            fill="none"
            stroke={accent}
            strokeWidth="2.2"
          />
          <polyline
            points="0,145 70,145 92,102 114,190 138,85 160,158 182,145 240,145"
            fill="none"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1"
          />
        </svg>
      );
  }
};

export const GenresSection: React.FC<GenresSectionProps> = ({
  onOpenFeaturedRemix,
}) => {
  return (
    <section
      id="genres"
      className="relative overflow-hidden bg-charcoal py-24 sm:py-32 lg:py-36 border-t border-white/10"
    >
      <div className="kein-matrix-dark pointer-events-none absolute left-0 bottom-0 h-60 w-72 opacity-25" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 sm:pb-16 border-b border-white/15">
          <div>
            <p className="flex items-center gap-3 font-heading text-xs font-semibold uppercase tracking-[0.26em] text-crimson">
              <span className="h-[1px] w-8 bg-crimson" aria-hidden="true" />
              02 — Musical Identity
            </p>
            <h2 className="mt-5 font-display text-6xl sm:text-7xl lg:text-[6.25rem] leading-[0.88] tracking-[0.02em] text-white">
              MY SOUND.
              <span className="block text-stroke-white-strong">MY IDENTITY.</span>
            </h2>
          </div>

          <div className="max-w-md lg:text-right">
            <p className="text-sm sm:text-base leading-relaxed text-white/68">
              Seven core worlds blended seamlessly through harmonic phrasing and live crowd reading — anchored by signature Pop × Kollywood mashups.
            </p>
            <button
              type="button"
              onClick={onOpenFeaturedRemix}
              className="mt-3 inline-flex items-center gap-1.5 font-heading text-[11px] font-semibold uppercase tracking-[0.22em] text-crimson transition-colors hover:text-white"
            >
              Hear Pop × Kollywood Remix
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Expressive Typographic Poster Grid (no generic icon cards, no fake stock photos) */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/15 border border-white/15">
          {genres.map((genre, i) => {
            const isFeaturedMashup = genre.id === 'pop' || genre.id === 'indian-regional';
            const isWideCard = i === genres.length - 1;
            return (
              <motion.article
                key={genre.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.42, delay: (i % 4) * 0.04 }}
                className={`group relative flex min-h-[290px] sm:min-h-[320px] flex-col justify-between overflow-hidden bg-obsidian p-6 sm:p-7 transition-colors duration-300 hover:bg-[#0F0F13] ${
                  isWideCard ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                {/* Procedural editorial artwork layer */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                  <GenreArtwork style={genre.patternStyle} accent={genre.accent} />
                  <div
                    className="absolute inset-0 transition-opacity duration-500 opacity-0 group-hover:opacity-100"
                    style={{
                      background: `radial-gradient(circle at 80% 25%, ${genre.accent}24, transparent 62%)`,
                    }}
                  />
                </div>

                {/* Top metadata */}
                <div className="relative z-10 flex items-start justify-between gap-2">
                  <div>
                    <span className="font-heading text-[11px] font-semibold tracking-[0.24em] text-crimson">
                      {genre.index}
                    </span>
                    <p className="mt-1 font-heading text-[10px] uppercase tracking-[0.2em] text-white/50">
                      {genre.bpmRange}
                    </p>
                  </div>

                  {/* Energy bar */}
                  <div className="flex items-end gap-[3px] h-4" aria-label={`Energy ${genre.energy} out of 5`}>
                    {[1, 2, 3, 4, 5].map((lvl) => (
                      <span
                        key={lvl}
                        className="w-[3px] transition-colors"
                        style={{
                          height: `${lvl * 3 + 2}px`,
                          backgroundColor: lvl <= genre.energy ? genre.accent : 'rgba(255,255,255,0.16)',
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Center / bottom expressive typography */}
                <div className="relative z-10 mt-10">
                  <h3 className="font-display text-5xl sm:text-[3.4rem] leading-[0.88] tracking-[0.02em] text-white transition-transform duration-300 group-hover:translate-x-1">
                    {genre.title}
                  </h3>
                  <p className="mt-2 font-heading text-[10px] font-semibold uppercase tracking-[0.2em] text-white/55">
                    {genre.subtitle}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-white/65">
                    {genre.description}
                  </p>

                  {isFeaturedMashup && (
                    <div className="mt-5 border-t border-white/12 pt-4">
                      <button
                        type="button"
                        onClick={onOpenFeaturedRemix}
                        className="inline-flex items-center gap-1.5 font-heading text-[10px] font-semibold uppercase tracking-[0.22em] text-crimson transition-colors hover:text-white"
                      >
                        Featured In Pop × Kollywood Remix
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
