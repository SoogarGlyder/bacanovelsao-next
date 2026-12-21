import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { pingIndexNow } from '@/lib/indexnow';
import {
  deleteChapter,
  getChapterById,
  updateChapter,
} from '@/services/chapterService';

export const dynamic = 'force-dynamic';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const chapter = await getChapterById(id);

    if (!chapter) {
      return NextResponse.json(
        { success: false, error: 'Chapter tidak ditemukan.' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: chapter }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || 'Gagal mengambil data chapter.' },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();

    const result = await updateChapter(id, body);

    if (!result) {
      return NextResponse.json(
        { success: false, error: 'Chapter tidak ditemukan.' },
        { status: 404 }
      );
    }

    const {
      chapter: updatedChapter,
      parentNovel,
      previousParentNovel,
      previousSlug,
    } = result;

    if (
      previousParentNovel?.novel_slug &&
      previousParentNovel.novel_slug !== parentNovel?.novel_slug
    ) {
      revalidatePath(`/${previousParentNovel.novel_slug}`);
      if (previousSlug) {
        revalidatePath(`/${previousParentNovel.novel_slug}/${previousSlug}`);
      }
    }

    if (parentNovel?.novel_slug) {
      revalidatePath(`/${parentNovel.novel_slug}`);
      if (previousSlug) {
        revalidatePath(`/${parentNovel.novel_slug}/${previousSlug}`);
      }
      if (
        updatedChapter.chapter_slug &&
        updatedChapter.chapter_slug !== previousSlug
      ) {
        revalidatePath(
          `/${parentNovel.novel_slug}/${updatedChapter.chapter_slug}`
        );
      }
    }
    revalidatePath('/[novelSlug]/[chapterSlug]', 'page');
    revalidatePath('/sitemap.xml');

    if (parentNovel?.novel_slug && updatedChapter.chapter_slug) {
      await pingIndexNow(
        `/${parentNovel.novel_slug}/${updatedChapter.chapter_slug}`
      );
    }

    return NextResponse.json(
      { success: true, data: updatedChapter },
      { status: 200 }
    );
  } catch (error) {
    if (error?.code === 11000) {
      return NextResponse.json(
        {
          success: false,
          error:
            'Slug URL chapter ini sudah digunakan pada novel yang sama. Mohon ganti.',
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, error: error.message || 'Gagal memperbarui chapter.' },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    const result = await deleteChapter(id);

    if (!result) {
      return NextResponse.json(
        { success: false, error: 'Chapter tidak ditemukan.' },
        { status: 404 }
      );
    }

    const { chapter: deletedChapter, parentNovel } = result;

    if (parentNovel?.novel_slug) {
      revalidatePath(`/${parentNovel.novel_slug}`);
      if (deletedChapter.chapter_slug) {
        revalidatePath(
          `/${parentNovel.novel_slug}/${deletedChapter.chapter_slug}`
        );
      }
    }
    revalidatePath('/[novelSlug]/[chapterSlug]', 'page');
    revalidatePath('/sitemap.xml');

    if (parentNovel?.novel_slug && deletedChapter.chapter_slug) {
      await pingIndexNow(
        `/${parentNovel.novel_slug}/${deletedChapter.chapter_slug}`
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: {
          deletedId: deletedChapter._id,
          chapter_slug: deletedChapter.chapter_slug,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || 'Gagal menghapus chapter.' },
      { status: 500 }
    );
  }
}
