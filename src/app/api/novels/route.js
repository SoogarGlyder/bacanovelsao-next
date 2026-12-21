import { NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import { pingIndexNow } from '@/lib/indexnow';
import {
  createNovel,
  getNovelBySlug,
  getNovels,
} from '@/services/novelService';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const serie = searchParams.get('serie') || undefined;
    const slug = searchParams.get('slug') || undefined;

    if (slug) {
      const novel = await getNovelBySlug(slug);
      if (!novel) {
        return NextResponse.json(
          { success: false, error: 'Novel tidak ditemukan.' },
          { status: 404 }
        );
      }
      return NextResponse.json({ success: true, data: novel }, { status: 200 });
    }

    const novels = await getNovels({ serie });

    return NextResponse.json(
      {
        success: true,
        data: novels,
        meta: { total: novels.length },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error fetching novels:', error);
    return NextResponse.json(
      { success: false, error: 'Gagal mengambil data novel.' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { title, serie } = body || {};

    if (!title || !serie) {
      return NextResponse.json(
        { success: false, error: 'Judul dan Seri novel wajib diisi.' },
        { status: 400 }
      );
    }

    const newNovel = await createNovel(body);
    const createdSlug = newNovel.novel_slug;

    revalidateTag('novels', { expire: 0 });
    revalidatePath('/');
    if (createdSlug) {
      revalidatePath(`/${createdSlug}`);
    }
    revalidatePath('/[novelSlug]/[chapterSlug]', 'page');
    revalidatePath('/sitemap.xml');

    if (createdSlug) {
      await pingIndexNow(`/${createdSlug}`);
    }

    return NextResponse.json(
      { success: true, data: newNovel },
      { status: 201 }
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

    console.error('Error creating novel:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Gagal membuat novel.' },
      { status: 500 }
    );
  }
}
