import { NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import dbConnect from '@/lib/dbConnect';
import Article from '@/models/Article';
import { pingIndexNow } from '@/lib/indexnow'; // 🔥 Import fungsi IndexNow
import { getArticles, getArticlesPaginated } from '@/services/articleService';

export const dynamic = 'force-dynamic';

export async function POST(request) {
  try {
    await dbConnect();
    const body = await request.json();

    if (!body.title || !body.slug || !body.content) {
      return NextResponse.json({ error: 'Judul, Slug, dan Konten wajib diisi' }, { status: 400 });
    }

    const newArticle = await Article.create(body);

    revalidateTag('articles', { expire: 0 });
    revalidatePath('/blog');
    if (newArticle.slug) {
      revalidatePath(`/blog/${newArticle.slug}`);
    }
    revalidatePath('/blog/[slug]', 'page');
    revalidatePath('/sitemap.xml');

    // 🚀 PING INDEXNOW: Memberitahu Bing bahwa ada Artikel Blog baru
    if (newArticle.slug) {
      await pingIndexNow(`/blog/${newArticle.slug}`);
    }

    return NextResponse.json({ success: true, article: newArticle }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || searchParams.get('q') || undefined;
    const pageParam = searchParams.get('page');
    const limitParam = searchParams.get('limit');

    if (pageParam || limitParam) {
      const result = await getArticlesPaginated({
        search,
        page: pageParam || 1,
        limit: limitParam || 15,
        includeContent: false,
      });

      return NextResponse.json(
        {
          success: true,
          data: result.items,
          meta: {
            total: result.total,
            page: result.page,
            limit: result.limit,
            totalPages: result.totalPages,
          },
        },
        { status: 200 }
      );
    }

    const articles = await getArticles({ search, includeContent: false });
    return NextResponse.json(articles, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}