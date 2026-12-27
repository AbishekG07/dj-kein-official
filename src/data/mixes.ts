export interface FeaturedRemix {
  id: string;
  title: string;
  subtitle: string;
  genre: string;
  description: string;
  postUrl: string;
  cover: string;
  coverMobile: string;
  coverPosition?: string;
}

/**
 * FEATURED REMIX — Redirects cleanly to DJ KEIN's official Instagram remix post.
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
    cover: './assets/artist/dj-kein-studio-traktor-remix.jpg',
    coverMobile: './assets/artist/dj-kein-studio-traktor-remix-md.jpg',
    coverPosition: 'center 18%',
  },
];
