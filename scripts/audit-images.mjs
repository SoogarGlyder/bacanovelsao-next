import { existsSync, readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import mongoose from 'mongoose';
import { WIKI_DATA } from '../src/data/wikiData.js';
import Novel from '../src/models/Novel.js';
import Chapter from '../src/models/Chapter.js';
import Article from '../src/models/Article.js';

const VALID_TARGETS = new Set(['all', 'wiki', 'novels', 'articles', 'chapters']);

const SYSTEM_LOCAL_ASSETS = new Set([
  '/favicon.png',
  '/icon-256.png',
  '/icon-512.png',
  '/social-cover.png',
  '/header-sao.svg',
  '/saweria.png',
  '/images/placeholder-cover.svg',
]);

const IMG_TAG_REGEX = /<img\b[^>]*?>/gi;
const SRC_ATTR_REGEX = /\bsrc\s*=\s*(["'])([^"']+)\1/i;

/**
 * Memuat MONGODB_URI dari .env.local jika script dijalankan tanpa --env-file=.env.local.
 * Tidak pernah mencetak isi file .env.local.
 */
function loadEnvKeys(keys) {
  const missing = keys.filter((key) => !process.env[key]);
  if (missing.length === 0) return;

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
    if (!missing.includes(key) || process.env[key]) continue;

    let value = normalized.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    process.env[key] = value;
  }
}

function parseArgs(argv) {
  let target = 'all';
  let novelFilter = null;
  let listUrls = false;
  let asJson = false;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '-h' || arg === '--help') {
      console.log(
        [
          'Penggunaan:',
          '  node scripts/audit-images.mjs [--target=<all|wiki|novels|articles|chapters>] [--novel=<slug>] [--list-urls] [--json]',
          '',
          'Opsi:',
          '  --target=<...>  Target audit (default: all).',
          '  --novel=<slug>  Filter audit untuk satu novel_slug tertentu.',
          '  --list-urls     Tampilkan daftar URL yang belum bermigrasi ke Cloudinary.',
          '  --json          Keluarkan hasil dalam format JSON.',
          '  -h, --help      Tampilkan bantuan ini.',
        ].join('\n')
      );
      process.exit(0);
    }

    if (arg.startsWith('--target=')) {
      target = arg.slice('--target='.length).trim().toLowerCase();
      continue;
    }
    if (arg === '--target' && argv[i + 1]) {
      target = argv[i + 1].trim().toLowerCase();
      i += 1;
      continue;
    }
    if (arg.startsWith('--novel=')) {
      novelFilter = arg.slice('--novel='.length).trim();
      continue;
    }
    if (arg === '--novel' && argv[i + 1]) {
      novelFilter = argv[i + 1].trim();
      i += 1;
      continue;
    }
    if (arg === '--list-urls') {
      listUrls = true;
      continue;
    }
    if (arg === '--json') {
      asJson = true;
      continue;
    }
  }

  if (!VALID_TARGETS.has(target)) {
    console.error(
      `Target tidak dikenal: "${target}". Pilih salah satu: ${Array.from(VALID_TARGETS).join(', ')}`
    );
    process.exit(1);
  }

  return { target, novelFilter, listUrls, asJson };
}

export function classifyImageUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return 'empty';
  const url = rawUrl.trim();
  if (!url) return 'empty';
  if (url.startsWith('data:')) return 'data_uri';

  if (url.startsWith('/') && !url.startsWith('//')) {
    if (SYSTEM_LOCAL_ASSETS.has(url)) return 'system_asset';
    return 'local';
  }

  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase();
    if (host === 'res.cloudinary.com' || host.endsWith('.cloudinary.com')) {
      return 'cloudinary';
    }
    if (
      host === 'i.postimg.cc' ||
      host.endsWith('.postimg.cc') ||
      host === 'postimg.cc' ||
      host.endsWith('.postimages.org')
    ) {
      return 'postimg';
    }
    if (host === 'i.imgur.com' || host === 'imgur.com' || host.endsWith('.imgur.com')) {
      return 'imgur';
    }
    return 'other';
  } catch {
    return 'invalid';
  }
}

export function extractHtmlImageUrls(html) {
  if (!html || typeof html !== 'string') return [];
  const urls = [];
  const matches = html.match(IMG_TAG_REGEX);
  if (!matches) return urls;

  for (const tag of matches) {
    const srcMatch = tag.match(SRC_ATTR_REGEX);
    if (srcMatch && srcMatch[2]) {
      const cleaned = srcMatch[2].trim();
      if (cleaned) urls.push(cleaned);
    }
  }
  return urls;
}

function createCounter() {
  return {
    total: 0,
    cloudinary: 0,
    postimg: 0,
    local: 0,
    imgur: 0,
    other: 0,
    system_asset: 0,
    invalid: 0,
    data_uri: 0,
  };
}

function recordFinding(store, section, entry) {
  const provider = classifyImageUrl(entry.url);
  if (provider === 'empty') return;

  store.totals.total += 1;
  store.totals[provider] = (store.totals[provider] || 0) + 1;

  store.sections[section].total += 1;
  store.sections[section][provider] = (store.sections[section][provider] || 0) + 1;

  if (provider !== 'cloudinary' && provider !== 'system_asset') {
    const record = {
      section,
      provider,
      ...entry,
    };

    if (provider === 'local') {
      const localAbs = resolve(process.cwd(), 'public', entry.url.replace(/^\/+/, ''));
      record.localExists = existsSync(localAbs);
      if (record.localExists) {
        record.localBytes = statSync(localAbs).size;
      }
    }

    store.pending.push(record);
  }
}

function formatBytes(bytes) {
  if (!Number.isFinite(bytes)) return '-';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

async function main() {
  const { target, novelFilter, listUrls, asJson } = parseArgs(process.argv.slice(2));
  const needsDb = target !== 'wiki';

  const store = {
    totals: createCounter(),
    sections: {
      wiki: createCounter(),
      novels: createCounter(),
      articles: createCounter(),
      chapters: createCounter(),
    },
    chaptersByNovel: {},
    pending: [],
    dbConnected: false,
    dbSkippedReason: null,
  };

  // 1. Audit Wiki (lokal)
  if (target === 'all' || target === 'wiki') {
    for (const [slug, data] of Object.entries(WIKI_DATA)) {
      const images = Array.isArray(data?.images) ? data.images : [];
      for (const img of images) {
        if (!img?.url) continue;
        recordFinding(store, 'wiki', {
          ref: `wiki:${slug} (${img.label || 'image'})`,
          url: img.url,
        });
      }
    }
  }

  // 2. Audit MongoDB (Novels, Articles, Chapters)
  if (needsDb) {
    loadEnvKeys(['MONGODB_URI']);
    if (!process.env.MONGODB_URI) {
      store.dbSkippedReason =
        'MONGODB_URI tidak ditemukan di environment maupun .env.local.';
    } else {
      try {
        await mongoose.connect(process.env.MONGODB_URI, {
          serverSelectionTimeoutMS: 8000,
        });
        store.dbConnected = true;

        const novelQuery = novelFilter ? { novel_slug: novelFilter } : {};
        const novels = await Novel.find(novelQuery)
          .select('_id title novel_slug cover_image affiliate_image synopsis')
          .lean();

        const novelById = new Map(novels.map((n) => [String(n._id), n]));

        if (target === 'all' || target === 'novels') {
          for (const novel of novels) {
            if (novel.cover_image) {
              recordFinding(store, 'novels', {
                ref: `novel:${novel.novel_slug}:cover_image`,
                novelSlug: novel.novel_slug,
                url: novel.cover_image,
              });
            }
            if (novel.affiliate_image) {
              recordFinding(store, 'novels', {
                ref: `novel:${novel.novel_slug}:affiliate_image`,
                novelSlug: novel.novel_slug,
                url: novel.affiliate_image,
              });
            }
            for (const url of extractHtmlImageUrls(novel.synopsis)) {
              recordFinding(store, 'novels', {
                ref: `novel:${novel.novel_slug}:synopsis`,
                novelSlug: novel.novel_slug,
                url,
              });
            }
          }
        }

        if ((target === 'all' || target === 'articles') && !novelFilter) {
          const articles = await Article.find({})
            .select('_id title slug image affiliate_image content')
            .lean();

          for (const article of articles) {
            if (article.image) {
              recordFinding(store, 'articles', {
                ref: `article:${article.slug}:image`,
                url: article.image,
              });
            }
            if (article.affiliate_image) {
              recordFinding(store, 'articles', {
                ref: `article:${article.slug}:affiliate_image`,
                url: article.affiliate_image,
              });
            }
            for (const url of extractHtmlImageUrls(article.content)) {
              recordFinding(store, 'articles', {
                ref: `article:${article.slug}:content`,
                url,
              });
            }
          }
        }

        if (target === 'all' || target === 'chapters') {
          const chapterQuery = novelFilter
            ? { novel: { $in: novels.map((n) => n._id) } }
            : {};
          const chapters = await Chapter.find(chapterQuery)
            .select('_id novel chapter_slug chapter_number title content')
            .lean();

          for (const chapter of chapters) {
            const parent = novelById.get(String(chapter.novel));
            const parentSlug = parent?.novel_slug || String(chapter.novel);
            const urls = extractHtmlImageUrls(chapter.content);

            if (!store.chaptersByNovel[parentSlug]) {
              store.chaptersByNovel[parentSlug] = {
                title: parent?.title || parentSlug,
                totalImages: 0,
                cloudinary: 0,
                pending: 0,
              };
            }

            for (const url of urls) {
              const provider = classifyImageUrl(url);
              if (provider === 'empty') continue;
              store.chaptersByNovel[parentSlug].totalImages += 1;
              if (provider === 'cloudinary') {
                store.chaptersByNovel[parentSlug].cloudinary += 1;
              } else if (provider !== 'system_asset') {
                store.chaptersByNovel[parentSlug].pending += 1;
              }

              recordFinding(store, 'chapters', {
                ref: `chapter:${parentSlug}/${chapter.chapter_slug}`,
                novelSlug: parentSlug,
                chapterSlug: chapter.chapter_slug,
                url,
              });
            }
          }
        }
      } catch (err) {
        store.dbSkippedReason = `Gagal terhubung ke MongoDB: ${err.message}`;
      } finally {
        if (mongoose.connection.readyState !== 0) {
          await mongoose.disconnect();
        }
      }
    }
  }

  const uniquePendingUrls = Array.from(new Set(store.pending.map((p) => p.url)));

  if (asJson) {
    console.log(
      JSON.stringify(
        {
          target,
          novelFilter,
          dbConnected: store.dbConnected,
          dbSkippedReason: store.dbSkippedReason,
          totals: store.totals,
          sections: store.sections,
          uniquePendingUrlCount: uniquePendingUrls.length,
          chaptersByNovel: store.chaptersByNovel,
          pending: listUrls ? store.pending : undefined,
        },
        null,
        2
      )
    );
    return;
  }

  console.log('\n=== AUDIT GAMBAR LINKSTART.ID (READ-ONLY) ===');
  console.log(`Target       : ${target}${novelFilter ? ` (novel: ${novelFilter})` : ''}`);
  if (needsDb) {
    console.log(
      `MongoDB      : ${store.dbConnected ? 'Terhubung' : `Tidak terhubung (${store.dbSkippedReason})`}`
    );
  }
  console.log('');

  const rows = [
    ['Bagian', 'Total', 'Cloudinary', 'Postimg', 'Lokal', 'Imgur', 'Lainnya'],
    ...['wiki', 'novels', 'articles', 'chapters'].map((key) => {
      const c = store.sections[key];
      return [
        key,
        String(c.total),
        String(c.cloudinary),
        String(c.postimg),
        String(c.local),
        String(c.imgur),
        String(c.other + c.invalid + c.data_uri),
      ];
    }),
    [
      'TOTAL',
      String(store.totals.total),
      String(store.totals.cloudinary),
      String(store.totals.postimg),
      String(store.totals.local),
      String(store.totals.imgur),
      String(store.totals.other + store.totals.invalid + store.totals.data_uri),
    ],
  ];

  const colWidths = rows[0].map((_, idx) =>
    Math.max(...rows.map((r) => r[idx].length))
  );

  rows.forEach((row, idx) => {
    const line = row.map((val, i) => val.padEnd(colWidths[i])).join('  |  ');
    console.log(line);
    if (idx === 0 || idx === rows.length - 2) {
      console.log(colWidths.map((w) => '-'.repeat(w)).join('--+--'));
    }
  });

  console.log(
    `\nSisa referensi gambar non-Cloudinary : ${store.pending.length} (${uniquePendingUrls.length} URL unik)`
  );

  const chapterNovelEntries = Object.entries(store.chaptersByNovel).filter(
    ([, stats]) => stats.pending > 0
  );
  if (chapterNovelEntries.length > 0) {
    console.log('\nRingkasan chapter yang masih perlu migrasi per novel:');
    chapterNovelEntries
      .sort((a, b) => b[1].pending - a[1].pending)
      .forEach(([slug, stats]) => {
        console.log(
          `  - ${slug}: ${stats.pending} belum migrasi (${stats.cloudinary}/${stats.totalImages} sudah Cloudinary)`
        );
      });
  }

  if (listUrls && store.pending.length > 0) {
    console.log('\nDaftar referensi gambar non-Cloudinary:');
    for (const item of store.pending) {
      const extra =
        item.provider === 'local'
          ? ` [${item.localExists ? formatBytes(item.localBytes) : 'FILE HILANG'}]`
          : '';
      console.log(`  - [${item.provider}] ${item.ref} -> ${item.url}${extra}`);
    }
  }

  console.log('');
}

main().catch((err) => {
  console.error('Audit gagal:', err);
  process.exit(1);
});
