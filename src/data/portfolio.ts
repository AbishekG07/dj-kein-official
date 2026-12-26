export type PortfolioCategory =
  | 'All Media'
  | 'Live Booth'
  | 'Artist Portraits'
  | 'Gear & Prep'
  | 'Weddings'
  | 'Sangeeth'
  | 'Corporate'
  | 'Private Parties'
  | 'Birthday Events'
  | 'Videos';

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All Media'>;
  mediaType: 'image' | 'video';
  src: string;
  srcMobile: string;
  videoUrl?: string;
  aspect: 'square' | 'portrait' | 'landscape';
  caption: string;
  dimensions: string;
  sourceLabel: string;
  objectPosition?: string;
}

export const portfolioCategories: PortfolioCategory[] = [
  'All Media',
  'Live Booth',
  'Artist Portraits',
  'Gear & Prep',
  'Weddings',
  'Sangeeth',
  'Corporate',
  'Private Parties',
  'Birthday Events',
  'Videos',
];

/**
 * CENTRAL PORTFOLIO GALLERY
 * Every image below is an authentic supplied DJ KEIN photograph from Artist Pictures/.
 * Zero stock images or fabricated event names.
 *
 * To add future event photos or videos:
 * 1. Copy files into public/assets/events/ or public/assets/videos/
 * 2. Append a new entry below with its matching category (e.g. 'Weddings', 'Sangeeth', 'Videos').
 */
export const portfolioItems: PortfolioItem[] = [
  {
    id: 'live-neon-booth',
    title: 'Pioneer Booth · Crimson Session',
    category: 'Live Booth',
    mediaType: 'image',
    src: '/assets/hero/dj-kein-live-neon-booth.jpg',
    srcMobile: '/assets/hero/dj-kein-live-neon-booth-md.jpg',
    aspect: 'square',
    caption: 'DJ KEIN at the Pioneer DJ console beneath the glowing crimson "No Music No Life" neon installation.',
    dimensions: '1846 × 1846',
    sourceLabel: 'Official Artist Photo',
    objectPosition: 'center 35%',
  },
  {
    id: 'traktor-controller-portrait',
    title: 'Traktor Kontrol S2 · Control Frame',
    category: 'Gear & Prep',
    mediaType: 'image',
    src: '/assets/artist/dj-kein-traktor-controller-portrait.jpg',
    srcMobile: '/assets/artist/dj-kein-traktor-controller-portrait-md.jpg',
    aspect: 'portrait',
    caption: 'Focused on the decks — portable Traktor Kontrol S2 workflow with studio monitoring headphones.',
    dimensions: '1063 × 1600',
    sourceLabel: 'Official Artist Photo',
    objectPosition: 'center 20%',
  },
  {
    id: 'studio-headphones-front',
    title: 'Studio Portrait · Shades & Monitors',
    category: 'Artist Portraits',
    mediaType: 'image',
    src: '/assets/artist/dj-kein-studio-headphones-front.jpg',
    srcMobile: '/assets/artist/dj-kein-studio-headphones-front-md.jpg',
    aspect: 'portrait',
    caption: 'Clean front-facing artist press frame extracted directly from the original Nikon RAW (_DSC0439.NEF).',
    dimensions: '1063 × 1600',
    sourceLabel: 'Official RAW Archive',
    objectPosition: 'center 25%',
  },
  {
    id: 'headphones-forward',
    title: 'Signal Check · Forward Focus',
    category: 'Gear & Prep',
    mediaType: 'image',
    src: '/assets/artist/dj-kein-headphones-forward.jpg',
    srcMobile: '/assets/artist/dj-kein-headphones-forward-md.jpg',
    aspect: 'landscape',
    caption: 'Pre-set headphone check framing DJ KEIN direct-to-camera.',
    dimensions: '1600 × 1063',
    sourceLabel: 'Official Artist Photo',
    objectPosition: 'center 20%',
  },
  {
    id: 'controller-outdoor-action',
    title: 'Mobile Rig · Full Readiness',
    category: 'Gear & Prep',
    mediaType: 'image',
    src: '/assets/events/dj-kein-controller-outdoor-action.jpg',
    srcMobile: '/assets/events/dj-kein-controller-outdoor-action-md.jpg',
    aspect: 'portrait',
    caption: 'Compact DJ rig ready for private gatherings, celebrations, and versatile destination setups.',
    dimensions: '1063 × 1600',
    sourceLabel: 'Official Artist Photo',
    objectPosition: 'center 22%',
  },
  {
    id: 'portrait-shades-adjust',
    title: 'Artist Cut · Editorial Profile 01',
    category: 'Artist Portraits',
    mediaType: 'image',
    src: '/assets/artist/dj-kein-portrait-shades-adjust.jpg',
    srcMobile: '/assets/artist/dj-kein-portrait-shades-adjust-md.jpg',
    aspect: 'landscape',
    caption: 'Candid artist press portrait from the official DJ KEIN photoshoot.',
    dimensions: '1600 × 1063',
    sourceLabel: 'Official Artist Photo',
    objectPosition: 'center 18%',
  },
  {
    id: 'headphones-prep',
    title: 'Before The Drop · Cue Prep',
    category: 'Gear & Prep',
    mediaType: 'image',
    src: '/assets/artist/dj-kein-headphones-prep.jpg',
    srcMobile: '/assets/artist/dj-kein-headphones-prep-md.jpg',
    aspect: 'landscape',
    caption: 'Dialing in the monitoring gear ahead of set time.',
    dimensions: '1600 × 1063',
    sourceLabel: 'Official Artist Photo',
    objectPosition: 'center 20%',
  },
  {
    id: 'portrait-profile',
    title: 'Artist Cut · Editorial Profile 02',
    category: 'Artist Portraits',
    mediaType: 'image',
    src: '/assets/artist/dj-kein-portrait-profile.jpg',
    srcMobile: '/assets/artist/dj-kein-portrait-profile-md.jpg',
    aspect: 'landscape',
    caption: 'Three-quarter profile portrait from the official DJ KEIN media kit.',
    dimensions: '1600 × 1063',
    sourceLabel: 'Official Artist Photo',
    objectPosition: 'center 22%',
  },
];
