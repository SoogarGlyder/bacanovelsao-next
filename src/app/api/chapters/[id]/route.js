import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Chapter from '@/models/Chapter';
import Novel from '@/models/Novel';
import { pingIndexNow } from '@/lib/indexnow';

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

    if (updatedChapter.novel && updatedChapter.chapter_slug) {
      const parentNovel = await Novel.findById(updatedChapter.novel).select('novel_slug').lean();
      if (parentNovel?.novel_slug) {
        await pingIndexNow(`/${parentNovel.novel_slug}/${updatedChapter.chapter_slug}`);
      }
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

    if (deletedChapter.novel && deletedChapter.chapter_slug) {
      const parentNovel = await Novel.findById(deletedChapter.novel).select('novel_slug').lean();
      if (parentNovel?.novel_slug) {
        await pingIndexNow(`/${parentNovel.novel_slug}/${deletedChapter.chapter_slug}`);
      }
    }

    return NextResponse.json({ success: true, message: 'Chapter dihapus' }, { status: 200 });

  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}