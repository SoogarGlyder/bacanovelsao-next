import { NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import { pingIndexNow } from '@/lib/indexnow';
import {
  deleteNovel,
  getNovelById,
  updateNovel,
} from '@/services/novelService';

export const dynamic = 'force-dynamic';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const novel = await getNovelById(id);

    if (!novel) {
      return NextResponse.json(
        { success: false, error: 'Novel tidak ditemukan.' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: novel }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || 'Gagal mengambil data novel.' },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();

    const result = await updateNovel(id, body);

    if (!result) {
      return NextResponse.json(
        { success: false, error: 'Novel tidak ditemukan.' },
        { status: 404 }
      );
    }

    const { novel: updatedNovel, previousSlug } = result;

    revalidateTag('novels', { expire: 0 });
    revalidatePath('/');
    if (previousSlug) {
      revalidatePath(`/${previousSlug}`);
    }
    if (updatedNovel.novel_slug && updatedNovel.novel_slug !== previousSlug) {
      revalidatePath(`/${updatedNovel.novel_slug}`);
    }
    revalidatePath('/[novelSlug]/[chapterSlug]', 'page');
    revalidatePath('/sitemap.xml');

    if (updatedNovel.novel_slug) {
      await pingIndexNow(`/${updatedNovel.novel_slug}`);
    }

    return NextResponse.json(
      { success: true, data: updatedNovel },
      { status: 200 }
    );
  } catch (error) {
    if (error?.code === 11000) {
      return NextResponse.json(
        {
          success: false,
          error: 'Slug URL ini sudah dipakai novel lain. Mohon ganti.',
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, error: error.message || 'Gagal memperbarui novel.' },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    const result = await deleteNovel(id);

    if (!result) {
      return NextResponse.json(
        { success: false, error: 'Novel tidak ditemukan.' },
        { status: 404 }
      );
    }

    const { novel: deletedNovel, deletedChapterSlugs } = result;

    revalidateTag('novels', { expire: 0 });
    revalidatePath('/');
    if (deletedNovel.novel_slug) {
      revalidatePath(`/${deletedNovel.novel_slug}`);
      for (const chapterSlug of deletedChapterSlugs) {
        revalidatePath(`/${deletedNovel.novel_slug}/${chapterSlug}`);
      }
    }
    revalidatePath('/[novelSlug]/[chapterSlug]', 'page');
    revalidatePath('/sitemap.xml');

    if (deletedNovel.novel_slug) {
      await pingIndexNow(`/${deletedNovel.novel_slug}`);
    }

    return NextResponse.json(
      {
        success: true,
        data: {
          deletedId: deletedNovel._id,
          novel_slug: deletedNovel.novel_slug,
          deletedChaptersCount: deletedChapterSlugs.length,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || 'Gagal menghapus novel.' },
      { status: 500 }
    );
  }
}
