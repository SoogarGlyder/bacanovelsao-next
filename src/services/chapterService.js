import { cache } from 'react';
import mongoose from 'mongoose';
import dbConnect from '@/lib/dbConnect';
import Chapter from '@/models/Chapter';
import Novel from '@/models/Novel';
import { getNovelBySlug, getNextNovelInSerie } from '@/services/novelService';

function serializeDate(value) {
  if (!value) return undefined;
  return value instanceof Date ? value.toISOString() : value;
}

export function serializeChapter(doc) {
  if (!doc) return null;

  let serializedNovel = null;
  if (doc.novel) {
    if (typeof doc.novel === 'object' && doc.novel._id) {
      serializedNovel = {
        ...doc.novel,
        _id: doc.novel._id.toString(),
      };
    } else {
      serializedNovel = doc.novel.toString();
    }
  }

  return {
    ...doc,
    _id: doc._id.toString(),
    novel: serializedNovel,
    createdAt: serializeDate(doc.createdAt),
    updatedAt: serializeDate(doc.updatedAt),
  };
}

export async function getChaptersByNovelId(novelId, { includeContent = false } = {}) {
  if (!novelId) return [];

  await dbConnect();
  let query = Chapter.find({ novel: novelId }).sort({ chapter_number: 1 });

  if (!includeContent) {
    query = query.select('title chapter_slug chapter_number novel createdAt');
  }

  const chapters = await query.lean();
  return chapters.map(serializeChapter);
}

export async function getChapters({ novelId, includeContent = false } = {}) {
  await dbConnect();

  const filter = novelId ? { novel: novelId } : {};
  let query = Chapter.find(filter)
    .populate('novel', 'title novel_slug')
    .sort({ chapter_number: 1 });

  if (!includeContent) {
    query = query.select('-content');
  }

  const chapters = await query.lean();
  return chapters.map(serializeChapter);
}

export async function getChapterById(chapterId) {
  if (!chapterId) return null;

  await dbConnect();
  const chapter = await Chapter.findById(chapterId)
    .populate('novel', 'title novel_slug')
    .lean();

  return serializeChapter(chapter);
}

/**
 * Always scopes chapter lookup to its parent novel ({ novel: novel._id, chapter_slug }).
 */
export const getChapterByNovelAndSlug = cache(async (novelSlug, chapterSlug) => {
  if (!novelSlug || !chapterSlug) return null;

  const novel = await getNovelBySlug(novelSlug);
  if (!novel) return null;

  await dbConnect();
  const chapter = await Chapter.findOne({
    novel: novel._id,
    chapter_slug: chapterSlug,
  }).lean();

  if (!chapter) return null;

  return {
    novel,
    chapter: serializeChapter(chapter),
  };
});

/**
 * Deduplicated via React.cache() so generateMetadata() and Page() share one DB read.
 * Always binds chapter queries to the resolved parent novel._id.
 */
export const getChapterReadData = cache(async (novelSlug, chapterSlug) => {
  if (!novelSlug || !chapterSlug) return null;

  const novel = await getNovelBySlug(novelSlug);
  if (!novel) return null;

  await dbConnect();

  const [currentChapter, allChapters, nextNovel] = await Promise.all([
    Chapter.findOne({
      novel: novel._id,
      chapter_slug: chapterSlug,
    }).lean(),
    Chapter.find({ novel: novel._id })
      .select('title chapter_slug chapter_number')
      .sort({ chapter_number: 1 })
      .lean(),
    getNextNovelInSerie(novel.serie, novel.novel_slug),
  ]);

  if (!currentChapter) return null;

  const serializedAllChapters = allChapters.map((item) => ({
    ...item,
    _id: item._id.toString(),
  }));

  const currentIndex = serializedAllChapters.findIndex(
    (item) => item.chapter_slug === chapterSlug
  );

  const prevChapter =
    currentIndex > 0 ? serializedAllChapters[currentIndex - 1] : null;
  const nextChapter =
    currentIndex !== -1 && currentIndex < serializedAllChapters.length - 1
      ? serializedAllChapters[currentIndex + 1]
      : null;

  return {
    novel,
    chapter: serializeChapter(currentChapter),
    allChapters: serializedAllChapters,
    prevChapter,
    nextChapter,
    nextNovel,
  };
});

export async function createChapter(data) {
  await dbConnect();

  const created = await Chapter.create(data);
  const parentNovel = await Novel.findByIdAndUpdate(
    data.novel,
    { last_updated: new Date() },
    { new: true }
  )
    .select('title novel_slug')
    .lean();

  return {
    chapter: serializeChapter(created.toObject()),
    parentNovel: parentNovel
      ? {
          _id: parentNovel._id.toString(),
          title: parentNovel.title,
          novel_slug: parentNovel.novel_slug,
        }
      : null,
  };
}

export async function updateChapter(chapterId, data) {
  await dbConnect();

  const updated = await Chapter.findByIdAndUpdate(chapterId, data, {
    new: true,
    runValidators: true,
  }).lean();

  if (!updated) return null;

  const parentNovel = updated.novel
    ? await Novel.findById(updated.novel).select('title novel_slug').lean()
    : null;

  return {
    chapter: serializeChapter(updated),
    parentNovel: parentNovel
      ? {
          _id: parentNovel._id.toString(),
          title: parentNovel.title,
          novel_slug: parentNovel.novel_slug,
        }
      : null,
  };
}

export async function deleteChapter(chapterId) {
  await dbConnect();

  const deleted = await Chapter.findByIdAndDelete(chapterId).lean();
  if (!deleted) return null;

  const parentNovel = deleted.novel
    ? await Novel.findById(deleted.novel).select('title novel_slug').lean()
    : null;

  return {
    chapter: serializeChapter(deleted),
    parentNovel: parentNovel
      ? {
          _id: parentNovel._id.toString(),
          title: parentNovel.title,
          novel_slug: parentNovel.novel_slug,
        }
      : null,
  };
}

/**
 * Increments chapter views strictly by chapterId or { novel: novel._id, chapter_slug }.
 * Never queries by { chapter_slug } alone.
 */
export async function incrementChapterViews({ chapterId, novelSlug, chapterSlug } = {}) {
  await dbConnect();

  if (chapterId && mongoose.Types.ObjectId.isValid(chapterId)) {
    const updated = await Chapter.findByIdAndUpdate(
      chapterId,
      { $inc: { views: 1 } },
      { new: true, strict: false }
    )
      .select('_id views')
      .lean();

    if (updated) {
      return {
        _id: updated._id.toString(),
        views: updated.views ?? 0,
      };
    }
  }

  if (novelSlug && chapterSlug) {
    const novel = await Novel.findOne({ novel_slug: novelSlug })
      .select('_id')
      .lean();

    if (!novel) return null;

    const updated = await Chapter.findOneAndUpdate(
      { novel: novel._id, chapter_slug: chapterSlug },
      { $inc: { views: 1 } },
      { new: true, strict: false }
    )
      .select('_id views')
      .lean();

    if (!updated) return null;
    return {
      _id: updated._id.toString(),
      views: updated.views ?? 0,
    };
  }

  return null;
}
