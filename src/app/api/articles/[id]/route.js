import { NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import { pingIndexNow } from '@/lib/indexnow';
import {
  deleteArticle,
  getArticleById,
  setArticlePublishedStatus,
  updateArticle,
} from '@/services/articleService';

export const dynamic = 'force-dynamic';

function isLocalAdminAllowed() {
  return process.env.ADMIN_ENABLED === 'true' && !process.env.VERCEL;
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

export async function GET(request, { params }) {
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

    const { id } = await params;
    const article = await getArticleById(id);

    if (!article || (!isAdminScope && article.isPublished === false)) {
      return NextResponse.json(
        { success: false, error: 'Artikel tidak ditemukan.' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: article }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || 'Gagal mengambil artikel.' },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();

    const result = await updateArticle(id, body);

    if (!result) {
      return NextResponse.json(
        { success: false, error: 'Artikel tidak ditemukan.' },
        { status: 404 }
      );
    }

    const {
      article: updatedArticle,
      previousSlug,
      previousIsPublished,
    } = result;

    revalidateArticleCaches(previousSlug, updatedArticle.slug);

    const shouldPingIndexNow =
      updatedArticle.isPublished !== false || previousIsPublished !== false;

    if (shouldPingIndexNow) {
      const urlsToPing = new Set();
      if (previousSlug && previousIsPublished !== false) {
        urlsToPing.add(`/blog/${previousSlug}`);
      }
      if (updatedArticle.slug && updatedArticle.isPublished !== false) {
        urlsToPing.add(`/blog/${updatedArticle.slug}`);
      }
      if (urlsToPing.size > 0) {
        await pingIndexNow([...urlsToPing]);
      }
    }

    return NextResponse.json(
      { success: true, data: updatedArticle },
      { status: 200 }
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
      { success: false, error: error.message || 'Gagal memperbarui artikel.' },
      { status: 500 }
    );
  }
}

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json().catch(() => null);

    if (!body || typeof body.isPublished !== 'boolean') {
      return NextResponse.json(
        {
          success: false,
          error: 'Payload isPublished wajib berupa boolean (true atau false).',
        },
        { status: 400 }
      );
    }

    const result = await setArticlePublishedStatus(id, body.isPublished);

    if (!result) {
      return NextResponse.json(
        { success: false, error: 'Artikel tidak ditemukan.' },
        { status: 404 }
      );
    }

    const {
      article: updatedArticle,
      previousSlug,
      previousIsPublished,
    } = result;

    revalidateArticleCaches(previousSlug, updatedArticle.slug);

    const shouldPingIndexNow =
      updatedArticle.slug &&
      (updatedArticle.isPublished !== false || previousIsPublished !== false);

    if (shouldPingIndexNow) {
      await pingIndexNow(`/blog/${updatedArticle.slug}`);
    }

    return NextResponse.json(
      { success: true, data: updatedArticle },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Gagal mengubah status tayang artikel.',
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    const deletedArticle = await deleteArticle(id);

    if (!deletedArticle) {
      return NextResponse.json(
        { success: false, error: 'Artikel tidak ditemukan.' },
        { status: 404 }
      );
    }

    revalidateArticleCaches(deletedArticle.slug);

    if (deletedArticle.slug && deletedArticle.isPublished !== false) {
      await pingIndexNow(`/blog/${deletedArticle.slug}`);
    }

    return NextResponse.json(
      {
        success: true,
        data: {
          deletedId: deletedArticle._id,
          slug: deletedArticle.slug,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || 'Gagal menghapus artikel.' },
      { status: 500 }
    );
  }
}
