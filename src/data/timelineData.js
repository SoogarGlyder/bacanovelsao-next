import {
  DEFAULT_TIMELINE_ARC,
  TIMELINE_ALL_TAB,
  TIMELINE_ARCS,
  TIMELINE_ARC_IDS,
  TIMELINE_ARC_MAP,
} from './timeline/arcs.js';
import { AINCRAD_TIMELINE } from './timeline/aincrad.js';
import { ALFHEIM_TIMELINE } from './timeline/alfheim.js';
import { GGO_TIMELINE } from './timeline/ggo.js';
import { UNDERWORLD_TIMELINE } from './timeline/underworld.js';
import { UNITAL_RING_TIMELINE } from './timeline/unitalRing.js';

/**
 * Daftar URL chapter non-cerita / non-kronologis (mis. kata penutup, ilustrasi, atau
 * bab di luar kronologi kanon) yang sengaja dikecualikan oleh `scripts/check-missing-timeline.mjs`.
 *
 * Format URL: "/<novel_slug>/<chapter_slug>"
 */
export const IGNORED_TIMELINE_URLS = [];

export const TIMELINE_BY_ARC = {
  aincrad: AINCRAD_TIMELINE,
  alfheim: ALFHEIM_TIMELINE,
  ggo: GGO_TIMELINE,
  underworld: UNDERWORLD_TIMELINE,
  'unital-ring': UNITAL_RING_TIMELINE,
};

const ALL_BLOCKS = [
  ...AINCRAD_TIMELINE,
  ...ALFHEIM_TIMELINE,
  ...GGO_TIMELINE,
  ...UNDERWORLD_TIMELINE,
  ...UNITAL_RING_TIMELINE,
].sort((a, b) => {
  const orderA = typeof a.chronologyOrder === 'number' ? a.chronologyOrder : Number.MAX_SAFE_INTEGER;
  const orderB = typeof b.chronologyOrder === 'number' ? b.chronologyOrder : Number.MAX_SAFE_INTEGER;
  if (orderA !== orderB) return orderA - orderB;
  return String(a.id).localeCompare(String(b.id));
});

/**
 * Gabungan kronologis seluruh arc kanon Sword Art Online (Aincrad -> Unital Ring)
 * yang terurut dari awal hingga akhir untuk tab "Keseluruhan".
 */
export const TIMELINE_DATA = ALL_BLOCKS;

export {
  DEFAULT_TIMELINE_ARC,
  TIMELINE_ALL_TAB,
  TIMELINE_ARCS,
  TIMELINE_ARC_IDS,
  TIMELINE_ARC_MAP,
};
