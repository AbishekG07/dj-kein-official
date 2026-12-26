export interface FeaturedRemix {
  id: string;
  title: string;
  subtitle: string;
  genre: string;
  description: string;
  postUrl: string;
  embedUrl: string;
  embedProvider: 'instagram' | 'soundcloud' | 'mixcloud' | 'spotify' | 'youtube';
  cover: string;
  coverMobile: string;
  coverPosition?: string;
}

/**
 * FEATURED REMIX & STREAMING EMBEDS
 * Uses DJ KEIN's official Instagram remix post directly via Instagram's official embed URL.
 * To add more authorized mixes or playlists later, append items here.
 */
export const featuredRemixes: FeaturedRemix[] = [
  {
    id: 'pop-x-kollywood-remix',
    title: 'POP × KOLLYWOOD REMIX',
    subtitle: 'Official Instagram Remix · @djkeinofficial',
    genre: 'Pop · Tamil / Kollywood',
    description:
      'DJ KEIN’s signature mashup style in action — blending crisp Pop vocal hooks with high-energy Kollywood rhythms for a fresh dance-floor flip.',
    postUrl: 'https://www.instagram.com/p/CPxeX-ijGjk/',
    embedUrl: 'https://www.instagram.com/p/CPxeX-ijGjk/embed/captioned/',
    embedProvider: 'instagram',
    cover: '/assets/hero/dj-kein-live-neon-booth.jpg',
    coverMobile: '/assets/hero/dj-kein-live-neon-booth-md.jpg',
    coverPosition: 'center 32%',
  },
];

export const embedPlatforms = [
  {
    id: 'soundcloud',
    name: 'SoundCloud',
    status: 'Ready to Connect',
    hint: 'Official SoundCloud DJ mixes and mashups can be embedded here as soon as uploaded.',
  },
  {
    id: 'mixcloud',
    name: 'Mixcloud',
    status: 'Ready to Connect',
    hint: 'Dedicated slot for full-length wedding, Sangeeth, and club live-set recordings.',
  },
  {
    id: 'spotify',
    name: 'Spotify',
    status: 'Ready to Connect',
    hint: 'Showcase curated DJ KEIN warm-up, lounge, and celebration playlists.',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    status: 'Ready to Connect',
    hint: 'Featured slot for live performance video sets and custom remix visuals.',
  },
] as const;
