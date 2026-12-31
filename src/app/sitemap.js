import dbConnect from '@/lib/dbConnect';
import Novel from '@/models/Novel';
import Chapter from '@/models/Chapter';
import Article from '@/models/Article';
import { WIKI_DATA } from '@/data/wikiData';

// ⚠️ UBAH INI: Tambahkan www
const BASE_URL = 'https://www.linkstart.id';

export const revalidate = 3600;

export default async function sitemap() {
  await dbConnect();

  const [novels, chapters, articles] = await Promise.all([
    Novel.find({})
      .select('novel_slug updatedAt last_updated')
      .lean(),
      
    Chapter.find({})
      .select('chapter_slug updatedAt novel')
      .populate({
        path: 'novel',
        select: 'novel_slug',
      })
      .sort({ updatedAt: -1 })
      .limit(5000)
      .lean(),

    Article.find({ isPublished: { $ne: false } })
      .select('slug updatedAt createdAt')
      .sort({ createdAt: -1 })
      .lean()
  ]);

  const routes = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/timeline`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/wiki`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/disclaimer`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.5,
    },
  ];

  const novelRoutes = novels.map((novel) => ({
    url: `${BASE_URL}/${novel.novel_slug}`,
    lastModified: novel.last_updated || novel.updatedAt || new Date(),
    changeFrequency: 'daily', 
    priority: 0.8,
  }));

  const chapterRoutes = chapters.map((chapter) => {
    const novelSlug = chapter.novel?.novel_slug; 
    
    if (!novelSlug) return null;

    return {
      url: `${BASE_URL}/${novelSlug}/${chapter.chapter_slug}`,
      lastModified: chapter.updatedAt || new Date(),
      changeFrequency: 'monthly', 
      priority: 0.6,
    };
  }).filter(Boolean);

  const articleRoutes = articles.map((article) => ({
    url: `${BASE_URL}/blog/${article.slug}`,
    lastModified: article.updatedAt || article.createdAt || new Date(),
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  const wikiRoutes = Object.entries(WIKI_DATA).map(([slug, entry]) => ({
    url: `${BASE_URL}/wiki/${slug}`,
    lastModified: entry?.updatedAt ? new Date(entry.updatedAt) : new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...routes, ...wikiRoutes, ...novelRoutes, ...chapterRoutes, ...articleRoutes];
}