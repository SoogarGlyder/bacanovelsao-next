import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import mongoose from 'mongoose';
import {
  isCloudinaryConfigured,
  listCloudinaryResources,
  renameCloudinaryAsset,
  updateCloudinaryDisplayName,
} from '../src/lib/cloudinary.js';
import Novel from '../src/models/Novel.js';
import Article from '../src/models/Article.js';

const DEFAULT_MAP_FILE = 'scripts/.cloudinary-migration-map.json';
const HASH_SUFFIX_REGEX = /-[0-9a-f]{10}$/i;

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

function extractCloudinaryPublicId(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  const marker = '/image/upload/';
  const idx = trimmed.indexOf(marker);
  if (idx === -1 || !trimmed.includes('res.cloudinary.com')) return null;

  const pathPart = trimmed.slice(idx + marker.length).split('?')[0];
  const segments = pathPart.split('/').filter(Boolean);

  // Lewati segmen transformasi (mis. f_auto,q_auto) dan versi (mis. v1798455324)
  let startIndex = 0;
  while (startIndex < segments.length) {
    const seg = segments[startIndex];
    const isTransform = seg.includes(',') || /^[a-z]{1,3}_[^/]+$/.test(seg);
    const isVersion = /^v\d+$/.test(seg);
    if (isTransform || isVersion) {
      startIndex += 1;
    } else {
      break;
    }
  }

  const remaining = segments.slice(startIndex).join('/');
  if (!remaining) return null;

  // Hapus ekstensi file di ujung (mis. .webp, .jpg, .png, .avif)
  return remaining.replace(/\.[a-z0-9]{2,5}$/i, '');
}

function parseArgs(argv) {
  const apply = argv.includes('--apply');
  return {
    apply,
    mapFilePath: resolve(process.cwd(), DEFAULT_MAP_FILE),
  };
}

async function main() {
  const { apply, mapFilePath } = parseArgs(process.argv.slice(2));

  loadEnvKeys([
    'MONGODB_URI',
    'CLOUDINARY_CLOUD_NAME',
    'CLOUDINARY_API_KEY',
    'CLOUDINARY_API_SECRET',
  ]);

  if (!process.env.MONGODB_URI) {
    console.error('MONGODB_URI tidak ditemukan.');
    process.exit(1);
  }
  if (apply && !isCloudinaryConfigured()) {
    console.error('Konfigurasi Cloudinary belum lengkap di .env.local.');
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 8000,
  });

  try {
    const novels = await Novel.find({})
      .select('_id novel_slug cover_image affiliate_image')
      .lean();
    const articles = await Article.find({})
      .select('_id slug image affiliate_image')
      .lean();

    // Kumpulkan semua public_id unik yang masih punya akhiran hash 10 hex
    const renameJobs = new Map();

    const collect = (url) => {
      const publicId = extractCloudinaryPublicId(url);
      if (!publicId || !HASH_SUFFIX_REGEX.test(publicId)) return;
      const toPublicId = publicId.replace(HASH_SUFFIX_REGEX, '');
      if (!toPublicId || toPublicId === publicId) return;

      if (!renameJobs.has(publicId)) {
        renameJobs.set(publicId, {
          fromPublicId: publicId,
          toPublicId,
          oldUrls: new Set(),
        });
      }
      renameJobs.get(publicId).oldUrls.add(url.trim());
    };

    for (const novel of novels) {
      if (novel.cover_image) collect(novel.cover_image);
      if (novel.affiliate_image) collect(novel.affiliate_image);
    }
    for (const article of articles) {
      if (article.image) collect(article.image);
      if (article.affiliate_image) collect(article.affiliate_image);
    }

    const jobs = Array.from(renameJobs.values());
    console.log('\n=== RENAME PUBLIC_ID CLOUDINARY (HAPUS SUFFIX HASH) ===');
    console.log(`Mode   : ${apply ? 'APPLY (Rename Cloudinary & Update MongoDB)' : 'DRY-RUN'}`);
    console.log(`Total  : ${jobs.length} aset unik\n`);

    const urlReplacements = new Map();
    const publicIdMap = new Map();
    let renamedCount = 0;
    let failedCount = 0;

    for (let i = 0; i < jobs.length; i += 1) {
      const job = jobs[i];
      const prefix = `[${i + 1}/${jobs.length}]`;

      if (!apply) {
        console.log(`${prefix} DRYRUN ${job.fromPublicId} -> ${job.toPublicId}`);
        continue;
      }

      try {
        const res = await renameCloudinaryAsset({
          fromPublicId: job.fromPublicId,
          toPublicId: job.toPublicId,
          overwrite: true,
          invalidate: true,
        });

        for (const oldUrl of job.oldUrls) {
          urlReplacements.set(oldUrl, res.url);
        }
        publicIdMap.set(job.fromPublicId, {
          newPublicId: res.publicId,
          newUrl: res.url,
          newRawUrl: res.rawUrl,
        });
        renamedCount += 1;
        console.log(`${prefix} OK     ${job.fromPublicId} -> ${res.publicId}`);
      } catch (err) {
        failedCount += 1;
        console.error(`${prefix} GAGAL  ${job.fromPublicId}: ${err.message}`);
      }
    }

    let updatedNovels = 0;
    let updatedArticles = 0;

    if (apply && urlReplacements.size > 0) {
      for (const novel of novels) {
        const updates = {};
        if (novel.cover_image && urlReplacements.has(novel.cover_image.trim())) {
          updates.cover_image = urlReplacements.get(novel.cover_image.trim());
        }
        if (novel.affiliate_image && urlReplacements.has(novel.affiliate_image.trim())) {
          updates.affiliate_image = urlReplacements.get(novel.affiliate_image.trim());
        }
        if (Object.keys(updates).length > 0) {
          await Novel.updateOne({ _id: novel._id }, { $set: updates });
          updatedNovels += 1;
        }
      }

      for (const article of articles) {
        const updates = {};
        if (article.image && urlReplacements.has(article.image.trim())) {
          updates.image = urlReplacements.get(article.image.trim());
        }
        if (article.affiliate_image && urlReplacements.has(article.affiliate_image.trim())) {
          updates.affiliate_image = urlReplacements.get(article.affiliate_image.trim());
        }
        if (Object.keys(updates).length > 0) {
          await Article.updateOne({ _id: article._id }, { $set: updates });
          updatedArticles += 1;
        }
      }

      // Sinkronkan file cache lokal scripts/.cloudinary-migration-map.json jika ada
      if (existsSync(mapFilePath)) {
        try {
          const mapData = JSON.parse(readFileSync(mapFilePath, 'utf8'));
          let mapChanged = false;
          for (const entry of Object.values(mapData)) {
            if (entry?.publicId && publicIdMap.has(entry.publicId)) {
              const next = publicIdMap.get(entry.publicId);
              entry.publicId = next.newPublicId;
              entry.cloudinaryUrl = next.newUrl;
              entry.rawUrl = next.newRawUrl;
              mapChanged = true;
            }
          }
          if (mapChanged) {
            writeFileSync(mapFilePath, `${JSON.stringify(mapData, null, 2)}\n`, 'utf8');
          }
        } catch (err) {
          console.warn('Peringatan: gagal sinkronkan file map lokal:', err.message);
        }
      }
    }

    // Tahap 2: Sinkronkan display_name di Media Library Cloudinary (Dynamic Folder Mode)
    // jika masih ada aset di bawah linkstart/ yang display_name-nya berakhiran hash 10 hex.
    let displayNameSynced = 0;
    let displayNameFailed = 0;

    if (isCloudinaryConfigured()) {
      const resources = await listCloudinaryResources({ prefix: 'linkstart/' });
      const dirtyDisplayNames = resources.filter((res) => {
        const expected = String(res.public_id || '').split('/').pop();
        return (
          expected &&
          res.display_name &&
          res.display_name !== expected &&
          HASH_SUFFIX_REGEX.test(res.display_name)
        );
      });

      if (dirtyDisplayNames.length > 0) {
        console.log(
          `\nSinkronisasi display_name Media Library: ${dirtyDisplayNames.length} aset`
        );
        for (let i = 0; i < dirtyDisplayNames.length; i += 1) {
          const item = dirtyDisplayNames[i];
          const expected = String(item.public_id).split('/').pop();
          const prefix = `[${i + 1}/${dirtyDisplayNames.length}]`;

          if (!apply) {
            console.log(
              `${prefix} DRYRUN display_name ${item.display_name} -> ${expected}`
            );
            continue;
          }

          try {
            await updateCloudinaryDisplayName({
              publicId: item.public_id,
              displayName: expected,
            });
            displayNameSynced += 1;
            console.log(`${prefix} OK     display_name -> ${expected}`);
          } catch (err) {
            displayNameFailed += 1;
            console.error(
              `${prefix} GAGAL  display_name ${item.public_id}: ${err.message}`
            );
          }
        }
      }
    }

    console.log('\n--- Ringkasan ---');
    console.log(`Aset di-rename    : ${renamedCount}/${jobs.length}`);
    console.log(`Display name sync : ${displayNameSynced}`);
    console.log(`Gagal             : ${failedCount + displayNameFailed}`);
    if (apply) {
      console.log(`Novel diupdate    : ${updatedNovels}`);
      console.log(`Artikel diupdate  : ${updatedArticles}`);
    }
    if (failedCount > 0 || displayNameFailed > 0) {
      process.exitCode = 1;
    }
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  }
}

main().catch((err) => {
  console.error('Rename gagal:', err);
  process.exit(1);
});
