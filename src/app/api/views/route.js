import { NextResponse } from 'next/server';
import { incrementNovelViews } from '@/services/novelService';
import { incrementChapterViews } from '@/services/chapterService';
import { incrementArticleViews } from '@/services/articleService';

export const dynamic = 'force-dynamic';

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: 'Payload JSON tidak valid.' },
      { status: 400 }
    );
  }

  const type = typeof body?.type === 'string' ? body.type.trim() : '';

  try {
    if (type === 'novel') {
      const novelSlug =
        typeof body.novelSlug === 'string' ? body.novelSlug.trim() : '';

      if (!novelSlug) {
        return NextResponse.json(
          { success: false, error: 'novelSlug wajib diisi.' },
          { status: 400 }
        );
      }

      const result = await incrementNovelViews(novelSlug);
      if (!result) {
        return NextResponse.json(
          { success: false, error: 'Novel tidak ditemukan.' },
          { status: 404 }
        );
      }

      return NextResponse.json({ success: true, data: result }, { status: 200 });
    }

    if (type === 'chapter') {
      const chapterId =
        typeof body.chapterId === 'string' ? body.chapterId.trim() : '';
      const novelSlug =
        typeof body.novelSlug === 'string' ? body.novelSlug.trim() : '';
      const chapterSlug =
        typeof body.chapterSlug === 'string' ? body.chapterSlug.trim() : '';

      if (!chapterId && !(novelSlug && chapterSlug)) {
        return NextResponse.json(
          {
            success: false,
            error: 'chapterId atau pasangan novelSlug dan chapterSlug wajib diisi.',
          },
          { status: 400 }
        );
      }

      const result = await incrementChapterViews({
        chapterId: chapterId || undefined,
        novelSlug: novelSlug || undefined,
        chapterSlug: chapterSlug || undefined,
      });

      if (!result) {
        return NextResponse.json(
          { success: false, error: 'Chapter tidak ditemukan.' },
          { status: 404 }
        );
      }

      return NextResponse.json({ success: true, data: result }, { status: 200 });
    }

    if (type === 'article') {
      const slug = typeof body.slug === 'string' ? body.slug.trim() : '';

      if (!slug) {
        return NextResponse.json(
          { success: false, error: 'slug artikel wajib diisi.' },
          { status: 400 }
        );
      }

      const result = await incrementArticleViews(slug);
      if (!result) {
        return NextResponse.json(
          { success: false, error: 'Artikel tidak ditemukan.' },
          { status: 404 }
        );
      }

      return NextResponse.json({ success: true, data: result }, { status: 200 });
    }

    return NextResponse.json(
      { success: false, error: 'Tipe view tidak valid.' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Error tracking view:', error);
    return NextResponse.json(
      { success: false, error: 'Gagal mencatat view.' },
      { status: 500 }
    );
  }
}
