import { NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import dbConnect from '@/lib/dbConnect';
import Chapter from '@/models/Chapter';
import Novel from '@/models/Novel';
import { pingIndexNow } from '@/lib/indexnow'; // 🔥 Import fungsi IndexNow
import { getChapters, getChaptersPaginated } from '@/services/chapterService';

export const dynamic = 'force-dynamic';

export async function POST(request) {
  try {
    await dbConnect();
    const body = await request.json();

    if (!body.novel || !body.title || !body.content) {
      return NextResponse.json(
        { success: false, error: 'Data tidak lengkap (Novel, Judul, Konten wajib)' },
        { status: 400 }
      );
    }

    // 1. Simpan chapter baru
    const newChapter = await Chapter.create(body);

    // 2. Update waktu novel, sekaligus ambil datanya untuk mendapatkan novel_slug
    const parentNovel = await Novel.findByIdAndUpdate(
      body.novel, 
      { last_updated: new Date() },
      { new: true }
    );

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

    // 3. 🚀 PING INDEXNOW: Mengirim URL chapter yang baru rilis ke Bing
    if (parentNovel && newChapter.chapter_slug) {
      await pingIndexNow(`/${parentNovel.novel_slug}/${newChapter.chapter_slug}`);
    }

    return NextResponse.json({ success: true, data: newChapter }, { status: 201 });

  } catch (error) {
    if (error.code === 11000) {
      return NextResponse.json(
        { success: false, error: 'Slug URL sudah digunakan, mohon ganti.' },
        { status: 400 }
      );
    }
    
    console.error("API Error:", error);
    return NextResponse.json(
      { success: false, error: error.message }, 
      { status: 500 }
    );
  }
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const novelId = searchParams.get('novel') || undefined;
    const search = searchParams.get('search') || searchParams.get('q') || undefined;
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

    return NextResponse.json(chapters, { status: 200 });

  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}