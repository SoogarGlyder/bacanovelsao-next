import { NextResponse } from 'next/server';
import {
  ADMIN_SESSION_COOKIE,
  getClearSessionCookieOptions,
} from '@/lib/adminAuth';

export const dynamic = 'force-dynamic';

export async function POST() {
  const response = NextResponse.json(
    { success: true, data: { authenticated: false } },
    { status: 200 }
  );

  response.cookies.set(ADMIN_SESSION_COOKIE, '', getClearSessionCookieOptions());
  return response;
}
