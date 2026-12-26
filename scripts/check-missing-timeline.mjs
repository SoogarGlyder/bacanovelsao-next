import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import mongoose from 'mongoose';
import {
  IGNORED_TIMELINE_URLS,
  TIMELINE_DATA,
} from '../src/data/timelineData.js';

export const AINCRAD_NOVEL_SLUGS = [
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
];

const EXCERPT_START_LENGTH = 700;
const EXCERPT_END_LENGTH = 300;

const NAMED_HTML_ENTITIES = {
  nbsp: ' ',
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  mdash: '—',
  ndash: '–',
  hellip: '...',
  ldquo: '"',
  rdquo: '"',
  lsquo: "'",
  rsquo: "'",
};

/**
 * Fallback reader untuk `.env.local` apabila script dijalankan tanpa `--env-file=.env.local`.
 * Hanya mengisi `MONGODB_URI` jika belum ada di `process.env` dan tidak pernah mencetak isi `.env.local`.
 */
function loadMongoUriFallback() {
  if (process.env.MONGODB_URI) return;

  const envPath = resolve(process.cwd(), '.env.local');
  if (!existsSync(envPath)) return;

  const raw = readFileSync(envPath, 'utf8');
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;

    const normalized = trimmed.startsWith('export ')
      ? trimmed.slice(7).trim()
      : trimmed;
    const eqIndex = normalized.indexOf('=');
    if (eqIndex <= 0) continue;

    const key = normalized.slice(0, eqIndex).trim();
    if (key !== 'MONGODB_URI') continue;

    let value = normalized.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    process.env.MONGODB_URI = value;
    return;
  }
}

function parseArgs(argv) {
  let novelFilter = null;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];

    if (arg === '--help' || arg === '-h') {
      console.log(
        [
          'Penggunaan:',
          '  node --env-file=.env.local scripts/check-missing-timeline.mjs [--novel=<slug>]',
          '',
          'Opsi:',
          '  --novel=<slug>  Filter pengecekan hanya untuk satu novel_slug tertentu.',
          '  -h, --help      Tampilkan bantuan ini.',
        ].join('\n')
      );
      process.exit(0);
    }

    if (arg.startsWith('--novel=')) {
      const slug = arg.slice('--novel='.length).trim();
      if (!slug) {
        console.error('[ERROR] Nilai --novel= tidak boleh kosong.');
        process.exit(1);
      }
      novelFilter = slug;
      continue;
    }

    if (arg === '--novel') {
      const next = argv[i + 1]?.trim();
      if (!next || next.startsWith('--')) {
        console.error('[ERROR] Flag --novel membutuhkan nilai <slug>.');
        process.exit(1);
      }
      novelFilter = next;
      i += 1;
      continue;
    }

    console.error(`[ERROR] Argumen tidak dikenal: ${arg}`);
    process.exit(1);
  }

  return { novelFilter };
}

function normalizeUrl(url) {
  if (typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (!trimmed) return '';
  const withLeadingSlash = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return withLeadingSlash.replace(/\/+$/, '');
}

function decodeHtmlEntities(text) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, entity) => {
    if (entity.startsWith('#x') || entity.startsWith('#X')) {
      const code = Number.parseInt(entity.slice(2), 16);
      return Number.isNaN(code) ? match : String.fromCodePoint(code);
    }
    if (entity.startsWith('#')) {
      const code = Number.parseInt(entity.slice(1), 10);
      return Number.isNaN(code) ? match : String.fromCodePoint(code);
    }
    const lower = entity.toLowerCase();
    return Object.prototype.hasOwnProperty.call(NAMED_HTML_ENTITIES, lower)
      ? NAMED_HTML_ENTITIES[lower]
      : match;
  });
}

function stripHtml(html) {
  if (typeof html !== 'string' || !html) return '';

  const withoutScripts = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ');

  const withBlockSpacing = withoutScripts.replace(
    /<\/?(p|div|br|hr|li|ul|ol|blockquote|h[1-6])\b[^>]*>/gi,
    ' '
  );

  const withoutTags = withBlockSpacing.replace(/<[^>]+>/g, '');
  const decoded = decodeHtmlEntities(withoutTags);

  return decoded.replace(/\s+/g, ' ').trim();
}

function buildExcerpt(html) {
  const cleanText = stripHtml(html);

  if (cleanText.length <= EXCERPT_START_LENGTH + EXCERPT_END_LENGTH) {
    return {
      excerpt_start: cleanText,
      excerpt_end: '',
    };
  }

  let startSlice = cleanText.slice(0, EXCERPT_START_LENGTH);
  const lastSpaceInStart = startSlice.lastIndexOf(' ');
  if (lastSpaceInStart > EXCERPT_START_LENGTH - 80) {
    startSlice = startSlice.slice(0, lastSpaceInStart);
  }

  let endSlice = cleanText.slice(-EXCERPT_END_LENGTH);
  const firstSpaceInEnd = endSlice.indexOf(' ');
  if (firstSpaceInEnd > 0 && firstSpaceInEnd < 80) {
    endSlice = endSlice.slice(firstSpaceInEnd + 1);
  }

  return {
    excerpt_start: `${startSlice.trim()}...`,
    excerpt_end: `...${endSlice.trim()}`,
  };
}

// Skema read-only (autoIndex: false agar tidak melakukan operasi tulis/index apa pun ke MongoDB).
const NovelSchema = new mongoose.Schema(
  {
    title: { type: String },
    serie: { type: String },
    novel_slug: { type: String },
  },
  { collection: 'novels', autoIndex: false }
);

const ChapterSchema = new mongoose.Schema(
  {
    novel: { type: mongoose.Schema.Types.ObjectId, ref: 'Novel' },
    title: { type: String },
    chapter_number: { type: Number },
    chapter_slug: { type: String },
    content: { type: String },
  },
  { collection: 'chapters', autoIndex: false }
);

const Novel = mongoose.models.Novel || mongoose.model('Novel', NovelSchema);
const Chapter =
  mongoose.models.Chapter || mongoose.model('Chapter', ChapterSchema);

async function run() {
  const { novelFilter } = parseArgs(process.argv.slice(2));
  loadMongoUriFallback();

  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    console.error(
      '[ERROR] MONGODB_URI tidak ditemukan. Jalankan dengan:\n' +
        '  node --env-file=.env.local scripts/check-missing-timeline.mjs'
    );
    process.exit(1);
  }

  const targetSlugs = novelFilter ? [novelFilter] : AINCRAD_NOVEL_SLUGS;

  const timelineUrlSet = new Set();
  for (const block of TIMELINE_DATA) {
    for (const item of block.items || []) {
      const normalized = normalizeUrl(item?.url);
      if (normalized && normalized !== '/#') {
        timelineUrlSet.add(normalized);
      }
    }
  }

  const ignoredUrlSet = new Set(
    (IGNORED_TIMELINE_URLS || []).map(normalizeUrl).filter(Boolean)
  );

  await mongoose.connect(mongoUri, {
    bufferCommands: false,
    autoIndex: false,
  });

  try {
    const novels = await Novel.find({ novel_slug: { $in: targetSlugs } })
      .select('_id title novel_slug')
      .lean();

    const novelBySlug = new Map(novels.map((novel) => [novel.novel_slug, novel]));
    const novelById = new Map(
      novels.map((novel) => [String(novel._id), novel])
    );
    const slugOrder = new Map(
      targetSlugs.map((slug, index) => [slug, index])
    );

    const foundNovels = targetSlugs
      .map((slug) => novelBySlug.get(slug))
      .filter(Boolean);
    const notFoundInDb = targetSlugs.filter((slug) => !novelBySlug.has(slug));

    const novelIds = foundNovels.map((novel) => novel._id);

    const chapters = novelIds.length
      ? await Chapter.find({ novel: { $in: novelIds } })
          .select('novel title chapter_number chapter_slug content')
          .sort({ chapter_number: 1, _id: 1 })
          .lean()
      : [];

    chapters.sort((a, b) => {
      const novelA = novelById.get(String(a.novel));
      const novelB = novelById.get(String(b.novel));
      const orderA = slugOrder.get(novelA?.novel_slug) ?? Number.MAX_SAFE_INTEGER;
      const orderB = slugOrder.get(novelB?.novel_slug) ?? Number.MAX_SAFE_INTEGER;
      if (orderA !== orderB) return orderA - orderB;

      const numA = typeof a.chapter_number === 'number' ? a.chapter_number : 0;
      const numB = typeof b.chapter_number === 'number' ? b.chapter_number : 0;
      if (numA !== numB) return numA - numB;

      return String(a.chapter_slug || '').localeCompare(
        String(b.chapter_slug || '')
      );
    });

    const missingChapters = [];
    for (const chapter of chapters) {
      const parentNovel = novelById.get(String(chapter.novel));
      if (!parentNovel) continue;

      const url = normalizeUrl(
        `/${parentNovel.novel_slug}/${chapter.chapter_slug}`
      );
      if (timelineUrlSet.has(url) || ignoredUrlSet.has(url)) {
        continue;
      }

      const { excerpt_start, excerpt_end } = buildExcerpt(chapter.content);

      missingChapters.push({
        novel_slug: parentNovel.novel_slug,
        novel_title: parentNovel.title,
        chapter_number: chapter.chapter_number,
        chapter_title: chapter.title,
        url,
        excerpt_start,
        excerpt_end,
      });
    }

    const output = {
      filter_novel: novelFilter,
      checked_novels: foundNovels.map((novel) => novel.novel_slug),
      not_found_in_db: notFoundInDb,
      total_db_chapters: chapters.length,
      timeline_urls_count: timelineUrlSet.size,
      ignored_urls_count: ignoredUrlSet.size,
      missing_count: missingChapters.length,
      missing_chapters: missingChapters,
    };

    console.log(JSON.stringify(output, null, 2));
  } finally {
    await mongoose.disconnect();
  }
}

run().catch((error) => {
  console.error(
    '[ERROR] Gagal memeriksa timeline:',
    error?.message || error
  );
  process.exit(1);
});
