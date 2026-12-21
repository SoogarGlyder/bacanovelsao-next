import { NextResponse } from 'next/server';
import { deleteComment } from '@/services/commentService';

export const dynamic = 'force-dynamic';

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    const deletedComment = await deleteComment(id);

    if (!deletedComment) {
      return NextResponse.json(
        { success: false, error: 'Komentar tidak ditemukan.' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: { deletedId: deletedComment._id },
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || 'Gagal menghapus komentar.' },
      { status: 500 }
    );
  }
}
