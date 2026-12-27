export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  eventTypeValue: string;
  tagline: string;
  description: string;
  soundProfile: string;
  image: string;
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
    soundProfile: 'Pop · Hip Hop · R&B · Commercial · Indian Regional',
    image: './assets/services/wedding-and-reception.avif',
    imagePosition: 'center 40%',
  },
  {
    id: 'sangeeth',
    index: '02',
    title: 'Sangeeth',
    eventTypeValue: 'Sangeeth',
    tagline: 'High-energy choreography cues & after-party fire.',
    description: 'Tight cue execution for family performances followed by custom mashups blending Indian Regional favourites and Pop acapellas into nonstop momentum.',
    soundProfile: 'Indian Regional · Pop · Commercial · EDM',
    image: './assets/services/sangeeth.jpg',
    imagePosition: 'center 35%',
  },
  {
    id: 'corporate',
    index: '03',
    title: 'Corporate Events',
    eventTypeValue: 'Corporate Event',
    tagline: 'Polished pacing built for mixed audiences.',
    description: 'Professional background soundscapes for mixers, launches, and award evenings — transitioning cleanly into upbeat dance sets when the night opens up.',
    soundProfile: 'House · Commercial · Pop · R&B',
    image: './assets/services/corporate-events.avif',
    imagePosition: 'center 40%',
  },
  {
    id: 'birthday',
    index: '04',
    title: 'Birthday Parties',
    eventTypeValue: 'Birthday Party',
    tagline: 'Tailored to the host, built for the whole crew.',
    description: 'Custom-read playlists spanning throwback anthems, regional hits, and modern club drops so every milestone feels like a private headline show.',
    soundProfile: 'Pop · Hip Hop · Commercial · EDM',
    image: './assets/services/birthday-parties.jpg',
    imagePosition: 'center 32%',
  },
  {
    id: 'private-parties',
    index: '05',
    title: 'Private Parties',
    eventTypeValue: 'Private Party',
    tagline: 'Intimate setups, festival-level energy.',
    description: 'House parties, terrace nights, and exclusive gatherings powered by smooth linear mixing, warm low-end grooves, and agile crowd reading.',
    soundProfile: 'House · Hip Hop · R&B · EDM',
    image: './assets/services/private-parties.jpg',
    imagePosition: 'center 38%',
  },
  {
    id: 'special-celebrations',
    index: '06',
    title: 'Special Celebrations',
    eventTypeValue: 'Special Celebration',
    tagline: 'Bespoke sonic curation for any private occasion.',
    description: 'Engagements, anniversaries, college reunions, and destination gatherings — every set shaped around your guests, venue, and preferred vibe.',
    soundProfile: 'Full Multi-Genre Versatility',
    image: './assets/services/special-celebrations.webp',
    imagePosition: 'center 40%',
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
