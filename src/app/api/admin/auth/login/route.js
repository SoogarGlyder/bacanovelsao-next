import { NextResponse } from 'next/server';
import {
  ADMIN_SESSION_COOKIE,
  createAdminSessionToken,
  getSessionCookieOptions,
  isAdminAuthConfigured,
  verifyAdminPassword,
} from '@/lib/adminAuth';

export const dynamic = 'force-dynamic';

const MAX_FAILED_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000; // 15 menit
const loginAttempts = new Map();

function getClientIp(request) {
  const forwardedFor = request.headers.get('x-forwarded-for');
  if (forwardedFor) {
    return forwardedFor.split(',')[0].trim();
  }
  return request.headers.get('x-real-ip') || 'unknown';
}

function cleanupExpiredAttempts(now) {
  for (const [ip, entry] of loginAttempts.entries()) {
    if (entry.resetAt <= now) {
      loginAttempts.delete(ip);
    }
  }
}

function getRateLimitStatus(ip, now) {
  cleanupExpiredAttempts(now);
  const entry = loginAttempts.get(ip);
  if (!entry) {
    return { blocked: false, retryAfterSeconds: 0 };
  }
  if (entry.count >= MAX_FAILED_ATTEMPTS && entry.resetAt > now) {
    return {
      blocked: true,
      retryAfterSeconds: Math.ceil((entry.resetAt - now) / 1000),
    };
  }
  return { blocked: false, retryAfterSeconds: 0 };
}

function recordFailedAttempt(ip, now) {
  const entry = loginAttempts.get(ip);
  if (!entry || entry.resetAt <= now) {
    loginAttempts.set(ip, { count: 1, resetAt: now + WINDOW_MS });
  } else {
    entry.count += 1;
    loginAttempts.set(ip, entry);
  }
}

export async function POST(request) {
  const now = Date.now();
  const ip = getClientIp(request);

  const rateLimit = getRateLimitStatus(ip, now);
  if (rateLimit.blocked) {
    return NextResponse.json(
      {
        success: false,
        error: `Terlalu banyak percobaan login gagal. Coba lagi dalam ${Math.ceil(
          rateLimit.retryAfterSeconds / 60
        )} menit.`,
      },
      {
        status: 429,
        headers: { 'Retry-After': String(rateLimit.retryAfterSeconds) },
      }
    );
  }

  // Fail-closed jika variabel env belum dikonfigurasi
  if (!isAdminAuthConfigured()) {
    return NextResponse.json(
      {
        success: false,
        error:
          'Autentikasi admin belum dikonfigurasi di server (ADMIN_PASSWORD / ADMIN_SESSION_SECRET).',
      },
      { status: 503 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: 'Format request tidak valid.' },
      { status: 400 }
    );
  }

  const password = typeof body?.password === 'string' ? body.password : '';
  if (!password) {
    return NextResponse.json(
      { success: false, error: 'Password wajib diisi.' },
      { status: 400 }
    );
  }

  const isValidPassword = await verifyAdminPassword(password);
  if (!isValidPassword) {
    recordFailedAttempt(ip, now);
    return NextResponse.json(
      { success: false, error: 'Password admin salah.' },
      { status: 401 }
    );
  }

  loginAttempts.delete(ip);

  const token = await createAdminSessionToken();
  const response = NextResponse.json(
    { success: true, data: { authenticated: true } },
    { status: 200 }
  );

  response.cookies.set(ADMIN_SESSION_COOKIE, token, getSessionCookieOptions());
  return response;
}
