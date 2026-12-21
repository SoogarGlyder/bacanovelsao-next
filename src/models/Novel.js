import mongoose from 'mongoose';
import { slugify } from '../utils/slugify.js';

const novelSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    serie: {
      type: String,
      required: true,
    },
    novel_slug: {
      type: String,
      unique: true,
      required: true,
      trim: true,
    },
    synopsis: {
      type: String,
      required: false,
    },
    cover_image: {
      type: String,
      required: false,
    },
    views: {
      type: Number,
      default: 0,
    },
    last_updated: {
      type: Date,
      default: Date.now,
    },
    affiliate_title: {
      type: String,
      default: '',
    },
    affiliate_link: {
      type: String,
      default: '',
    },
    affiliate_image: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

novelSchema.pre('validate', async function () {
  const rawSlug =
    typeof this.novel_slug === 'string' ? this.novel_slug.trim() : '';

  if (!rawSlug) {
    if (this.title) {
      this.novel_slug = slugify(this.title);
    }
  } else {
    this.novel_slug = slugify(rawSlug);
  }
});

const Novel = mongoose.models.Novel || mongoose.model('Novel', novelSchema);

export default Novel;
