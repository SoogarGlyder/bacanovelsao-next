import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import dbConnect from '@/lib/dbConnect';
import Chapter from '@/models/Chapter';
import Novel from '@/models/Novel';
import { pingIndexNow } from '@/lib/indexnow';

export const dynamic = 'force-dynamic';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    await dbConnect();

    const chapter = await Chapter.findById(id).populate('novel', 'title');

    if (!chapter) {
      return NextResponse.json(
        { success: false, error: 'Chapter tidak ditemukan' },
        { status: 404 }
      );
    }

    return NextResponse.json(chapter, { status: 200 }); // Return object langsung

  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    await dbConnect();
    const body = await request.json();
    const existingChapter = await Chapter.findById(id)
      .select('novel chapter_slug')
      .lean();

    const updatedChapter = await Chapter.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    });

    if (!updatedChapter) {
      return NextResponse.json(
        { success: false, error: 'Chapter tidak ditemukan' },
        { status: 404 }
      );
    }

    const parentNovel = updatedChapter.novel
      ? await Novel.findById(updatedChapter.novel).select('novel_slug').lean()
      : null;

    if (
      existingChapter?.novel &&
      existingChapter.novel.toString() !== updatedChapter.novel?.toString()
    ) {
      const oldParentNovel = await Novel.findById(existingChapter.novel)
        .select('novel_slug')
        .lean();
      if (oldParentNovel?.novel_slug) {
        revalidatePath(`/${oldParentNovel.novel_slug}`);
        if (existingChapter.chapter_slug) {
          revalidatePath(
            `/${oldParentNovel.novel_slug}/${existingChapter.chapter_slug}`
          );
        }
      }
    }

    if (parentNovel?.novel_slug) {
      revalidatePath(`/${parentNovel.novel_slug}`);
      if (existingChapter?.chapter_slug) {
        revalidatePath(
          `/${parentNovel.novel_slug}/${existingChapter.chapter_slug}`
        );
      }
      if (
        updatedChapter.chapter_slug &&
        updatedChapter.chapter_slug !== existingChapter?.chapter_slug
      ) {
        revalidatePath(
          `/${parentNovel.novel_slug}/${updatedChapter.chapter_slug}`
        );
      }
    }
    revalidatePath('/[novelSlug]/[chapterSlug]', 'page');
    revalidatePath('/sitemap.xml');

    if (parentNovel?.novel_slug && updatedChapter.chapter_slug) {
      await pingIndexNow(`/${parentNovel.novel_slug}/${updatedChapter.chapter_slug}`);
    }

    return NextResponse.json({ success: true, data: updatedChapter }, { status: 200 });

  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    await dbConnect();

    const deletedChapter = await Chapter.findByIdAndDelete(id);

    if (!deletedChapter) {
      return NextResponse.json(
        { success: false, error: 'Chapter tidak ditemukan' },
        { status: 404 }
      );
    }

    const parentNovel = deletedChapter.novel
      ? await Novel.findById(deletedChapter.novel).select('novel_slug').lean()
      : null;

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
      await pingIndexNow(`/${parentNovel.novel_slug}/${deletedChapter.chapter_slug}`);
    }

    return NextResponse.json({ success: true, message: 'Chapter dihapus' }, { status: 200 });

  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}