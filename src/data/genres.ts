export type GrooveId =
  | 'pop'
  | 'hiphop'
  | 'rnb'
  | 'house'
  | 'commercial'
  | 'edm'
  | 'indian-regional';

export interface GenreItem {
  id: GrooveId;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  bpmRange: string;
  energy: number; // 1–5
  accent: string;
  patternStyle: 'vinyl' | 'bars' | 'rings' | 'prism' | 'wave' | 'pulse' | 'grid' | 'diamond';
}

export const genres: GenreItem[] = [
  {
    id: 'pop',
    index: '01',
    title: 'Pop',
    subtitle: 'Global Hits · Acapella Mashups',
    description: 'Instant sing-along hooks layered cleanly over club percussion and creative basslines for fresh crowd-pleasing twists.',
    bpmRange: '112–124 BPM',
    energy: 4,
    accent: '#E5E5E5',
    patternStyle: 'wave',
  },
  {
    id: 'hiphop',
    index: '02',
    title: 'Hip Hop',
    subtitle: 'Classic Anthems · Trap · Bounce',
    description: 'Punchy drums, tight vocal phrasing, and high-impact drops engineered to flip rooms from head-nods to full dance-floor energy.',
    bpmRange: '88–106 BPM',
    energy: 4,
    accent: '#FF1F2D',
    patternStyle: 'bars',
  },
  {
    id: 'rnb',
    index: '03',
    title: 'R&B',
    subtitle: 'Warm Grooves · Cocktail & After-Hours',
    description: 'Smooth low-end bounce, soulful chords, and unhurried pacing ideal for receptions, lounges, and intimate sets.',
    bpmRange: '86–102 BPM',
    energy: 2,
    accent: '#B58CFF',
    patternStyle: 'vinyl',
  },
  {
    id: 'house',
    index: '04',
    title: 'House',
    subtitle: 'Deep · Tech · Rolling Four-On-The-Floor',
    description: 'Hypnotic linear grooves, warm sub pressure, and crisp hi-hats sculpted for refined rooms and late-night transitions.',
    bpmRange: '120–125 BPM',
    energy: 3,
    accent: '#00D2FF',
    patternStyle: 'pulse',
  },
  {
    id: 'commercial',
    index: '05',
    title: 'Commercial',
    subtitle: 'Chart Remixes · Dance-Floor Openers',
    description: 'Crisp, upbeat club edits designed for mixed crowds — keeping energy tight across corporate nights and private parties.',
    bpmRange: '118–126 BPM',
    energy: 4,
    accent: '#FF4E50',
    patternStyle: 'grid',
  },
  {
    id: 'edm',
    index: '06',
    title: 'EDM',
    subtitle: 'Big Room · Progressive · Festival Drops',
    description: 'Explosive builds, wide synth textures, and peak-hour electronic drops engineered for maximum late-night lift.',
    bpmRange: '126–132 BPM',
    energy: 5,
    accent: '#FF1F2D',
    patternStyle: 'prism',
  },
  {
    id: 'indian-regional',
    index: '07',
    title: 'Indian Regional',
    subtitle: 'Bollywood · South Cinema · Celebration Edits',
    description: 'High-energy regional favourites and Bollywood classics fused seamlessly with modern club drums and Pop acapellas to unite every generation on the dance floor.',
    bpmRange: '96–132 BPM',
    energy: 5,
    accent: '#F2A900',
    patternStyle: 'diamond',
  },
];
