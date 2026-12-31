import { NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import { pingIndexNow } from '@/lib/indexnow';
import {
  createArticle,
  getArticles,
  getArticlesPaginated,
} from '@/services/articleService';

export const dynamic = 'force-dynamic';

function isLocalAdminAllowed() {
  return process.env.ADMIN_ENABLED === 'true' && !process.env.VERCEL;
}

function normalizeStatusParam(rawStatus) {
  if (rawStatus === 'published' || rawStatus === 'draft' || rawStatus === 'all') {
    return rawStatus;
  }
  return 'all';
}

function revalidateArticleCaches(...slugs) {
  revalidateTag('articles', { expire: 0 });
  revalidatePath('/');
  revalidatePath('/blog');

  const uniqueSlugs = new Set(slugs.filter(Boolean));
  for (const slug of uniqueSlugs) {
    revalidatePath(`/blog/${slug}`);
  }

  revalidatePath('/blog/[slug]', 'page');
  revalidatePath('/sitemap.xml');
}

export async function POST(request) {
  try {
    const body = await request.json();

    if (!body?.title || !body?.content) {
      return NextResponse.json(
        { success: false, error: 'Judul dan Konten artikel wajib diisi.' },
        { status: 400 }
      );
    }

    const newArticle = await createArticle(body);

    revalidateArticleCaches(newArticle.slug);

    if (newArticle.slug && newArticle.isPublished !== false) {
      await pingIndexNow(`/blog/${newArticle.slug}`);
    }

    return NextResponse.json(
      { success: true, data: newArticle },
      { status: 201 }
    );
  } catch (error) {
    if (error?.code === 11000) {
      return NextResponse.json(
        {
          success: false,
          error: 'Slug artikel ini sudah digunakan. Mohon ganti.',
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, error: error.message || 'Gagal membuat artikel.' },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const isAdminScope = searchParams.get('scope') === 'admin';

    if (isAdminScope && !isLocalAdminAllowed()) {
      return NextResponse.json(
        {
          success: false,
          error: 'Admin access is disabled outside local environment',
        },
        { status: 403 }
      );
    }

    const search =
      searchParams.get('search') || searchParams.get('q') || undefined;
    const pageParam = searchParams.get('page');
    const limitParam = searchParams.get('limit');
    const publishedOnly = !isAdminScope;
    const status = isAdminScope
      ? normalizeStatusParam(searchParams.get('status'))
      : undefined;

    if (pageParam || limitParam) {
      const result = await getArticlesPaginated({
        search,
        page: pageParam || 1,
        limit: limitParam || 15,
        includeContent: false,
        publishedOnly,
        status,
        includeStatusCounts: isAdminScope,
      });

      const meta = {
        total: result.total,
        page: result.page,
        limit: result.limit,
        totalPages: result.totalPages,
      };

      if (result.counts) {
        meta.counts = result.counts;
      }

      return NextResponse.json(
        {
          success: true,
          data: result.items,
          meta,
        },
        { status: 200 }
      );
    }

    const articles = await getArticles({
      search,
      includeContent: false,
      publishedOnly,
      status,
    });

    return NextResponse.json(
      {
        success: true,
        data: articles,
        meta: { total: articles.length },
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || 'Gagal mengambil artikel.' },
      { status: 500 }
    );
  }
}
