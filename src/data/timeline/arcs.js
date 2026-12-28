export const DEFAULT_TIMELINE_ARC = 'aincrad';

export const TIMELINE_ALL_TAB = {
  id: 'all',
  label: 'Keseluruhan',
  eraLabel: 'Timeline Keseluruhan · 2022 – 2026+',
  period: 'Nov 2022 – Sep 2026+',
  description:
    'Urutan kronologis lengkap seluruh cerita kanon Sword Art Online dari hari pertama di Aincrad hingga Unital Ring.',
  accentColor: '#0070f3',
};

export const TIMELINE_ARCS = [
  {
    id: 'aincrad',
    label: 'Aincrad',
    eraLabel: 'Arc 1 · Aincrad',
    period: 'Nov 2022 – Nov 2024 (+ Pasca-Aincrad)',
    description:
      'Kronologi insiden permainan maut Sword Art Online di Kastel Layang Aincrad (Main Series, Progressive, & Side Stories kanon).',
    accentColor: '#3b82f6',
    novelSlugs: [
      'aincrad-i',
      'aincrad-ii',
      'early-late',
      'kiss-fly',
      'progressive-the-next-day',
      'progressive-the-seventh-day',
      'progressive-aria-audio-drama',
      'memorable-song',
      'progressive-cureable-pain',
      'hopeful-chant',
      'progressive-i',
      'progressive-ii',
      'progressive-iii',
      'progressive-iv',
      'progressive-v',
      'progressive-vi',
      'progressive-vii',
      'progressive-viii',
      'progressive-ix',
    ],
  },
  {
    id: 'alfheim',
    label: 'ALfheim',
    eraLabel: 'Arc 2 · ALfheim Online',
    period: 'Jan 2025 – Apr 2026',
    description:
      "Perjalanan pasca-Aincrad di dunia peri ALfheim Online: Fairy Dance, Calibur, Mother's Rosario, serta kisah kanon ALO.",
    accentColor: '#10b981',
    novelSlugs: [
      'fairy-dance-i',
      'fairy-dance-ii',
      'mothers-rosario',
      'early-late',
      'kiss-fly',
    ],
  },
  {
    id: 'ggo',
    label: 'GGO',
    eraLabel: 'Arc 3 · Gun Gale Online',
    period: 'Des 2025',
    description:
      'Penyelidikan insiden Death Gun dan turnamen Bullet of Bullets dalam arc kanon Phantom Bullet di Gun Gale Online.',
    accentColor: '#ef4444',
    novelSlugs: [
      'phantom-bullet-i',
      'phantom-bullet-ii',
    ],
  },
  {
    id: 'underworld',
    label: 'Underworld',
    eraLabel: 'Arc 4 · Alicization & Moon Cradle',
    period: '372 – 382 HEC (Jun – Jul 2026)',
    description:
      'Kronologi dunia virtual Underworld (Alicization & Moon Cradle) dengan penanggalan ganda kalender HEC dan waktu Dunia Nyata.',
    accentColor: '#f59e0b',
    novelSlugs: [
      'alicization-beginning',
      'alicization-running',
      'alicization-turning',
      'alicization-rising',
      'alicization-dividing',
      'alicization-uniting',
      'alicization-invading',
      'alicization-exploding',
      'alicization-awakening',
      'alicization-lasting',
      'moon-cradle-i',
      'moon-cradle-ii',
    ],
  },
  {
    id: 'unital-ring',
    label: 'Unital Ring',
    eraLabel: 'Arc 5 · Unital Ring',
    period: 'Sep 2026 – Sekarang',
    description:
      'Perjuangan bertahan hidup pasca-konvergensi seluruh dunia The Seed ke dalam Unital Ring serta kelanjutan Underworld.',
    accentColor: '#8b5cf6',
    novelSlugs: [
      'unital-ring-i',
      'unital-ring-ii',
      'unital-ring-iii',
      'unital-ring-iv',
      'unital-ring-v',
      'unital-ring-vi',
      'unital-ring-vii',
    ],
  },
];

export const TIMELINE_ARC_MAP = Object.fromEntries(
  TIMELINE_ARCS.map((arc) => [arc.id, arc])
);

export const TIMELINE_ARC_IDS = TIMELINE_ARCS.map((arc) => arc.id);

export const ALL_CANONICAL_NOVEL_SLUGS = Array.from(
  new Set(TIMELINE_ARCS.flatMap((arc) => arc.novelSlugs))
);
