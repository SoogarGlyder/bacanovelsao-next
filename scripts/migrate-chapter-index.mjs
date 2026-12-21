import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import mongoose from 'mongoose';

/**
 * Fallback reader untuk `.env.local` apabila script dijalankan tanpa `--env-file=.env.local`
 * (atau pada versi Node.js yang belum mempopulasi `MONGODB_URI` otomatis).
 * Hanya mengisi key yang belum ada di `process.env` dan tidak pernah mencetak nilai secret.
 */
function loadEnvLocalFallback() {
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
    if (!key || process.env[key]) continue;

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

// Definisi skema/index diselaraskan 1:1 dengan src/models/Chapter.js dan src/models/Comment.js
// agar script .mjs ini berjalan konsisten di Node.js tanpa mengubah "type" di package.json.
const ChapterSchema = new mongoose.Schema({
  novel: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Novel',
    required: true,
    index: true,
  },
  title: { type: String, required: true },
  chapter_number: { type: Number, required: true },
  chapter_slug: { type: String, required: true, trim: true },
  content: { type: String, required: true },
  views: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});
ChapterSchema.index({ novel: 1, chapter_slug: 1 }, { unique: true });

const CommentSchema = new mongoose.Schema({
  novelSlug: { type: String, required: true, index: true },
  chapterSlug: { type: String, required: true, index: true },
  name: { type: String, required: true, trim: true, maxlength: 50 },
  content: { type: String, required: true, trim: true, maxlength: 1000 },
  createdAt: { type: Date, default: Date.now },
});
CommentSchema.index({ novelSlug: 1, chapterSlug: 1, createdAt: -1 });

const Chapter =
  mongoose.models.Chapter || mongoose.model('Chapter', ChapterSchema);
const Comment =
  mongoose.models.Comment || mongoose.model('Comment', CommentSchema);

async function getIndexesSafe(model) {
  try {
    return await model.collection.indexes();
  } catch (error) {
    if (error?.codeName === 'NamespaceNotFound' || error?.code === 26) {
      return [];
    }
    throw error;
  }
}

function formatIndexSummary(indexes) {
  if (!indexes.length) {
    return '  (belum ada index / koleksi belum terbentuk)';
  }
  return indexes
    .map((idx) => {
      const uniqueFlag = idx.unique ? ' [UNIQUE]' : '';
      return `  - ${idx.name}: ${JSON.stringify(idx.key)}${uniqueFlag}`;
    })
    .join('\n');
}

async function runMigration() {
  loadEnvLocalFallback();

  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    console.error(
      '[ERROR] MONGODB_URI tidak ditemukan. Jalankan dengan:\n' +
        '  node --env-file=.env.local scripts/migrate-chapter-index.mjs'
    );
    process.exit(1);
  }

  console.log('=== Migrasi Index Chapter & Comment (Idempotent) ===');
  console.log('Menghubungkan ke MongoDB...');

  await mongoose.connect(mongoUri, { bufferCommands: false });
  console.log('Terhubung ke MongoDB.\n');

  try {
    // 1. Tampilkan daftar index SEBELUM migrasi
    const [chapterIndexesBefore, commentIndexesBefore] = await Promise.all([
      getIndexesSafe(Chapter),
      getIndexesSafe(Comment),
    ]);

    console.log('[SEBELUM] Index koleksi chapters:');
    console.log(formatIndexSummary(chapterIndexesBefore));
    console.log('\n[SEBELUM] Index koleksi comments:');
    console.log(formatIndexSummary(commentIndexesBefore));

    // 2. Cek dan hapus index lama global `chapter_slug_1` bila ada
    const hasLegacyChapterSlugIndex = chapterIndexesBefore.some(
      (idx) => idx.name === 'chapter_slug_1'
    );

    console.log('');
    if (hasLegacyChapterSlugIndex) {
      console.log('Menemukan index lama "chapter_slug_1" pada chapters. Menghapus...');
      await Chapter.collection.dropIndex('chapter_slug_1');
      console.log('Index "chapter_slug_1" berhasil dihapus.');
    } else {
      console.log(
        'Index lama "chapter_slug_1" tidak ditemukan pada chapters (sudah bersih / dilewati).'
      );
    }

    // 3. Sinkronkan index Chapter & Comment
    console.log('\nMenjalankan Chapter.syncIndexes()...');
    const droppedChapter = await Chapter.syncIndexes();
    console.log(
      `Chapter.syncIndexes() selesai. Index yang dihapus oleh syncIndexes: ${
        droppedChapter.length ? droppedChapter.join(', ') : '(tidak ada)'
      }`
    );

    console.log('\nMenjalankan Comment.syncIndexes()...');
    const droppedComment = await Comment.syncIndexes();
    console.log(
      `Comment.syncIndexes() selesai. Index yang dihapus oleh syncIndexes: ${
        droppedComment.length ? droppedComment.join(', ') : '(tidak ada)'
      }`
    );

    // 4. Tampilkan daftar index SESUDAH migrasi
    const [chapterIndexesAfter, commentIndexesAfter] = await Promise.all([
      getIndexesSafe(Chapter),
      getIndexesSafe(Comment),
    ]);

    console.log('\n[SESUDAH] Index koleksi chapters:');
    console.log(formatIndexSummary(chapterIndexesAfter));
    console.log('\n[SESUDAH] Index koleksi comments:');
    console.log(formatIndexSummary(commentIndexesAfter));

    console.log('\nMigrasi index selesai dengan aman tanpa mengubah dokumen existing.');
  } finally {
    await mongoose.disconnect();
    console.log('Koneksi MongoDB ditutup.');
  }
}

runMigration().catch((error) => {
  console.error('[ERROR] Migrasi index gagal:', error?.message || error);
  process.exit(1);
});
