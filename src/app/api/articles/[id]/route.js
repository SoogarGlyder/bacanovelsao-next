import { NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import { pingIndexNow } from '@/lib/indexnow';
import {
  deleteArticle,
  getArticleById,
  updateArticle,
} from '@/services/articleService';

export const dynamic = 'force-dynamic';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const article = await getArticleById(id);

    if (!article) {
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

    const { article: updatedArticle, previousSlug } = result;

    revalidateTag('articles', { expire: 0 });
    revalidatePath('/blog');
    if (previousSlug) {
      revalidatePath(`/blog/${previousSlug}`);
    }
    if (updatedArticle.slug && updatedArticle.slug !== previousSlug) {
      revalidatePath(`/blog/${updatedArticle.slug}`);
    }
    revalidatePath('/blog/[slug]', 'page');
    revalidatePath('/sitemap.xml');

    if (updatedArticle.slug) {
      await pingIndexNow(`/blog/${updatedArticle.slug}`);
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

    revalidateTag('articles', { expire: 0 });
    revalidatePath('/blog');
    if (deletedArticle.slug) {
      revalidatePath(`/blog/${deletedArticle.slug}`);
    }
    revalidatePath('/blog/[slug]', 'page');
    revalidatePath('/sitemap.xml');

    if (deletedArticle.slug) {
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
