import { NextResponse } from 'next/server';
import {
  createComment,
  getCommentsByTarget,
} from '@/services/commentService';

export const dynamic = 'force-dynamic';

const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const rateLimitMap = new Map();

function getClientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return request.headers.get('x-real-ip') || 'unknown-ip';
}

function cleanupExpiredRateLimits(now) {
  for (const [ip, lastRequestTime] of rateLimitMap.entries()) {
    if (now - lastRequestTime >= RATE_LIMIT_WINDOW_MS) {
      rateLimitMap.delete(ip);
    }
  }
}

function checkRateLimit(ip, now) {
  cleanupExpiredRateLimits(now);
  const lastRequestTime = rateLimitMap.get(ip);
  return (
    lastRequestTime !== undefined && now - lastRequestTime < RATE_LIMIT_WINDOW_MS
  );
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const novelSlug = searchParams.get('novelSlug')?.trim() || '';
    const chapterSlug = searchParams.get('chapterSlug')?.trim() || '';

    if (!chapterSlug) {
      return NextResponse.json(
        { success: false, error: 'Parameter chapterSlug wajib diisi.' },
        { status: 400 }
      );
    }

    const comments = await getCommentsByTarget(
      novelSlug || undefined,
      chapterSlug,
      { limit: 50 }
    );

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

export async function POST(request) {
  try {
    const now = Date.now();
    const ip = getClientIp(request);

    if (checkRateLimit(ip, now)) {
      return NextResponse.json(
        {
          success: false,
          error:
            'Terlalu cepat! Mohon tunggu 1 menit sebelum berkomentar lagi.',
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const novelSlug =
      typeof body?.novelSlug === 'string' ? body.novelSlug.trim() : '';
    const chapterSlug =
      typeof body?.chapterSlug === 'string' ? body.chapterSlug.trim() : '';
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const content =
      typeof body?.content === 'string' ? body.content.trim() : '';

    if (!name || !content || !novelSlug || !chapterSlug) {
      return NextResponse.json(
        {
          success: false,
          error: 'Data tidak lengkap (Nama & Komentar wajib diisi).',
        },
        { status: 400 }
      );
    }

    const newComment = await createComment({
      novelSlug,
      chapterSlug,
      name,
      content,
    });

    rateLimitMap.set(ip, now);

    return NextResponse.json(
      { success: true, data: newComment },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || 'Gagal mengirim komentar.' },
      { status: 500 }
    );
  }
}
