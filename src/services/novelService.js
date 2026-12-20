import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import dbConnect from '@/lib/dbConnect';
import Novel from '@/models/Novel';
import Chapter from '@/models/Chapter';

function serializeDate(value) {
  if (!value) return undefined;
  return value instanceof Date ? value.toISOString() : value;
}

export function serializeNovel(doc) {
  if (!doc) return null;

  return {
    ...doc,
    _id: doc._id.toString(),
    last_updated: serializeDate(doc.last_updated),
    createdAt: serializeDate(doc.createdAt),
    updatedAt: serializeDate(doc.updatedAt),
  };
}

export async function getNovels({ serie, fields } = {}) {
  await dbConnect();

  const query = serie ? { serie } : {};
  let cursor = Novel.find(query).sort({ title: 1 });

  if (fields) {
    cursor = cursor.select(fields);
  }

  const novels = await cursor.lean();
  return novels.map(serializeNovel);
}

const getCachedCatalogNovels = unstable_cache(
  async () =>
    getNovels({
      fields: 'title novel_slug serie cover_image last_updated',
    }),
  ['catalog-novels'],
  { revalidate: 3600, tags: ['novels'] }
);

export async function getCatalogNovels() {
  return getCachedCatalogNovels();
}

export const getNovelBySlug = cache(async (novelSlug) => {
  if (!novelSlug) return null;

  await dbConnect();
  const novel = await Novel.findOne({ novel_slug: novelSlug }).lean();
  return serializeNovel(novel);
});

export const getNovelWithChapters = cache(async (novelSlug) => {
  const novel = await getNovelBySlug(novelSlug);
  if (!novel) return null;

  const chapters = await Chapter.find({ novel: novel._id })
    .select('title chapter_slug chapter_number')
    .sort({ chapter_number: 1 })
    .lean();

  const serializedChapters = chapters.map((chapter) => ({
    ...chapter,
    _id: chapter._id.toString(),
  }));

  return {
    novel,
    chapters: serializedChapters,
  };
});

export async function getNovelById(id) {
  if (!id) return null;

  await dbConnect();
  const novel = await Novel.findById(id).lean();
  return serializeNovel(novel);
}

export async function getNextNovelInSerie(serie, currentNovelSlug) {
  if (!serie || !currentNovelSlug) return null;

  await dbConnect();
  const novels = await Novel.find({ serie })
    .select('title novel_slug')
    .sort({ title: 1 })
    .lean();

  const currentIndex = novels.findIndex(
    (item) => item.novel_slug === currentNovelSlug
  );

  if (currentIndex === -1 || currentIndex >= novels.length - 1) {
    return null;
  }

  const nextNovel = novels[currentIndex + 1];
  return {
    _id: nextNovel._id.toString(),
    title: nextNovel.title,
    novel_slug: nextNovel.novel_slug,
  };
}

export async function createNovel(data) {
  await dbConnect();

  const created = await Novel.create({
    ...data,
    last_updated: new Date(),
  });

  return serializeNovel(created.toObject());
}

export async function updateNovel(id, data) {
  await dbConnect();

  const updated = await Novel.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  }).lean();

  return serializeNovel(updated);
}

export async function deleteNovel(id) {
  await dbConnect();

  const deleted = await Novel.findByIdAndDelete(id).lean();
  if (!deleted) return null;

  await Chapter.deleteMany({ novel: id });
  return serializeNovel(deleted);
}

export async function incrementNovelViews(novelSlug) {
  if (!novelSlug) return null;

  await dbConnect();
  const updated = await Novel.findOneAndUpdate(
    { novel_slug: novelSlug },
    { $inc: { views: 1 } },
    { new: true }
  )
    .select('_id views')
    .lean();

  if (!updated) return null;
  return {
    _id: updated._id.toString(),
    views: updated.views,
  };
}
