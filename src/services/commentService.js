import mongoose from 'mongoose';
import dbConnect from '@/lib/dbConnect';
import Comment from '@/models/Comment';

function serializeDate(value) {
  if (!value) return undefined;
  return value instanceof Date ? value.toISOString() : value;
}

export function serializeComment(doc) {
  if (!doc) return null;

  return {
    ...doc,
    _id: doc._id.toString(),
    createdAt: serializeDate(doc.createdAt),
  };
}

/**
 * Fetches comments for a chapter or article while preserving backward compatibility
 * with legacy comment documents and preventing cross-novel leakage when novelSlug is supplied.
 */
export async function getCommentsByTarget(
  novelSlug,
  chapterSlug,
  { limit = 50 } = {}
) {
  const cleanChapterSlug =
    typeof chapterSlug === 'string' ? chapterSlug.trim() : '';
  const cleanNovelSlug = typeof novelSlug === 'string' ? novelSlug.trim() : '';

  if (!cleanChapterSlug) return [];

  await dbConnect();

  const query = cleanNovelSlug
    ? {
        chapterSlug: cleanChapterSlug,
        $or: [
          { novelSlug: cleanNovelSlug },
          { novelSlug: { $exists: false } },
        ],
      }
    : { chapterSlug: cleanChapterSlug };

  const comments = await Comment.find(query)
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean();

  return comments.map(serializeComment);
}

export async function getAllComments({ limit = 100 } = {}) {
  await dbConnect();

  const comments = await Comment.find({})
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean();

  return comments.map(serializeComment);
}

export async function createComment({ novelSlug, chapterSlug, name, content }) {
  await dbConnect();

  const created = await Comment.create({
    novelSlug: novelSlug.trim(),
    chapterSlug: chapterSlug.trim(),
    name: name.trim(),
    content: content.trim(),
  });

  return serializeComment(created.toObject());
}

export async function deleteComment(id) {
  if (!id || !mongoose.Types.ObjectId.isValid(id)) return null;

  await dbConnect();
  const deleted = await Comment.findByIdAndDelete(id).lean();
  return serializeComment(deleted);
}
