import { NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import { pingIndexNow } from '@/lib/indexnow';
import {
  createChapter,
  getChapters,
  getChaptersPaginated,
} from '@/services/chapterService';

export const dynamic = 'force-dynamic';

export async function POST(request) {
  try {
    const body = await request.json();

    if (!body?.novel || !body?.title || !body?.content) {
      return NextResponse.json(
        {
          success: false,
          error: 'Data tidak lengkap (Novel, Judul, dan Konten wajib diisi).',
        },
        { status: 400 }
      );
    }

    const { chapter: newChapter, parentNovel } = await createChapter(body);

    revalidateTag('novels', { expire: 0 });
    revalidatePath('/');
    if (parentNovel?.novel_slug) {
      revalidatePath(`/${parentNovel.novel_slug}`);
      if (newChapter.chapter_slug) {
        revalidatePath(`/${parentNovel.novel_slug}/${newChapter.chapter_slug}`);
      }
    }
    revalidatePath('/[novelSlug]/[chapterSlug]', 'page');
    revalidatePath('/sitemap.xml');

    if (parentNovel?.novel_slug && newChapter.chapter_slug) {
      await pingIndexNow(
        `/${parentNovel.novel_slug}/${newChapter.chapter_slug}`
      );
    }

    return NextResponse.json(
      { success: true, data: newChapter },
      { status: 201 }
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

    console.error('Error creating chapter:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Gagal membuat chapter.' },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const novelId = searchParams.get('novel') || undefined;
    const search =
      searchParams.get('search') || searchParams.get('q') || undefined;
    const pageParam = searchParams.get('page');
    const limitParam = searchParams.get('limit');
    const sortBy = searchParams.get('sortBy') || 'chapter_number';
    const sortDir = searchParams.get('sortDir') || 'asc';

    if (pageParam || limitParam) {
      const result = await getChaptersPaginated({
        novelId,
        search,
        page: pageParam || 1,
        limit: limitParam || 20,
        sortBy,
        sortDir,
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

    const chapters = await getChapters({
      novelId,
      search,
      includeContent: false,
    });

    return NextResponse.json(
      {
        success: true,
        data: chapters,
        meta: { total: chapters.length },
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || 'Gagal mengambil data chapter.' },
      { status: 500 }
    );
  }
}
