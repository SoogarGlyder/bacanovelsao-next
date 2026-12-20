import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import dbConnect from '@/lib/dbConnect';
import Article from '@/models/Article';

function serializeDate(value) {
  if (!value) return undefined;
  return value instanceof Date ? value.toISOString() : value;
}

export function serializeArticle(doc) {
  if (!doc) return null;

  return {
    ...doc,
    _id: doc._id.toString(),
    createdAt: serializeDate(doc.createdAt),
    updatedAt: serializeDate(doc.updatedAt),
  };
}

export async function getArticles({ includeContent = false, limit } = {}) {
  await dbConnect();

  let query = Article.find({}).sort({ createdAt: -1 });

  if (!includeContent) {
    query = query.select(
      'title subtitle slug author date image tags excerpt views createdAt updatedAt'
    );
  }

  if (typeof limit === 'number' && limit > 0) {
    query = query.limit(limit);
  }

  const articles = await query.lean();
  return articles.map(serializeArticle);
}

const getCachedPublicArticles = unstable_cache(
  async () => getArticles({ includeContent: false }),
  ['public-articles-list'],
  { revalidate: 3600, tags: ['articles'] }
);

export async function getPublicArticles() {
  return getCachedPublicArticles();
}

export const getArticleBySlug = cache(async (slug) => {
  if (!slug) return null;

  await dbConnect();
  const article = await Article.findOne({ slug }).lean();
  return serializeArticle(article);
});

const getCachedRelatedArticles = unstable_cache(
  async (excludeSlug, limit) => {
    await dbConnect();

    const filter = excludeSlug ? { slug: { $ne: excludeSlug } } : {};
    const articles = await Article.find(filter)
      .select('title slug date image tags excerpt createdAt')
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();

    return articles.map(serializeArticle);
  },
  ['related-articles'],
  { revalidate: 3600, tags: ['articles'] }
);

export async function getRelatedArticles(excludeSlug, limit = 3) {
  return getCachedRelatedArticles(excludeSlug || '', limit);
}

export async function getArticleById(id) {
  if (!id) return null;

  await dbConnect();
  const article = await Article.findById(id).lean();
  return serializeArticle(article);
}

export async function createArticle(data) {
  await dbConnect();

  const created = await Article.create(data);
  return serializeArticle(created.toObject());
}

export async function updateArticle(id, data) {
  await dbConnect();

  const updated = await Article.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  }).lean();

  return serializeArticle(updated);
}

export async function deleteArticle(id) {
  await dbConnect();

  const deleted = await Article.findByIdAndDelete(id).lean();
  return serializeArticle(deleted);
}

export async function incrementArticleViews(slug) {
  if (!slug) return null;

  await dbConnect();
  const updated = await Article.findOneAndUpdate(
    { slug },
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
