import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Quote, Star } from 'lucide-react';
import { ReviewItem } from '../data/reviews';

interface ReviewCardProps {
  review: ReviewItem;
  fallbackUrl: string;
}

/** Minimal monochrome Google "G" mark keeping strict DJ KEIN visual harmony */
const GoogleMark: React.FC<{ className?: string }> = ({ className = 'h-3.5 w-3.5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
    <path d="M21.8 12.23c0-.68-.06-1.36-.18-2.02H12v3.83h5.5a4.7 4.7 0 0 1-2.04 3.09v2.56h3.3c1.93-1.78 3.04-4.4 3.04-7.46Z" />
    <path d="M12 22c2.76 0 5.07-.91 6.76-2.47l-3.3-2.56c-.91.61-2.08.97-3.46.97-2.66 0-4.91-1.8-5.72-4.21H2.87v2.64A10.2 10.2 0 0 0 12 22Z" />
    <path d="M6.28 13.73a6.12 6.12 0 0 1 0-3.9V7.19H2.87a10.2 10.2 0 0 0 0 9.18l3.41-2.64Z" />
    <path d="M12 5.62c1.5 0 2.85.52 3.91 1.53l2.93-2.93C17.07 2.57 14.76 1.56 12 1.56A10.2 10.2 0 0 0 2.87 7.19l3.41 2.64C7.09 7.42 9.34 5.62 12 5.62Z" />
  </svg>
);

export const ReviewCard: React.FC<ReviewCardProps> = ({ review, fallbackUrl }) => {
  const isSample = review.verificationStatus === 'sample';
  const linkHref = review.reviewUrl || fallbackUrl;

  return (
    <article
      className={`group relative flex h-full flex-col justify-between overflow-hidden border p-7 sm:p-8 transition-all duration-300 hover:-translate-y-1 ${
        isSample
          ? 'border-dashed border-white/25 bg-charcoal/80 hover:border-crimson/60'
          : 'border-white/15 bg-charcoal hover:border-crimson/60 hover:bg-[#111116]'
      }`}
    >
      {/* Top crimson reveal accent line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-crimson transition-transform duration-500 group-hover:scale-x-100"
      />

      <div>
        {/* Top Row: 5 Stars + Optional Sample Pill / Quote Mark */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-1" aria-label="Rated 5 out of 5 stars">
            {[0, 1, 2, 3, 4].map((starIdx) => (
              <motion.span
                key={starIdx}
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: starIdx * 0.05 }}
                className="text-crimson drop-shadow-[0_0_8px_rgba(255,31,45,0.35)]"
              >
                <Star className="h-4 w-4 fill-current" />
              </motion.span>
            ))}
          </div>

          {isSample ? (
            <span className="border border-crimson/50 bg-obsidian px-2 py-0.5 font-heading text-[9px] font-semibold uppercase tracking-[0.2em] text-crimson">
              Sample Preview
            </span>
          ) : (
            <Quote className="h-5 w-5 text-white/15 transition-colors group-hover:text-crimson/45" aria-hidden="true" />
          )}
        </div>

        {/* Review Text — verbatim wording preserved */}
        <blockquote className="mt-6 text-sm sm:text-[15px] leading-[1.78] text-white/82">
          &ldquo;{review.reviewText}&rdquo;
          {review.isExcerpt && (
            <span className="ml-2 inline-block font-heading text-[9px] uppercase tracking-[0.2em] text-white/45">
              (Excerpt)
            </span>
          )}
        </blockquote>
      </div>

      {/* Footer Attribution */}
      <div className="mt-8 flex items-end justify-between gap-4 border-t border-white/12 pt-5">
        <div className="min-w-0">
          <p className="truncate font-heading text-sm font-semibold tracking-[0.04em] text-white">
            {review.reviewerName}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] font-heading uppercase tracking-[0.18em] text-white/45">
            {review.reviewDate && <span>{review.reviewDate}</span>}
            {review.reviewDate && review.eventType && <span aria-hidden="true">·</span>}
            {review.eventType && <span className="text-crimson/85">{review.eventType}</span>}
          </div>
        </div>

        <a
          href={linkHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View Google review source for ${review.reviewerName}`}
          className="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-heading font-semibold uppercase tracking-[0.18em] text-white/55 transition-colors hover:text-crimson"
        >
          <GoogleMark className="h-3.5 w-3.5 text-white/75" />
          <span>Google</span>
          {review.reviewUrl && <ArrowUpRight className="h-3 w-3" />}
        </a>
      </div>
    </article>
  );
};
