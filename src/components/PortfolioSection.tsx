import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Film,
  ImagePlus,
  Instagram,
  Maximize2,
  MessageCircle,
  X,
} from 'lucide-react';
import { portfolioCategories, portfolioItems, PortfolioCategory, PortfolioItem } from '../data/portfolio';
import { siteConfig } from '../data/siteConfig';

export const PortfolioSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All Media');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showOriginalColor, setShowOriginalColor] = useState(true);

  const filteredItems =
    activeCategory === 'All Media'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

  // Count helper for honest transparent tabs
  const countFor = (cat: PortfolioCategory) =>
    cat === 'All Media'
      ? portfolioItems.length
      : portfolioItems.filter((i) => i.category === cat).length;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length,
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length,
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIndex, filteredItems.length]);

  const activeItem: PortfolioItem | null =
    lightboxIndex !== null && filteredItems[lightboxIndex] ? filteredItems[lightboxIndex] : null;

  const isVideoArchive = activeCategory === 'Videos';

  return (
    <section
      id="portfolio"
      className="relative overflow-hidden bg-obsidian py-24 sm:py-32 lg:py-40 border-t border-white/10"
    >
      <div className="pointer-events-none absolute right-10 top-1/3 h-80 w-80 rounded-full bg-crimson/10 blur-[120px]" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <p className="flex items-center gap-3 font-heading text-xs font-semibold uppercase tracking-[0.26em] text-crimson">
              <span className="h-[1px] w-8 bg-crimson" aria-hidden="true" />
              03 — Selected Works & Official Archive
            </p>
            <h2 className="mt-5 font-display text-6xl sm:text-7xl lg:text-[6rem] leading-[0.88] tracking-[0.02em] text-white">
              THE NIGHTS. THE ENERGY.
              <span className="block text-crimson">THE MEMORIES.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base leading-relaxed text-white/65 lg:text-right">
            Every photograph shown below comes directly from the official DJ KEIN asset folder — zero stock photography or fabricated event captions.
          </p>
        </div>

        {/* Category Filter Tabs (wraps cleanly on desktop so zero labels clip; swipeable on phones) */}
        <div
          role="tablist"
          aria-label="Filter media archive"
          className="no-scrollbar mt-10 flex items-center gap-2 overflow-x-auto md:flex-wrap md:overflow-visible pb-3 border-b border-white/15"
        >
          {portfolioCategories.map((cat) => {
            const count = countFor(cat);
            const selected = activeCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`shrink-0 inline-flex items-center gap-1.5 border px-3.5 py-2 font-heading text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors duration-250 ${
                  selected
                    ? 'border-crimson bg-crimson text-white'
                    : count > 0
                      ? 'border-white/20 bg-transparent text-white/80 hover:border-white hover:text-white'
                      : 'border-white/10 bg-transparent text-white/40 hover:border-white/30 hover:text-white/75'
                }`}
              >
                <span>{cat}</span>
                <span className={`text-[9px] ${selected ? 'text-white/90' : 'text-white/40'}`}>
                  {String(count).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>

        {/* Gallery Grid OR Honest Upload-Ready Archive Slot */}
        <AnimatePresence mode="wait">
          {filteredItems.length > 0 ? (
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5"
            >
              {filteredItems.map((item, idx) => {
                // Editorial bento spans on desktop when viewing All Media
                const isAll = activeCategory === 'All Media';
                let spanClass = 'lg:col-span-4';
                let heightClass = 'aspect-[4/3]';
                if (isAll) {
                  if (idx === 0) {
                    spanClass = 'lg:col-span-7';
                    heightClass = 'aspect-[16/12] lg:aspect-auto lg:h-[520px]';
                  } else if (idx === 1) {
                    spanClass = 'lg:col-span-5';
                    heightClass = 'aspect-[3/4] lg:aspect-auto lg:h-[520px]';
                  } else if (idx === 2 || idx === 4) {
                    spanClass = 'lg:col-span-4';
                    heightClass = 'aspect-[3/4] lg:h-[440px]';
                  } else if (idx === 3) {
                    spanClass = 'lg:col-span-4';
                    heightClass = 'aspect-[4/3] lg:h-[440px]';
                  } else {
                    spanClass = 'lg:col-span-4';
                    heightClass = 'aspect-[4/3] lg:h-[310px]';
                  }
                } else {
                  spanClass = 'lg:col-span-6';
                  heightClass = item.aspect === 'portrait' ? 'aspect-[4/5] max-h-[540px]' : 'aspect-[4/3]';
                }

                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={{ duration: 0.42, delay: (idx % 3) * 0.04 }}
                    className={`${spanClass} group relative overflow-hidden border border-white/15 bg-charcoal text-left focus-visible:ring-2 focus-visible:ring-crimson`}
                    aria-label={`Open ${item.title} in full-screen viewer`}
                  >
                    <div className={`w-full ${heightClass} overflow-hidden`}>
                      <img
                        src={item.src}
                        srcSet={`${item.srcMobile} 900w, ${item.src} 1600w`}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 45vw"
                        alt={item.title}
                        loading="lazy"
                        style={{ objectPosition: item.objectPosition || 'center' }}
                        className={`h-full w-full object-cover transition-all duration-700 group-hover:scale-105 ${
                          idx === 0
                            ? 'brightness-[0.95] contrast-[1.05]'
                            : 'grade-obsidian group-hover:grayscale-0 group-hover:brightness-100'
                        }`}
                      />
                    </div>

                    {/* Gradient & editorial caption bar */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/15 to-transparent" />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-crimson transition-transform duration-500 group-hover:scale-x-100" />

                    <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                      <span className="border border-white/25 bg-obsidian/70 backdrop-blur-sm px-2.5 py-1 font-heading text-[9px] uppercase tracking-[0.22em] text-white/90">
                        {item.category}
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center border border-white/30 bg-obsidian/65 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    <div className="absolute inset-x-5 bottom-5">
                      <p className="font-heading text-[10px] uppercase tracking-[0.22em] text-crimson">
                        {item.sourceLabel} · {item.dimensions}
                      </p>
                      <h3 className="mt-1 font-display text-2xl sm:text-3xl leading-none tracking-[0.03em] text-white">
                        {item.title}
                      </h3>
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key={`empty-${activeCategory}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="mt-10 relative overflow-hidden border border-dashed border-white/25 bg-charcoal px-6 py-16 sm:py-20 text-center"
            >
              <div className="kein-matrix-dark pointer-events-none absolute inset-0 opacity-20" />
              <div className="relative mx-auto max-w-xl flex flex-col items-center">
                <span className="flex h-14 w-14 items-center justify-center border border-crimson/50 bg-obsidian text-crimson">
                  {isVideoArchive ? <Film className="h-6 w-6" /> : <ImagePlus className="h-6 w-6" />}
                </span>
                <p className="mt-6 font-heading text-[11px] font-semibold uppercase tracking-[0.26em] text-crimson">
                  Official Media Slot — Upload Ready
                </p>
                <h3 className="mt-2 font-display text-4xl sm:text-5xl tracking-[0.02em] text-white">
                  {activeCategory.toUpperCase()} ARCHIVE PENDING
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-white/65">
                  Verified {activeCategory.toLowerCase()} {isVideoArchive ? 'performance reels' : 'event photographs'} will appear here as soon as they are published. Rather than displaying unrelated stock images, this archive slot stays reserved for genuine DJ KEIN moments.
                </p>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={siteConfig.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white/30 bg-white px-5 py-2.5 font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-obsidian transition-colors hover:bg-crimson hover:border-crimson hover:text-white"
                  >
                    <Instagram className="h-3.5 w-3.5" />
                    Check Instagram Reels
                  </a>
                  <a
                    href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
                      `Hi DJ KEIN, could you share sample ${activeCategory} clips or photos for our event enquiry?`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white/30 px-5 py-2.5 font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:border-crimson hover:text-crimson"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Request Private Reel
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Full-Screen Media Lightbox */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-[220] flex flex-col justify-between bg-obsidian/96 backdrop-blur-md p-4 sm:p-8"
          >
            {/* Top bar */}
            <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4">
              <div>
                <p className="font-heading text-[10px] uppercase tracking-[0.24em] text-crimson">
                  {activeItem.category} · {String(lightboxIndex + 1).padStart(2, '0')} / {String(filteredItems.length).padStart(2, '0')}
                </p>
                <h3 className="mt-1 font-display text-2xl sm:text-3xl text-white">
                  {activeItem.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => setShowOriginalColor((v) => !v)}
                  className="inline-flex items-center gap-2 border border-white/25 px-3 py-2 font-heading text-[10px] uppercase tracking-[0.2em] text-white/85 transition-colors hover:border-crimson hover:text-crimson"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{showOriginalColor ? 'Original Color' : 'Editorial B&W'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="flex h-10 w-10 items-center justify-center border border-white/25 text-white transition-colors hover:border-crimson hover:bg-crimson"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Image viewport */}
            <div className="relative my-auto flex flex-1 items-center justify-center overflow-hidden py-4">
              {filteredItems.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length)
                  }
                  aria-label="Previous media"
                  className="absolute left-0 sm:left-2 z-10 flex h-11 w-11 items-center justify-center border border-white/25 bg-obsidian/70 text-white transition-colors hover:border-crimson hover:bg-crimson"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}

              <motion.img
                key={activeItem.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                src={activeItem.src}
                alt={activeItem.title}
                className={`max-h-[70vh] max-w-full object-contain border border-white/15 ${
                  showOriginalColor ? '' : 'grade-obsidian'
                }`}
              />

              {filteredItems.length > 1 && (
                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredItems.length)}
                  aria-label="Next media"
                  className="absolute right-0 sm:right-2 z-10 flex h-11 w-11 items-center justify-center border border-white/25 bg-obsidian/70 text-white transition-colors hover:border-crimson hover:bg-crimson"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}
            </div>

            {/* Caption footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4 text-xs text-white/65">
              <p className="max-w-2xl">{activeItem.caption}</p>
              <p className="font-heading text-[10px] uppercase tracking-[0.22em] text-white/45">
                {activeItem.dimensions} · Use ← / → keys · Esc to close
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
