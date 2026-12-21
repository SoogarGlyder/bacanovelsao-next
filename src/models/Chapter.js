import mongoose from 'mongoose';
import { slugify } from '../utils/slugify.js';

const ChapterSchema = new mongoose.Schema({
  novel: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Novel',
    required: true,
    index: true,
  },
  title: {
    type: String,
    required: true,
  },
  chapter_number: {
    type: Number,
    required: true,
  },
  chapter_slug: {
    type: String,
    required: true,
    trim: true,
  },
  content: {
    type: String,
    required: true,
  },
  views: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

ChapterSchema.index({ novel: 1, chapter_slug: 1 }, { unique: true });

ChapterSchema.pre('validate', async function () {
  const rawSlug =
    typeof this.chapter_slug === 'string' ? this.chapter_slug.trim() : '';

  if (!rawSlug) {
    if (this.title) {
      this.chapter_slug = slugify(this.title);
    }
  } else {
    this.chapter_slug = slugify(rawSlug);
  }
});

const Chapter =
  mongoose.models.Chapter || mongoose.model('Chapter', ChapterSchema);

export default Chapter;
