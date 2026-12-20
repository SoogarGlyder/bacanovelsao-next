import { NextResponse } from 'next/server';
import { hasValidAdminSession } from '@/lib/adminAuth';

function normalizePathname(pathname) {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

const PUBLIC_POST_API_ROUTES = new Set([
  '/api/comments',
  '/api/views',
  '/api/admin/auth/login',
  '/api/admin/auth/logout',
]);

export async function middleware(request) {
  const url = request.nextUrl.clone();
  const { pathname } = request.nextUrl;
  const normalizedPath = normalizePathname(pathname);
  const hostname = request.headers.get('host') || '';
  const method = request.method.toUpperCase();

  // ============================================================
  // BAGIAN 1: DOMAIN REDIRECT (FORCE WWW)
  // ============================================================
  const targetDomain = 'www.linkstart.id';

  if (process.env.NODE_ENV === 'production') {
    const isNonWww = hostname === 'linkstart.id';
    const isVercelDomain = hostname.includes('vercel.app');

    if (isNonWww || isVercelDomain) {
      url.hostname = targetDomain;
      url.protocol = 'https';
      url.port = '';
      return NextResponse.redirect(url, 301);
    }
  }

  // ============================================================
  // BAGIAN 2: ADMIN & API PROTECTION (SIGNED HTTP-ONLY COOKIE)
  // ============================================================

  // 1. Proteksi Halaman /admin dan /admin/*
  if (normalizedPath === '/admin' || normalizedPath.startsWith('/admin/')) {
    const isAuthenticated = await hasValidAdminSession(request);

    // Hindari redirect loop di /admin/login
    if (normalizedPath === '/admin/login') {
      if (isAuthenticated) {
        return NextResponse.redirect(new URL('/admin', request.url));
      }
      return NextResponse.next();
    }

    if (!isAuthenticated) {
      const loginUrl = new URL('/admin/login', request.url);
      if (normalizedPath !== '/admin') {
        loginUrl.searchParams.set('next', pathname);
      }
      return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
  }

  // 2. Proteksi Route /api/*
  if (normalizedPath === '/api' || normalizedPath.startsWith('/api/')) {
    // Endpoint POST publik & auth (login/logout) selalu diizinkan
    if (method === 'POST' && PUBLIC_POST_API_ROUTES.has(normalizedPath)) {
      return NextResponse.next();
    }

    const isProtectedGetRoute =
      normalizedPath === '/api/comments/all' ||
      normalizedPath.startsWith('/api/admin/');
    const isMutationMethod = !['GET', 'HEAD', 'OPTIONS'].includes(method);

    if (isProtectedGetRoute || isMutationMethod) {
      const isAuthenticated = await hasValidAdminSession(request);
      if (!isAuthenticated) {
        return NextResponse.json(
          {
            success: false,
            error: 'Unauthorized: Sesi admin tidak valid atau belum login.',
          },
          { status: 401 }
        );
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
