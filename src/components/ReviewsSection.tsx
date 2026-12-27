import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  LayoutGrid,
  Star,
} from 'lucide-react';
import {
  getEligibleReviews,
  googleReviewsConfig,
  publishedReviews,
  samplePreviewReviews,
} from '../data/reviews';
import { ReviewCard } from './ReviewCard';
import { MagneticButton } from './MagneticButton';

interface ReviewsSectionProps {
  onBook: () => void;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ onBook }) => {
  const verifiedReviews = useMemo(
    () => getEligibleReviews(publishedReviews, { allowSamplePreview: false }),
    [],
  );
  const sampleReviews = useMemo(
    () => getEligibleReviews(samplePreviewReviews, { allowSamplePreview: true }),
    [],
  );

  const hasVerifiedReviews = verifiedReviews.length > 0;
  const [showSamplePreview, setShowSamplePreview] = useState(false);
  const [showAllGrid, setShowAllGrid] = useState(false);
  const [paused, setPaused] = useState(false);
  const [pageIndex, setPageIndex] = useState(0);
  const [perView, setPerView] = useState(3);
  const touchStartX = useRef<number | null>(null);

  const activeReviews = hasVerifiedReviews
    ? verifiedReviews
    : showSamplePreview
      ? sampleReviews
      : [];

  // Responsive cards per slide: 1 mobile, 2 tablet, 3 desktop
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w < 768) setPerView(1);
      else if (w < 1024) setPerView(2);
      else setPerView(3);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const totalPages = Math.max(1, Math.ceil(activeReviews.length / perView));

  useEffect(() => {
    setPageIndex((prev) => (prev >= totalPages ? 0 : prev));
  }, [totalPages]);

  const goNext = useCallback(() => {
    setPageIndex((prev) => (prev + 1) % totalPages);
  }, [totalPages]);

  const goPrev = useCallback(() => {
    setPageIndex((prev) => (prev - 1 + totalPages) % totalPages);
  }, [totalPages]);

  // Comfortable auto-rotation that pauses on interaction, reduced motion, or single page
  useEffect(() => {
    if (paused || showAllGrid || totalPages <= 1 || activeReviews.length === 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(goNext, 5600);
    return () => window.clearInterval(timer);
  }, [paused, showAllGrid, totalPages, activeReviews.length, goNext]);

  const visibleSlice = activeReviews.slice(pageIndex * perView, pageIndex * perView + perView);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
    setPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || totalPages <= 1) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (delta < -45) goNext();
    else if (delta > 45) goPrev();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (totalPages <= 1) return;
    if (e.key === 'ArrowRight') {
      setPaused(true);
      goNext();
    } else if (e.key === 'ArrowLeft') {
      setPaused(true);
      goPrev();
    }
  };

  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-obsidian py-24 sm:py-32 lg:py-36 border-t border-white/10"
      aria-labelledby="reviews-heading"
    >
      {/* Subtle atmospheric accents matching existing DJ KEIN obsidian + crimson tokens */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-20 h-96 w-96 rounded-full bg-crimson/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="kein-matrix-dark pointer-events-none absolute inset-x-0 top-0 h-14 opacity-25"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header + Compact Trust Indicator */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-white/15">
          <div className="max-w-3xl">
            <p className="flex items-center gap-3 font-heading text-xs font-semibold uppercase tracking-[0.26em] text-crimson">
              <span className="h-[1px] w-8 bg-crimson" aria-hidden="true" />
              06 — Google Reviews
            </p>
            <h2
              id="reviews-heading"
              className="mt-4 font-display text-6xl sm:text-7xl lg:text-[6rem] leading-[0.88] tracking-[0.02em] text-white"
            >
              THE LOVE BEHIND
              <span className="block text-crimson">THE MUSIC.</span>
            </h2>
            <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-white/68">
              Every event has a story. Every dance floor has a memory. Here&apos;s what people have to say about their experience with DJ KEIN.
            </p>
          </div>

          {/* Trust Indicator — NEVER invents rating or count */}
          <div className="flex flex-col items-start lg:items-end gap-4 shrink-0">
            <a
              href={googleReviewsConfig.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3.5 border border-white/20 bg-charcoal px-5 py-3.5 transition-colors hover:border-crimson"
            >
              <div className="flex items-center gap-0.5 text-crimson" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <span className="h-4 w-[1px] bg-white/15" aria-hidden="true" />
              <div className="text-left">
                <p className="font-heading text-[10px] font-bold uppercase tracking-[0.22em] text-white group-hover:text-crimson transition-colors">
                  5-Star Experiences
                </p>
                <p className="text-[10px] font-heading uppercase tracking-[0.16em] text-white/50">
                  {googleReviewsConfig.overallRating !== null && googleReviewsConfig.totalReviewCount !== null
                    ? `${googleReviewsConfig.overallRating.toFixed(1)} · ${googleReviewsConfig.totalReviewCount} Google Reviews`
                    : 'Verified on Google Business Profile'}
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 text-white/45 group-hover:text-crimson transition-colors" />
            </a>

            {!hasVerifiedReviews && (
              <button
                type="button"
                onClick={() => {
                  setShowSamplePreview((v) => !v);
                  setPageIndex(0);
                }}
                className="inline-flex items-center gap-2 font-heading text-[10px] font-semibold uppercase tracking-[0.2em] text-white/55 transition-colors hover:text-crimson"
              >
                {showSamplePreview ? (
                  <>
                    <EyeOff className="h-3.5 w-3.5 text-crimson" />
                    Hide Sample Carousel Preview
                  </>
                ) : (
                  <>
                    <Eye className="h-3.5 w-3.5 text-crimson" />
                    Preview Carousel Layout
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Review Carousel / Grid OR Honest Verified-Profile Card */}
        {activeReviews.length > 0 ? (
          <div
            className="mt-10"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
            onKeyDown={handleKeyDown}
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label="5-star Google customer reviews"
          >
            {!hasVerifiedReviews && showSamplePreview && (
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border border-dashed border-crimson/50 bg-crimson/5 px-5 py-3 text-xs text-white/75">
                <p>
                  <span className="font-heading font-semibold uppercase tracking-[0.18em] text-crimson mr-2">
                    Sample Preview Mode
                  </span>
                  These cards demonstrate the layout and interactions. Only genuine, verified 5-star Google reviews appear on the published site.
                </p>
              </div>
            )}

            {showAllGrid ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activeReviews.map((rev) => (
                  <ReviewCard key={rev.id} review={rev} fallbackUrl={googleReviewsConfig.profileUrl} />
                ))}
              </div>
            ) : (
              <div onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${showSamplePreview ? 'sample' : 'verified'}-${pageIndex}-${perView}`}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                  >
                    {visibleSlice.map((rev) => (
                      <ReviewCard
                        key={rev.id}
                        review={rev}
                        fallbackUrl={googleReviewsConfig.profileUrl}
                      />
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            )}

            {/* Carousel Controls + Pagination Dots + Optional View All Toggle */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
              <div className="flex items-center gap-4">
                {!showAllGrid && totalPages > 1 && (
                  <>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setPaused(true);
                          goPrev();
                        }}
                        aria-label="Previous reviews"
                        className="flex h-10 w-10 items-center justify-center border border-white/25 bg-charcoal text-white transition-colors hover:border-crimson hover:bg-crimson"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setPaused(true);
                          goNext();
                        }}
                        aria-label="Next reviews"
                        className="flex h-10 w-10 items-center justify-center border border-white/25 bg-charcoal text-white transition-colors hover:border-crimson hover:bg-crimson"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Pagination dots */}
                    <div className="flex items-center gap-2" role="tablist" aria-label="Review pages">
                      {Array.from({ length: totalPages }).map((_, idx) => {
                        const active = idx === pageIndex;
                        return (
                          <button
                            key={idx}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            aria-label={`Show review page ${idx + 1} of ${totalPages}`}
                            onClick={() => {
                              setPaused(true);
                              setPageIndex(idx);
                            }}
                            className={`h-1.5 transition-all duration-300 ${
                              active ? 'w-7 bg-crimson' : 'w-2 bg-white/25 hover:bg-white/55'
                            }`}
                          />
                        );
                      })}
                    </div>
                  </>
                )}

                {activeReviews.length > perView && (
                  <button
                    type="button"
                    onClick={() => setShowAllGrid((v) => !v)}
                    className="inline-flex items-center gap-2 font-heading text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60 transition-colors hover:text-crimson"
                  >
                    <LayoutGrid className="h-3.5 w-3.5 text-crimson" />
                    {showAllGrid ? 'Carousel View' : `Load All (${activeReviews.length})`}
                  </button>
                )}
              </div>

              <MagneticButton
                variant="outline-white"
                size="md"
                href={googleReviewsConfig.profileUrl}
                external
              >
                Read More Reviews
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>
        ) : (
          /* Honest state when no verified reviews are imported yet — zero fake reviews displayed */
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45 }}
            className="mt-10 relative overflow-hidden border border-white/15 bg-charcoal p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
          >
            <div
              aria-hidden="true"
              className="kein-matrix-crimson pointer-events-none absolute right-0 top-0 h-44 w-56 opacity-20"
            />
            <div className="relative max-w-2xl">
              <div className="flex items-center gap-1 text-crimson" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <h3 className="mt-4 font-display text-4xl sm:text-5xl leading-[0.94] tracking-[0.02em] text-white">
                GENUINE GOOGLE REVIEWS,
                <span className="block text-white/60">STRAIGHT FROM THE CROWD.</span>
              </h3>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/68">
                Verified 5-star written reviews from DJ KEIN&apos;s Google Business Profile will be featured directly in this interactive carousel once imported. In the meantime, browse every authentic review directly on Google.
              </p>
            </div>

            <div className="relative flex flex-wrap items-center gap-3 shrink-0">
              <MagneticButton
                variant="crimson"
                size="lg"
                href={googleReviewsConfig.profileUrl}
                external
              >
                Read More Reviews
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </motion.div>
        )}

        {/* Subtle editorial transition leading straight into Booking Enquiry */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-heading text-xs uppercase tracking-[0.22em] text-white/55">
            Ready to bring this energy to your own celebration?
          </p>
          <button
            type="button"
            onClick={onBook}
            className="inline-flex w-fit items-center gap-2 font-heading text-xs font-semibold uppercase tracking-[0.22em] text-white transition-colors hover:text-crimson"
          >
            Check Your Event Date
            <ArrowUpRight className="h-4 w-4 text-crimson" />
          </button>
        </div>
      </div>
    </section>
  );
};
