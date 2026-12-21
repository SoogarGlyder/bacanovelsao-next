import { NextResponse } from 'next/server';
import { getAllComments } from '@/services/commentService';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const comments = await getAllComments({ limit: 100 });

    return NextResponse.json(
      {
        success: true,
        data: comments,
        meta: { total: comments.length },
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || 'Gagal mengambil komentar.' },
      { status: 500 }
    );
  }
}
