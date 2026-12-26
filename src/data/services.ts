export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  eventTypeValue: string;
  tagline: string;
  description: string;
  soundProfile: string;
  image: string;
  imageMobile: string;
  imagePosition?: string;
}

export const services: ServiceItem[] = [
  {
    id: 'wedding-reception',
    index: '01',
    title: 'Wedding & Reception',
    eventTypeValue: 'Wedding & Reception',
    tagline: 'From grand entrances to the final encore.',
    description: 'Curated soundtracks that balance elegance and explosive celebration — seamlessly moving from family favourites to packed reception dance floors.',
    soundProfile: 'Tamil · Telugu · Bollywood · Commercial · Pop',
    image: '/assets/hero/dj-kein-live-neon-booth.jpg',
    imageMobile: '/assets/hero/dj-kein-live-neon-booth-md.jpg',
    imagePosition: 'center 32%',
  },
  {
    id: 'sangeeth',
    index: '02',
    title: 'Sangeeth',
    eventTypeValue: 'Sangeeth',
    tagline: 'High-energy choreography cues & after-party fire.',
    description: 'Tight cue execution for family performances followed by custom mashups blending Bollywood, Kollywood, and Pop acapellas into nonstop momentum.',
    soundProfile: 'Bollywood · Tamil · Telugu · Pop Mashups',
    image: '/assets/events/dj-kein-controller-outdoor-action.jpg',
    imageMobile: '/assets/events/dj-kein-controller-outdoor-action-md.jpg',
    imagePosition: 'center 25%',
  },
  {
    id: 'corporate',
    index: '03',
    title: 'Corporate Events',
    eventTypeValue: 'Corporate Event',
    tagline: 'Polished pacing built for mixed audiences.',
    description: 'Professional background soundscapes for mixers, launches, and award evenings — transitioning cleanly into upbeat dance sets when the night opens up.',
    soundProfile: 'House · Commercial · Pop · R&B',
    image: '/assets/artist/dj-kein-portrait-profile.jpg',
    imageMobile: '/assets/artist/dj-kein-portrait-profile-md.jpg',
    imagePosition: 'center 24%',
  },
  {
    id: 'birthday',
    index: '04',
    title: 'Birthday Parties',
    eventTypeValue: 'Birthday Party',
    tagline: 'Tailored to the host, built for the whole crew.',
    description: 'Custom-read playlists spanning throwback anthems, regional hits, and modern club drops so every milestone feels like a private headline show.',
    soundProfile: 'Commercial · Pop · EDM · Regional Hits',
    image: '/assets/artist/dj-kein-traktor-controller-portrait.jpg',
    imageMobile: '/assets/artist/dj-kein-traktor-controller-portrait-md.jpg',
    imagePosition: 'center 20%',
  },
  {
    id: 'private-parties',
    index: '05',
    title: 'Private Parties',
    eventTypeValue: 'Private Party',
    tagline: 'Intimate setups, festival-level energy.',
    description: 'House parties, terrace nights, and exclusive gatherings powered by smooth linear mixing, warm low-end grooves, and agile crowd reading.',
    soundProfile: 'House · EDM · R&B · Exclusive Remixes',
    image: '/assets/artist/dj-kein-headphones-forward.jpg',
    imageMobile: '/assets/artist/dj-kein-headphones-forward-md.jpg',
    imagePosition: 'center 20%',
  },
  {
    id: 'special-celebrations',
    index: '06',
    title: 'Special Celebrations',
    eventTypeValue: 'Special Celebration',
    tagline: 'Bespoke sonic curation for any private occasion.',
    description: 'Engagements, anniversaries, college reunions, and destination gatherings — every set shaped around your guests, venue, and preferred vibe.',
    soundProfile: 'Full Multi-Genre Versatility',
    image: '/assets/artist/dj-kein-portrait-shades-adjust.jpg',
    imageMobile: '/assets/artist/dj-kein-portrait-shades-adjust-md.jpg',
    imagePosition: 'center 18%',
  },
];

export const eventTypeOptions = [
  'Wedding & Reception',
  'Sangeeth',
  'Corporate Event',
  'Birthday Party',
  'Private Party',
  'Special Celebration',
] as const;
