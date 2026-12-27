import { siteConfig } from './siteConfig';

export interface ReviewItem {
  id: string;
  reviewerName: string;
  rating: 1 | 2 | 3 | 4 | 5;
  reviewText: string;
  /** Set true only if the review text was trimmed from a longer original comment */
  isExcerpt?: boolean;
  /** Display date from Google Business Profile (e.g. "2 months ago" or "Oct 2026") */
  reviewDate?: string;
  /** Optional event context ONLY when explicitly stated by the reviewer */
  eventType?: string;
  source: 'Google';
  /** Individual Google review link if available; otherwise falls back to profile URL */
  reviewUrl?: string;
  /** Only 'verified' reviews are ever displayed automatically on the live site */
  verificationStatus: 'verified' | 'sample';
  /** Must be true — excludes empty, one-word, or off-topic comments */
  isMeaningful: boolean;
  isSpam?: boolean;
}

export const googleReviewsConfig = {
  /** Verified Google Business Profile / Maps link from Details about Artist.txt */
  profileUrl: siteConfig.contact.googleMapsUrl,
  /**
   * Leave as null until verified directly from Google Business Profile / API.
   * NEVER invent an overall rating or review count.
   */
  overallRating: null as number | null,
  totalReviewCount: null as number | null,
  lastUpdatedLabel: null as string | null,
};

/**
 * PUBLISHED GENUINE GOOGLE REVIEWS
 * --------------------------------
 * Add ONLY genuine, verified 5-star Google Business Profile reviews here
 * with `verificationStatus: 'verified'` and exact original wording.
 *
 * Example entry:
 * {
 *   id: 'google-rev-001',
 *   reviewerName: 'Exact Google Display Name',
 *   rating: 5,
 *   reviewText: 'Exact verbatim review comment...',
 *   reviewDate: 'Month YYYY',
 *   source: 'Google',
 *   reviewUrl: 'https://maps.app.goo.gl/...',
 *   verificationStatus: 'verified',
 *   isMeaningful: true,
 * }
 */
export const publishedReviews: ReviewItem[] = [];

/**
 * SAMPLE LAYOUT PREVIEW DATA (NEVER published automatically)
 * Used solely when clicking "Preview Carousel Layout" while genuine reviews
 * are awaiting upload/export. Clearly labelled SAMPLE PREVIEW in the UI.
 */
export const samplePreviewReviews: ReviewItem[] = [
  {
    id: 'sample-01',
    reviewerName: 'Sample Review Slot 01',
    rating: 5,
    reviewText:
      'Placeholder text showing how a genuine 5-star Google review about wedding or Sangeeth dance-floor energy, music selection, and seamless mixing will appear once supplied.',
    reviewDate: 'Awaiting Google review',
    source: 'Google',
    verificationStatus: 'sample',
    isMeaningful: true,
  },
  {
    id: 'sample-02',
    reviewerName: 'Sample Review Slot 02',
    rating: 5,
    reviewText:
      'Placeholder text showing how a genuine 5-star Google review highlighting crowd reading, smooth transitions, and overall event atmosphere will display inside this card.',
    reviewDate: 'Awaiting Google review',
    source: 'Google',
    verificationStatus: 'sample',
    isMeaningful: true,
  },
  {
    id: 'sample-03',
    reviewerName: 'Sample Review Slot 03',
    rating: 5,
    reviewText:
      'Placeholder text showing how a genuine 5-star Google review praising professionalism and unforgettable private or corporate event energy will render across desktop and mobile.',
    reviewDate: 'Awaiting Google review',
    source: 'Google',
    verificationStatus: 'sample',
    isMeaningful: true,
  },
  {
    id: 'sample-04',
    reviewerName: 'Sample Review Slot 04',
    rating: 5,
    reviewText:
      'Additional placeholder slot demonstrating smooth carousel pagination, arrow navigation, auto-rotation pause, and mobile swipe interaction.',
    reviewDate: 'Awaiting Google review',
    source: 'Google',
    verificationStatus: 'sample',
    isMeaningful: true,
  },
];

/**
 * Strict eligibility filter:
 * - Rating must be exactly 5 stars
 * - Meaningful, non-spam written text required (min 12 chars)
 * - Exact verificationStatus === 'verified' (unless previewing sample layout explicitly)
 * - Removes duplicates by normalized (name + text)
 */
export function getEligibleReviews(
  items: ReviewItem[],
  { allowSamplePreview = false }: { allowSamplePreview?: boolean } = {},
): ReviewItem[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    if (item.rating !== 5) return false;
    if (!item.isMeaningful || item.isSpam) return false;
    if (item.verificationStatus !== 'verified' && !allowSamplePreview) return false;
    const cleaned = item.reviewText.trim();
    if (cleaned.length < 12) return false;
    const dedupeKey = `${item.reviewerName.trim().toLowerCase()}::${cleaned.toLowerCase()}`;
    if (seen.has(dedupeKey)) return false;
    seen.add(dedupeKey);
    return true;
  });
}
