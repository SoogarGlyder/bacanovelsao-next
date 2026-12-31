import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import mongoose from 'mongoose';
import dbConnect from '@/lib/dbConnect';
import Article from '@/models/Article';
import Comment from '@/models/Comment';
import { slugify } from '@/utils/slugify';

export const PUBLIC_ARTICLE_FILTER = { isPublished: { $ne: false } };

function serializeDate(value) {
  if (!value) return undefined;
  return value instanceof Date ? value.toISOString() : value;
}

export function normalizeIsPublished(value, defaultValue = true) {
  if (typeof value === 'boolean') return value;
  if (value === 'true') return true;
  if (value === 'false') return false;
  return defaultValue;
}

export function serializeArticle(doc) {
  if (!doc) return null;

  return {
    ...doc,
    _id: doc._id.toString(),
    isPublished: doc.isPublished !== false,
    createdAt: serializeDate(doc.createdAt),
    updatedAt: serializeDate(doc.updatedAt),
  };
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildArticleFilter({ search, publishedOnly = true, status } = {}) {
  const filter = {};
  const trimmedSearch = typeof search === 'string' ? search.trim() : '';

  if (publishedOnly) {
    filter.isPublished = { $ne: false };
  } else if (status === 'published') {
    filter.isPublished = { $ne: false };
  } else if (status === 'draft') {
    filter.isPublished = false;
  }

  if (trimmedSearch) {
    const regex = new RegExp(escapeRegex(trimmedSearch), 'i');
    filter.$or = [
      { title: regex },
      { slug: regex },
      { subtitle: regex },
      { tags: regex },
    ];
  }

  return filter;
}

export async function getArticles({
  includeContent = false,
  limit,
  search,
  publishedOnly = true,
  status,
} = {}) {
  await dbConnect();

  const filter = buildArticleFilter({ search, publishedOnly, status });
  let query = Article.find(filter).sort({ createdAt: -1 });

  if (!includeContent) {
    query = query.select('-content');
  }

  if (typeof limit === 'number' && limit > 0) {
    query = query.limit(limit);
  }

  const articles = await query.lean();
  return articles.map(serializeArticle);
}

export async function getArticlesPaginated({
  search,
  page = 1,
  limit = 15,
  includeContent = false,
  publishedOnly = true,
  status,
  includeStatusCounts = false,
} = {}) {
  await dbConnect();

  const safePage = Math.max(1, Number.parseInt(page, 10) || 1);
  const safeLimit = Math.min(100, Math.max(1, Number.parseInt(limit, 10) || 15));
  const skip = (safePage - 1) * safeLimit;

  const filter = buildArticleFilter({ search, publishedOnly, status });

  let listQuery = Article.find(filter)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(safeLimit);

  if (!includeContent) {
    listQuery = listQuery.select('-content');
  }

  const queries = [listQuery.lean(), Article.countDocuments(filter)];

  if (includeStatusCounts && !publishedOnly) {
    queries.push(
      Article.countDocuments(
        buildArticleFilter({ search, publishedOnly: false, status: 'all' })
      ),
      Article.countDocuments(
        buildArticleFilter({
          search,
          publishedOnly: false,
          status: 'published',
        })
      ),
      Article.countDocuments(
        buildArticleFilter({ search, publishedOnly: false, status: 'draft' })
      )
    );
  }

  const [articles, total, allCount, publishedCount, draftCount] =
    await Promise.all(queries);

  const totalPages = Math.max(1, Math.ceil(total / safeLimit));

  const result = {
    items: articles.map(serializeArticle),
    total,
    page: Math.min(safePage, totalPages),
    limit: safeLimit,
    totalPages,
  };

  if (includeStatusCounts && !publishedOnly) {
    result.counts = {
      all: allCount,
      published: publishedCount,
      draft: draftCount,
    };
  }

  return result;
}

const getCachedPublicArticles = unstable_cache(
  async () => getArticles({ includeContent: false, publishedOnly: true }),
  ['public-articles-list'],
  { revalidate: 3600, tags: ['articles'] }
);

export async function getPublicArticles() {
  return getCachedPublicArticles();
}

export const getArticleBySlug = cache(async (slug) => {
  if (!slug) return null;

  await dbConnect();
  const article = await Article.findOne({
    slug,
    ...PUBLIC_ARTICLE_FILTER,
  }).lean();
  return serializeArticle(article);
});

const getCachedRelatedArticles = unstable_cache(
  async (excludeSlug, limit) => {
    await dbConnect();

    const filter = {
      ...PUBLIC_ARTICLE_FILTER,
      ...(excludeSlug ? { slug: { $ne: excludeSlug } } : {}),
    };
    const articles = await Article.find(filter)
      .select('title slug date image tags excerpt isPublished createdAt')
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
  if (!id || !mongoose.Types.ObjectId.isValid(id)) return null;

  await dbConnect();
  const article = await Article.findById(id).lean();
  return serializeArticle(article);
}

export async function createArticle(data) {
  await dbConnect();

  const { _id: _ignoredId, ...payload } = data || {};
  void _ignoredId;

  const rawSlug =
    typeof payload.slug === 'string' ? payload.slug.trim() : '';
  const normalizedSlug = rawSlug
    ? slugify(rawSlug)
    : payload.title
      ? slugify(payload.title)
      : '';

  const created = await Article.create({
    ...payload,
    slug: normalizedSlug,
    isPublished: normalizeIsPublished(payload.isPublished, true),
  });
  return serializeArticle(created.toObject());
}

export async function updateArticle(id, data) {
  if (!id || !mongoose.Types.ObjectId.isValid(id)) return null;

  await dbConnect();

  const existing = await Article.findById(id).lean();
  if (!existing) return null;

  const { _id: _ignoredId, ...updatePayload } = data || {};
  void _ignoredId;

  if (Object.prototype.hasOwnProperty.call(updatePayload, 'slug')) {
    const rawSlug =
      typeof updatePayload.slug === 'string' ? updatePayload.slug.trim() : '';
    if (rawSlug) {
      updatePayload.slug = slugify(rawSlug);
    } else {
      updatePayload.slug = slugify(updatePayload.title || existing.title);
    }
  }

  if (Object.prototype.hasOwnProperty.call(updatePayload, 'isPublished')) {
    updatePayload.isPublished = normalizeIsPublished(
      updatePayload.isPublished,
      existing.isPublished !== false
    );
  }

  const updated = await Article.findByIdAndUpdate(
    id,
    { $set: updatePayload },
    {
      new: true,
      runValidators: true,
    }
  ).lean();

  if (!updated) return null;

  if (existing.slug && updated.slug && existing.slug !== updated.slug) {
    await Comment.updateMany(
      {
        chapterSlug: existing.slug,
        $or: [{ novelSlug: 'blog' }, { novelSlug: { $exists: false } }],
      },
      { $set: { novelSlug: 'blog', chapterSlug: updated.slug } }
    );
  }

  return {
    article: serializeArticle(updated),
    previousSlug: existing.slug || null,
    previousIsPublished: existing.isPublished !== false,
  };
}

export async function setArticlePublishedStatus(id, isPublished) {
  if (!id || !mongoose.Types.ObjectId.isValid(id)) return null;

  await dbConnect();

  const existing = await Article.findById(id)
    .select('_id slug isPublished')
    .lean();
  if (!existing) return null;

  const nextPublished = Boolean(isPublished);

  const updated = await Article.findByIdAndUpdate(
    id,
    { $set: { isPublished: nextPublished } },
    { new: true, runValidators: true }
  )
    .select('-content')
    .lean();

  if (!updated) return null;

  return {
    article: serializeArticle(updated),
    previousSlug: existing.slug || null,
    previousIsPublished: existing.isPublished !== false,
  };
}

export async function deleteArticle(id) {
  if (!id || !mongoose.Types.ObjectId.isValid(id)) return null;

  await dbConnect();

  const deleted = await Article.findByIdAndDelete(id).lean();
  if (!deleted) return null;

  if (deleted.slug) {
    await Comment.deleteMany({
      novelSlug: 'blog',
      chapterSlug: deleted.slug,
    });
  }

  return serializeArticle(deleted);
}

export async function incrementArticleViews(slug) {
  if (!slug) return null;

  await dbConnect();
  const updated = await Article.findOneAndUpdate(
    { slug, ...PUBLIC_ARTICLE_FILTER },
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
