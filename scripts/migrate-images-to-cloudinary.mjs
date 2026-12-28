import crypto from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, extname, resolve } from 'node:path';
import mongoose from 'mongoose';
import sharp from 'sharp';
import {
  isCloudinaryConfigured,
  isEmbeddedRasterSvg,
  resolveUploadFolder,
  sanitizeFolderSegment,
  uploadBufferToCloudinary,
  uploadRemoteUrlToCloudinary,
} from '../src/lib/cloudinary.js';
import { WIKI_DATA } from '../src/data/wikiData.js';
import Novel from '../src/models/Novel.js';
import Chapter from '../src/models/Chapter.js';
import Article from '../src/models/Article.js';

const VALID_TARGETS = new Set(['wiki', 'novels', 'articles', 'chapters']);
const VALID_SOURCES = new Set(['postimg', 'local', 'imgur', 'other']);
const DEFAULT_MAP_FILE = 'scripts/.cloudinary-migration-map.json';
const WIKI_DATA_PATH = resolve(process.cwd(), 'src/data/wikiData.js');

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
  let target = '';
  let novelFilter = null;
  let articleSlugFilter = null;
  let limit = Infinity;
  let apply = false;
  let reupload = false;
  let sourcesRaw = 'postimg,local';
  let mapFile = DEFAULT_MAP_FILE;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '-h' || arg === '--help') {
      console.log(
        [
          'Script Migrasi Gambar Bertahap ke Cloudinary (Aman & Idempoten)',
          '',
          'Penggunaan:',
          '  node scripts/migrate-images-to-cloudinary.mjs --target=<wiki|novels|articles|chapters> [opsi]',
          '',
          'Opsi:',
          '  --target=<...>     WAJIB. Pilih satu: wiki | novels | articles | chapters.',
          '  --dry-run          Simulasi tanpa upload dan tanpa mengubah DB/file (DEFAULT).',
          '  --apply            Eksekusi sungguhan: upload ke Cloudinary & update DB/wikiData.js.',
          '  --novel=<slug>     Filter hanya untuk satu novel_slug (untuk target novels/chapters).',
          '  --slug=<slug>      Filter hanya untuk satu slug artikel (untuk target articles).',
          '  --limit=<N>        Batasi maksimal N gambar unik yang diproses pada batch ini.',
          '  --sources=<list>   Sumber yang dimigrasi, dipisah koma (default: postimg,local; opsi: imgur,other).',
          '  --map-file=<path>  Lokasi file log mapping URL (default: scripts/.cloudinary-migration-map.json).',
          '  --reupload         Abaikan cache mapping lokal dan upload ulang.',
          '  -h, --help         Tampilkan bantuan ini.',
          '',
          'Contoh urutan migrasi perlahan:',
          '  1) node scripts/migrate-images-to-cloudinary.mjs --target=wiki --dry-run',
          '     node scripts/migrate-images-to-cloudinary.mjs --target=wiki --apply',
          '  2) node scripts/migrate-images-to-cloudinary.mjs --target=novels --limit=5 --apply',
          '  3) node scripts/migrate-images-to-cloudinary.mjs --target=articles --limit=5 --apply',
          '  4) node scripts/migrate-images-to-cloudinary.mjs --target=chapters --novel=sao-vol-1-aincrad --apply',
        ].join('\n')
      );
      process.exit(0);
    }

    if (arg.startsWith('--target=')) {
      target = arg.slice('--target='.length).trim().toLowerCase();
    } else if (arg === '--target' && argv[i + 1]) {
      target = argv[++i].trim().toLowerCase();
    } else if (arg.startsWith('--novel=')) {
      novelFilter = arg.slice('--novel='.length).trim();
    } else if (arg === '--novel' && argv[i + 1]) {
      novelFilter = argv[++i].trim();
    } else if (arg.startsWith('--slug=')) {
      articleSlugFilter = arg.slice('--slug='.length).trim();
    } else if (arg === '--slug' && argv[i + 1]) {
      articleSlugFilter = argv[++i].trim();
    } else if (arg.startsWith('--limit=')) {
      const parsed = Number.parseInt(arg.slice('--limit='.length), 10);
      if (Number.isFinite(parsed) && parsed > 0) limit = parsed;
    } else if (arg === '--limit' && argv[i + 1]) {
      const parsed = Number.parseInt(argv[++i], 10);
      if (Number.isFinite(parsed) && parsed > 0) limit = parsed;
    } else if (arg.startsWith('--sources=')) {
      sourcesRaw = arg.slice('--sources='.length).trim();
    } else if (arg === '--sources' && argv[i + 1]) {
      sourcesRaw = argv[++i].trim();
    } else if (arg.startsWith('--map-file=')) {
      mapFile = arg.slice('--map-file='.length).trim();
    } else if (arg === '--map-file' && argv[i + 1]) {
      mapFile = argv[++i].trim();
    } else if (arg === '--apply') {
      apply = true;
    } else if (arg === '--dry-run') {
      apply = false;
    } else if (arg === '--reupload') {
      reupload = true;
    }
  }

  if (!VALID_TARGETS.has(target)) {
    console.error(
      `--target wajib diisi dengan salah satu: ${Array.from(VALID_TARGETS).join(', ')}. Jalankan dengan --help untuk contoh.`
    );
    process.exit(1);
  }

  const sources = new Set(
    sourcesRaw
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .filter((s) => VALID_SOURCES.has(s))
  );

  if (sources.size === 0) {
    console.error(
      `--sources tidak valid. Gunakan kombinasi dari: ${Array.from(VALID_SOURCES).join(', ')}`
    );
    process.exit(1);
  }

  return {
    target,
    novelFilter,
    articleSlugFilter,
    limit,
    apply,
    reupload,
    sources,
    mapFilePath: resolve(process.cwd(), mapFile),
  };
}

function classifyImageUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return 'empty';
  const url = rawUrl.trim();
  if (!url || url.startsWith('data:')) return 'empty';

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

function extractHtmlImageUrls(html) {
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

/**
 * Mengganti hanya nilai atribut src="..." di dalam tag <img ...> tanpa mengubah
 * struktur paragraf, class, alt, ataupun baris baru HTML lainnya.
 */
function replaceHtmlImageUrls(html, urlMap) {
  if (!html || typeof html !== 'string' || urlMap.size === 0) {
    return { html, replacedCount: 0 };
  }

  let replacedCount = 0;
  const nextHtml = html.replace(IMG_TAG_REGEX, (tag) =>
    tag.replace(SRC_ATTR_REGEX, (attrMatch, quote, rawSrc) => {
      const trimmed = rawSrc.trim();
      const mapped = urlMap.get(trimmed);
      if (!mapped || mapped === trimmed) return attrMatch;
      replacedCount += 1;
      return `src=${quote}${mapped}${quote}`;
    })
  );

  return { html: nextHtml, replacedCount };
}

function loadMigrationMap(mapFilePath) {
  if (!existsSync(mapFilePath)) return {};
  try {
    const parsed = JSON.parse(readFileSync(mapFilePath, 'utf8'));
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveMigrationMap(mapFilePath, mapObj) {
  const dir = dirname(mapFilePath);
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }
  writeFileSync(mapFilePath, `${JSON.stringify(mapObj, null, 2)}\n`, 'utf8');
}

function shortHash(value) {
  return crypto.createHash('sha1').update(String(value)).digest('hex').slice(0, 10);
}

function mimeFromExt(filePath) {
  const ext = extname(filePath).toLowerCase();
  switch (ext) {
    case '.jpg':
    case '.jpeg':
      return 'image/jpeg';
    case '.png':
      return 'image/png';
    case '.webp':
      return 'image/webp';
    case '.gif':
      return 'image/gif';
    case '.avif':
      return 'image/avif';
    case '.svg':
      return 'image/svg+xml';
    default:
      return 'application/octet-stream';
  }
}

function extFromMime(mimeType) {
  const clean = (mimeType || '').split(';')[0].trim().toLowerCase();
  switch (clean) {
    case 'image/jpeg':
    case 'image/jpg':
      return '.jpg';
    case 'image/png':
      return '.png';
    case 'image/webp':
      return '.webp';
    case 'image/gif':
      return '.gif';
    case 'image/avif':
      return '.avif';
    case 'image/svg+xml':
      return '.svg';
    default:
      return '.webp';
  }
}

function looksLikeImageBuffer(buffer) {
  if (!buffer || buffer.length < 12) return false;
  // JPEG
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return true;
  // PNG
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47
  ) {
    return true;
  }
  // GIF
  if (buffer.toString('ascii', 0, 3) === 'GIF') return true;
  // WEBP (RIFF....WEBP)
  if (
    buffer.toString('ascii', 0, 4) === 'RIFF' &&
    buffer.toString('ascii', 8, 12) === 'WEBP'
  ) {
    return true;
  }
  // AVIF/HEIF (....ftyp)
  if (buffer.toString('ascii', 4, 8) === 'ftyp') return true;
  // SVG
  const head = buffer.toString('utf8', 0, Math.min(buffer.length, 512)).trim();
  if (head.startsWith('<svg') || head.includes('<svg')) return true;
  return false;
}

async function readLocalImageBuffer(localUrlPath) {
  const publicRoot = resolve(process.cwd(), 'public');
  const relativePath = localUrlPath.replace(/^\/+/, '');
  const absPath = resolve(publicRoot, relativePath);

  if (!absPath.startsWith(`${publicRoot}/`) && absPath !== publicRoot) {
    throw new Error(`Path lokal tidak valid: ${localUrlPath}`);
  }
  if (!existsSync(absPath)) {
    throw new Error(`File lokal tidak ditemukan: public/${relativePath}`);
  }

  let buffer = readFileSync(absPath);
  let filename = basename(absPath);
  let mimeType = mimeFromExt(absPath);

  // SVG dari Canva biasanya membungkus JPEG/PNG base64 besar -> konversi ke WebP ringan
  if (mimeType === 'image/svg+xml' && isEmbeddedRasterSvg(buffer)) {
    const converted = await sharp(buffer, { density: 144 })
      .webp({ quality: 88 })
      .toBuffer();
    buffer = converted;
    mimeType = 'image/webp';
    filename = filename.replace(/\.svg$/i, '.webp');
  }

  return { buffer, filename, mimeType };
}

async function downloadRemoteImageBuffer(sourceUrl) {
  const response = await fetch(sourceUrl, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (compatible; LinkStartCloudinaryMigrator/1.0)',
      Accept: 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
    },
    redirect: 'follow',
    signal: AbortSignal.timeout(25000),
  });

  if (!response.ok) {
    throw new Error(`Gagal download sumber (HTTP ${response.status})`);
  }

  const contentType = (response.headers.get('content-type') || '').toLowerCase();
  const arrayBuffer = await response.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  if (!contentType.startsWith('image/') && !looksLikeImageBuffer(buffer)) {
    throw new Error(
      `Respon sumber bukan gambar valid (content-type: ${contentType || 'unknown'})`
    );
  }

  const parsed = new URL(sourceUrl);
  const rawBase = basename(parsed.pathname) || `image${extFromMime(contentType)}`;
  const filename = extname(rawBase) ? rawBase : `${rawBase}${extFromMime(contentType)}`;
  const mimeType = contentType.startsWith('image/')
    ? contentType.split(';')[0].trim()
    : mimeFromExt(filename);

  return { buffer, filename, mimeType };
}

async function migrateUniqueTasks(tasks, options) {
  const { apply, reupload, limit, mapFilePath } = options;
  const migrationMap = loadMigrationMap(mapFilePath);
  const resolvedMap = new Map();

  // Deduplikasi per oldUrl agar tidak upload ganda
  const uniqueList = [];
  const seen = new Set();
  for (const task of tasks) {
    if (seen.has(task.oldUrl)) continue;
    seen.add(task.oldUrl);
    uniqueList.push(task);
  }

  const batch = uniqueList.slice(0, limit);
  const stats = {
    totalCandidates: uniqueList.length,
    batchSize: batch.length,
    reusedFromMap: 0,
    uploaded: 0,
    failed: 0,
    failures: [],
  };

  for (let idx = 0; idx < batch.length; idx += 1) {
    const task = batch[idx];
    const progress = `[${idx + 1}/${batch.length}]`;
    const cached = migrationMap[task.oldUrl];

    if (!reupload && cached?.cloudinaryUrl) {
      resolvedMap.set(task.oldUrl, cached.cloudinaryUrl);
      stats.reusedFromMap += 1;
      console.log(`${progress} REUSE  ${task.oldUrl} -> ${cached.cloudinaryUrl}`);
      continue;
    }

    const folder = resolveUploadFolder({
      category: task.category,
      novelSlug: task.novelSlug,
    });

    if (!apply) {
      console.log(
        `${progress} DRYRUN [${task.sourceType}] ${task.oldUrl} -> folder:${folder} public_id:${task.publicId}`
      );
      continue;
    }

    try {
      let uploaded;

      if (task.sourceType === 'local') {
        const media = await readLocalImageBuffer(task.oldUrl);
        uploaded = await uploadBufferToCloudinary({
          buffer: media.buffer,
          filename: media.filename,
          mimeType: media.mimeType,
          folder,
          publicId: task.publicId,
          overwrite: true,
          uniqueFilename: false,
          tags: ['linkstart', 'migrated', task.category],
        });
      } else {
        // Utamakan remote fetch langsung dari server Cloudinary (aman dari blokir DNS ISP lokal)
        try {
          uploaded = await uploadRemoteUrlToCloudinary({
            sourceUrl: task.oldUrl,
            folder,
            publicId: task.publicId,
            overwrite: true,
            uniqueFilename: false,
            tags: ['linkstart', 'migrated', task.category],
          });
        } catch (remoteErr) {
          // Jangan fallback jika error berasal dari kredensial/signature Cloudinary
          if (/signature|api_key|cloud_name|unauthorized|invalid credentials/i.test(remoteErr.message || '')) {
            throw remoteErr;
          }
          // Fallback: coba unduh lokal lalu upload buffer
          try {
            const media = await downloadRemoteImageBuffer(task.oldUrl);
            uploaded = await uploadBufferToCloudinary({
              buffer: media.buffer,
              filename: media.filename,
              mimeType: media.mimeType,
              folder,
              publicId: task.publicId,
              overwrite: true,
              uniqueFilename: false,
              tags: ['linkstart', 'migrated', task.category],
            });
          } catch {
            throw remoteErr;
          }
        }
      }

      migrationMap[task.oldUrl] = {
        cloudinaryUrl: uploaded.url,
        rawUrl: uploaded.rawUrl,
        publicId: uploaded.publicId,
        sourceType: task.sourceType,
        category: task.category,
        bytes: uploaded.bytes,
        format: uploaded.format,
        migratedAt: new Date().toISOString(),
      };
      saveMigrationMap(mapFilePath, migrationMap);

      resolvedMap.set(task.oldUrl, uploaded.url);
      stats.uploaded += 1;
      console.log(
        `${progress} OK     ${task.oldUrl} -> ${uploaded.url} (${Math.round((uploaded.bytes || 0) / 1024)} KB)`
      );
    } catch (err) {
      stats.failed += 1;
      stats.failures.push({ url: task.oldUrl, error: err.message });
      console.error(`${progress} GAGAL  ${task.oldUrl} -> ${err.message}`);
    }
  }

  return { resolvedMap, stats };
}

async function runWikiMigration(options) {
  const tasks = [];
  for (const [slug, data] of Object.entries(WIKI_DATA)) {
    const images = Array.isArray(data?.images) ? data.images : [];
    for (const img of images) {
      const url = img?.url?.trim();
      if (!url) continue;
      const sourceType = classifyImageUrl(url);
      if (!options.sources.has(sourceType)) continue;

      const base =
        sourceType === 'local'
          ? sanitizeFolderSegment(basename(url, extname(url)))
          : `${sanitizeFolderSegment(slug)}-${shortHash(url)}`;

      tasks.push({
        oldUrl: url,
        sourceType,
        category: 'wiki',
        novelSlug: '',
        publicId: base || `wiki-${shortHash(url)}`,
      });
    }
  }

  const { resolvedMap, stats } = await migrateUniqueTasks(tasks, options);

  let updatedReplacements = 0;
  const migratedLocalFiles = [];

  if (options.apply && resolvedMap.size > 0) {
    let sourceText = readFileSync(WIKI_DATA_PATH, 'utf8');
    for (const [oldUrl, newUrl] of resolvedMap.entries()) {
      const singleQuoted = `'${oldUrl}'`;
      const doubleQuoted = `"${oldUrl}"`;

      if (sourceText.includes(singleQuoted)) {
        const parts = sourceText.split(singleQuoted);
        updatedReplacements += parts.length - 1;
        sourceText = parts.join(`'${newUrl}'`);
      }
      if (sourceText.includes(doubleQuoted)) {
        const parts = sourceText.split(doubleQuoted);
        updatedReplacements += parts.length - 1;
        sourceText = parts.join(`"${newUrl}"`);
      }

      if (oldUrl.startsWith('/images/wiki/')) {
        migratedLocalFiles.push(`public${oldUrl}`);
      }
    }

    if (updatedReplacements > 0) {
      writeFileSync(WIKI_DATA_PATH, sourceText, 'utf8');
    }
  }

  return {
    stats,
    updatedDocs: updatedReplacements > 0 ? 1 : 0,
    updatedReplacements,
    migratedLocalFiles,
  };
}

async function runNovelsMigration(options) {
  const query = options.novelFilter ? { novel_slug: options.novelFilter } : {};
  const novels = await Novel.find(query)
    .select('_id novel_slug cover_image affiliate_image synopsis')
    .lean();

  const tasks = [];
  for (const novel of novels) {
    const slug = sanitizeFolderSegment(novel.novel_slug || String(novel._id));
    if (novel.cover_image) {
      const sourceType = classifyImageUrl(novel.cover_image);
      if (options.sources.has(sourceType)) {
        tasks.push({
          oldUrl: novel.cover_image.trim(),
          sourceType,
          category: 'covers',
          novelSlug: slug,
          publicId: `${slug}-cover`,
        });
      }
    }
    if (novel.affiliate_image) {
      const sourceType = classifyImageUrl(novel.affiliate_image);
      if (options.sources.has(sourceType)) {
        tasks.push({
          oldUrl: novel.affiliate_image.trim(),
          sourceType,
          category: 'affiliates',
          novelSlug: slug,
          publicId: `${slug}-affiliate`,
        });
      }
    }
    const synopsisUrls = extractHtmlImageUrls(novel.synopsis);
    synopsisUrls.forEach((url, idx) => {
      const sourceType = classifyImageUrl(url);
      if (options.sources.has(sourceType)) {
        const seq = String(idx + 1).padStart(2, '0');
        tasks.push({
          oldUrl: url,
          sourceType,
          category: 'covers',
          novelSlug: slug,
          publicId: `${slug}-synopsis-${seq}`,
        });
      }
    });
  }

  const { resolvedMap, stats } = await migrateUniqueTasks(tasks, options);

  let updatedDocs = 0;
  let updatedReplacements = 0;

  if (options.apply && resolvedMap.size > 0) {
    for (const novel of novels) {
      const updateFields = {};
      if (novel.cover_image && resolvedMap.has(novel.cover_image.trim())) {
        updateFields.cover_image = resolvedMap.get(novel.cover_image.trim());
        updatedReplacements += 1;
      }
      if (novel.affiliate_image && resolvedMap.has(novel.affiliate_image.trim())) {
        updateFields.affiliate_image = resolvedMap.get(novel.affiliate_image.trim());
        updatedReplacements += 1;
      }
      if (novel.synopsis) {
        const replaced = replaceHtmlImageUrls(novel.synopsis, resolvedMap);
        if (replaced.replacedCount > 0) {
          updateFields.synopsis = replaced.html;
          updatedReplacements += replaced.replacedCount;
        }
      }

      if (Object.keys(updateFields).length > 0) {
        await Novel.updateOne({ _id: novel._id }, { $set: updateFields });
        updatedDocs += 1;
      }
    }
  }

  return { stats, updatedDocs, updatedReplacements };
}

async function runArticlesMigration(options) {
  const query = options.articleSlugFilter ? { slug: options.articleSlugFilter } : {};
  const articles = await Article.find(query)
    .select('_id slug image affiliate_image content')
    .lean();

  const tasks = [];
  for (const article of articles) {
    const slug = sanitizeFolderSegment(article.slug || String(article._id));
    if (article.image) {
      const sourceType = classifyImageUrl(article.image);
      if (options.sources.has(sourceType)) {
        tasks.push({
          oldUrl: article.image.trim(),
          sourceType,
          category: 'articles',
          novelSlug: '',
          publicId: `${slug}-cover`,
        });
      }
    }
    if (article.affiliate_image) {
      const sourceType = classifyImageUrl(article.affiliate_image);
      if (options.sources.has(sourceType)) {
        tasks.push({
          oldUrl: article.affiliate_image.trim(),
          sourceType,
          category: 'affiliates',
          novelSlug: '',
          publicId: `${slug}-affiliate`,
        });
      }
    }
    const articleUrls = extractHtmlImageUrls(article.content);
    articleUrls.forEach((url, idx) => {
      const sourceType = classifyImageUrl(url);
      if (options.sources.has(sourceType)) {
        const seq = String(idx + 1).padStart(2, '0');
        tasks.push({
          oldUrl: url,
          sourceType,
          category: 'articles',
          novelSlug: '',
          publicId: `${slug}-${seq}`,
        });
      }
    });
  }

  const { resolvedMap, stats } = await migrateUniqueTasks(tasks, options);

  let updatedDocs = 0;
  let updatedReplacements = 0;

  if (options.apply && resolvedMap.size > 0) {
    for (const article of articles) {
      const updateFields = {};
      if (article.image && resolvedMap.has(article.image.trim())) {
        updateFields.image = resolvedMap.get(article.image.trim());
        updatedReplacements += 1;
      }
      if (article.affiliate_image && resolvedMap.has(article.affiliate_image.trim())) {
        updateFields.affiliate_image = resolvedMap.get(article.affiliate_image.trim());
        updatedReplacements += 1;
      }
      if (article.content) {
        const replaced = replaceHtmlImageUrls(article.content, resolvedMap);
        if (replaced.replacedCount > 0) {
          updateFields.content = replaced.html;
          updatedReplacements += replaced.replacedCount;
        }
      }

      if (Object.keys(updateFields).length > 0) {
        await Article.updateOne({ _id: article._id }, { $set: updateFields });
        updatedDocs += 1;
      }
    }
  }

  return { stats, updatedDocs, updatedReplacements };
}

async function runChaptersMigration(options) {
  const novelQuery = options.novelFilter ? { novel_slug: options.novelFilter } : {};
  const novels = await Novel.find(novelQuery).select('_id novel_slug').lean();

  if (options.novelFilter && novels.length === 0) {
    throw new Error(`Novel dengan slug "${options.novelFilter}" tidak ditemukan.`);
  }

  const novelSlugById = new Map(novels.map((n) => [String(n._id), n.novel_slug]));
  const chapterQuery = options.novelFilter
    ? { novel: { $in: novels.map((n) => n._id) } }
    : {};

  const chapters = await Chapter.find(chapterQuery)
    .select('_id novel chapter_slug content')
    .lean();

  const tasks = [];
  for (const chapter of chapters) {
    const parentSlug = sanitizeFolderSegment(
      novelSlugById.get(String(chapter.novel)) || String(chapter.novel)
    );
    const chSlug = sanitizeFolderSegment(chapter.chapter_slug || String(chapter._id));

    const chapterUrls = extractHtmlImageUrls(chapter.content);
    chapterUrls.forEach((url, idx) => {
      const sourceType = classifyImageUrl(url);
      if (options.sources.has(sourceType)) {
        const seq = String(idx + 1).padStart(2, '0');
        tasks.push({
          oldUrl: url,
          sourceType,
          category: 'chapters',
          novelSlug: parentSlug,
          publicId: `${chSlug}-${seq}`,
        });
      }
    });
  }

  const { resolvedMap, stats } = await migrateUniqueTasks(tasks, options);

  let updatedDocs = 0;
  let updatedReplacements = 0;

  if (options.apply && resolvedMap.size > 0) {
    for (const chapter of chapters) {
      const replaced = replaceHtmlImageUrls(chapter.content, resolvedMap);
      if (replaced.replacedCount > 0) {
        await Chapter.updateOne(
          { _id: chapter._id },
          { $set: { content: replaced.html } }
        );
        updatedDocs += 1;
        updatedReplacements += replaced.replacedCount;
      }
    }
  }

  return { stats, updatedDocs, updatedReplacements };
}

async function main() {
  const options = parseArgs(process.argv.slice(2));

  loadEnvKeys([
    'MONGODB_URI',
    'CLOUDINARY_CLOUD_NAME',
    'CLOUDINARY_API_KEY',
    'CLOUDINARY_API_SECRET',
    'CLOUDINARY_BASE_FOLDER',
  ]);

  if (options.apply && !isCloudinaryConfigured()) {
    console.error(
      'Mode --apply membutuhkan konfigurasi Cloudinary di .env.local (CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET).'
    );
    process.exit(1);
  }

  const needsDb = options.target !== 'wiki';
  if (needsDb) {
    if (!process.env.MONGODB_URI) {
      console.error('MONGODB_URI tidak ditemukan di environment maupun .env.local.');
      process.exit(1);
    }
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 8000,
    });
  }

  console.log('\n=== MIGRASI GAMBAR KE CLOUDINARY ===');
  console.log(`Mode    : ${options.apply ? 'APPLY (Upload & Update)' : 'DRY-RUN (Simulasi)'}`);
  console.log(`Target  : ${options.target}`);
  console.log(`Sumber  : ${Array.from(options.sources).join(', ')}`);
  if (options.novelFilter) console.log(`Novel   : ${options.novelFilter}`);
  if (options.articleSlugFilter) console.log(`Artikel : ${options.articleSlugFilter}`);
  if (Number.isFinite(options.limit)) console.log(`Limit   : ${options.limit} gambar unik`);
  console.log('');

  let result;
  try {
    if (options.target === 'wiki') {
      result = await runWikiMigration(options);
    } else if (options.target === 'novels') {
      result = await runNovelsMigration(options);
    } else if (options.target === 'articles') {
      result = await runArticlesMigration(options);
    } else if (options.target === 'chapters') {
      result = await runChaptersMigration(options);
    }
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  }

  console.log('\n--- Ringkasan ---');
  console.log(`Kandidat URL unik : ${result.stats.totalCandidates}`);
  console.log(`Diproses di batch : ${result.stats.batchSize}`);
  console.log(`Upload baru       : ${result.stats.uploaded}`);
  console.log(`Reuse dari map    : ${result.stats.reusedFromMap}`);
  console.log(`Gagal             : ${result.stats.failed}`);
  if (options.apply) {
    console.log(`Dokumen/file diupdate : ${result.updatedDocs}`);
    console.log(`Total URL diganti     : ${result.updatedReplacements}`);
  } else {
    console.log('Catatan: Tidak ada perubahan yang ditulis. Tambahkan --apply untuk mengeksekusi.');
  }

  if (result.migratedLocalFiles && result.migratedLocalFiles.length > 0) {
    console.log(
      '\nFile lokal berikut sudah diganti URL-nya di src/data/wikiData.js (hapus manual setelah dicek tampil normal di browser):'
    );
    for (const filePath of result.migratedLocalFiles) {
      console.log(`  - ${filePath}`);
    }
  }

  if (result.stats.failures.length > 0) {
    console.log('\nDaftar URL yang gagal:');
    for (const fail of result.stats.failures) {
      console.log(`  - ${fail.url}: ${fail.error}`);
    }
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('Migrasi gagal:', err);
  process.exit(1);
});
