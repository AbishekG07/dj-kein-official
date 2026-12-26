export interface SocialLinkItem {
  id: string;
  label: string;
  handle: string;
  url: string | null; // null = awaiting real profile URL (never invent fake URLs)
  status: 'active' | 'coming_soon';
  description: string;
}

/**
 * CENTRAL SITE CONFIGURATION
 * Update contact links, hero video path, or social URLs here without editing components.
 */
export const siteConfig = {
  artistName: 'DJ KEIN',
  shortMark: 'KEIN',
  heroHeadline: ['FEEL THE ENERGY.', 'OWN THE NIGHT.'] as const,
  heroRoleLine: 'Professional DJ  |  Music Curator  |  Event Performer',
  footerTagline: 'GOOD MUSIC. GREAT ENERGY. UNFORGETTABLE NIGHTS.',
  yearsExperience: 7,
  regionLabel: 'Tamil Nadu, India',

  // Official Logos (transparent PNGs preserved unmodified from Artist Logo/)
  logos: {
    whiteOnTransparent: '/assets/logo/dj-kein-logo-white.png',
    blackOnTransparent: '/assets/logo/dj-kein-logo-black.png',
    whiteOnBlack: '/assets/logo/dj-kein-logo-on-black.png',
    blackOnWhite: '/assets/logo/dj-kein-logo-on-white.png',
  },

  // Drop an authorized performance MP4 into public/assets/videos/ and set this path
  // e.g. '/assets/videos/hero-loop.mp4' — Hero will auto-activate looping video playback.
  heroVideoUrl: null as string | null,
  heroPosterUrl: '/assets/hero/dj-kein-live-neon-booth.jpg',
  heroPosterMobileUrl: '/assets/hero/dj-kein-live-neon-booth-md.jpg',

  // Verified Contact Details (source: Details about Artist.txt)
  contact: {
    email: 'dj.kein@outlook.com',
    phoneDisplay: '+91 86088 49801',
    phoneRaw: '8608849801',
    whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '918608849801',
    instagramUrl: 'https://www.instagram.com/djkeinofficial/',
    instagramHandle: '@djkeinofficial',
    googleMapsUrl:
      'https://www.google.com/maps/place/DJ+Kein/@12.8387407,80.0646466,17z/data=!4m15!1m8!3m7!1s0x3a52f736ad187ff9:0x1119349e6049765d!2sDJ+Kein!8m2!3d12.8387407!4d80.0672215!10e1!16s%2Fg%2F11n105f0w7!3m5!1s0x3a52f736ad187ff9:0x1119349e6049765d!8m2!3d12.8387407!4d80.0672215!16s%2Fg%2F11n105f0w7?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
  },

  // Booking backend integration (configure in .env for live email delivery)
  booking: {
    endpoint: import.meta.env.VITE_BOOKING_ENDPOINT || '',
    web3formsKey: import.meta.env.VITE_WEB3FORMS_KEY || '',
  },

  // Verified social profile(s) + upload-ready slots (no fake URLs!)
  socials: [
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@djkeinofficial',
      url: 'https://www.instagram.com/djkeinofficial/',
      status: 'active',
      description: 'Live reels, booth cuts & event availability updates.',
    },
    {
      id: 'youtube',
      label: 'YouTube',
      handle: 'Channel Launching Soon',
      url: null,
      status: 'coming_soon',
      description: 'Official live performance videos and remix visuals launching soon.',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      handle: 'Page Launching Soon',
      url: null,
      status: 'coming_soon',
      description: 'Event announcements and updates — follow Instagram in the meantime.',
    },
    {
      id: 'soundcloud',
      label: 'SoundCloud',
      handle: 'Profile Launching Soon',
      url: null,
      status: 'coming_soon',
      description: 'Curated club mixes and exclusive mashup streams coming shortly.',
    },
    {
      id: 'mixcloud',
      label: 'Mixcloud',
      handle: 'Profile Launching Soon',
      url: null,
      status: 'coming_soon',
      description: 'Full-length wedding, Sangeeth, and private party live sets coming soon.',
    },
  ] as SocialLinkItem[],

  navItems: [
    { index: '01', label: 'About', href: '#about', preview: '/assets/artist/dj-kein-traktor-controller-portrait-md.jpg' },
    { index: '02', label: 'Sound', href: '#genres', preview: '/assets/artist/dj-kein-studio-headphones-front-md.jpg' },
    { index: '03', label: 'Portfolio', href: '#portfolio', preview: '/assets/hero/dj-kein-live-neon-booth-md.jpg' },
    { index: '04', label: 'Mixes', href: '#mixes', preview: '/assets/events/dj-kein-controller-outdoor-action-md.jpg' },
    { index: '05', label: 'Services', href: '#services', preview: '/assets/artist/dj-kein-headphones-forward-md.jpg' },
    { index: '06', label: 'Experience', href: '#experience', preview: '/assets/artist/dj-kein-portrait-shades-adjust-md.jpg' },
    { index: '07', label: 'Book', href: '#booking', preview: '/assets/artist/dj-kein-portrait-profile-md.jpg' },
    { index: '08', label: 'Social', href: '#social', preview: '/assets/artist/dj-kein-headphones-prep-md.jpg' },
  ],
};

export const artistBio = {
  eyebrow: '01 — Behind The Decks',
  title: 'BEHIND THE DECKS.',
  lead: 'With seven years of experience in the private event scene, DJ KEIN brings music, energy, and atmosphere together to create unforgettable experiences.',
  paragraphs: [
    'From weddings and Sangeeth celebrations to corporate events and private parties, his approach combines musical versatility, seamless linear mixing, and a sharp instinct for reading every room.',
    'Passionate about music production and creative mixing, he elevates every set with exclusive remixes — blending the latest Pop acapellas with Kollywood hits to spark fresh, unexpected mashups that keep dance floors moving.',
  ],
  pillars: [
    { label: 'Experience', value: '07', unit: 'YRS', detail: 'Private Events Scene' },
    { label: 'Signature', value: 'POP×', unit: 'KWD', detail: 'Acapella & Kollywood Mashups' },
    { label: 'Technique', value: 'LINE', unit: 'MIX', detail: 'Seamless Transitions & Flow' },
  ],
};

export const performanceStrengths = [
  {
    code: '01',
    title: 'Reading The Crowd',
    description: 'Tracking energy shifts bar by bar to lock in the right track at the exact moment a room turns electric.',
  },
  {
    code: '02',
    title: 'Musical Versatility',
    description: 'Moving effortlessly across Tamil, Telugu, Bollywood, Pop, R&B, Commercial, House, and peak-time EDM.',
  },
  {
    code: '03',
    title: 'Seamless Transitions',
    description: 'Linear mixing, clean phrasing, and harmonic layering built for uninterrupted momentum all night.',
  },
  {
    code: '04',
    title: 'Dance-Floor Energy',
    description: 'Pairing infectious rhythms with custom Pop × Kollywood edits designed to lift hands and pack the floor.',
  },
  {
    code: '05',
    title: 'Event Atmosphere',
    description: 'Shaping the sonic arc from warm cocktail welcomes through high-octane celebration finales.',
  },
];
