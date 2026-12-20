import { NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import dbConnect from '@/lib/dbConnect';
import Novel from '@/models/Novel';
import { pingIndexNow } from '@/lib/indexnow'; // 🔥 Tambahkan import ini

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    await dbConnect();

    const { searchParams } = new URL(request.url);
    const serie = searchParams.get('serie');
    const slug = searchParams.get('slug');

    if (slug) {
        const novel = await Novel.findOneAndUpdate(
            { novel_slug: slug },
            { $inc: { views: 1 } },
            { new: true }
        );

        if (!novel) {
            return NextResponse.json({ success: false, error: 'Novel not found' }, { status: 404 });
        }
        return NextResponse.json({ success: true, data: novel }, { status: 200 });
    }

    let query = {};
    if (serie) {
        query.serie = serie;
    }

    const novels = await Novel.find(query)
                              .sort({ title: 1 });

    return NextResponse.json(novels, { status: 200 });

  } catch (error) {
    console.error("Error fetching novels:", error);
    return NextResponse.json(
      { success: false, error: 'Gagal mengambil data novel' }, 
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    await dbConnect();

    const body = await request.json();
    const { title, novel_slug } = body;

    if (!title || !novel_slug) {
       return NextResponse.json(
         { success: false, error: 'Judul dan Slug wajib diisi!' }, 
         { status: 400 }
       );
    }

    const newNovelData = {
      ...body,
      last_updated: new Date() 
    };

    const newNovel = await Novel.create(newNovelData);

    const createdSlug = newNovel.novel_slug || novel_slug;

    revalidateTag('novels', { expire: 0 });
    revalidatePath('/');
    revalidatePath(`/${createdSlug}`);
    revalidatePath('/[novelSlug]/[chapterSlug]', 'page');
    revalidatePath('/sitemap.xml');

    // 🚀 PING INDEXNOW: Memberitahu mesin pencari bahwa ada novel baru
    await pingIndexNow(`/${createdSlug}`);

    return NextResponse.json({ success: true, data: newNovel }, { status: 201 });

  } catch (error) {
    if (error.code === 11000) {
      return NextResponse.json(
        { success: false, error: 'Slug URL ini sudah dipakai novel lain. Mohon ganti.' },
        { status: 400 }
      );
    }

    console.error('Error creating novel:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}