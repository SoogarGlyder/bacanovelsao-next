import { NextResponse } from 'next/server';

function normalizePathname(pathname) {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

const PUBLIC_POST_API_ROUTES = new Set([
  '/api/comments',
  '/api/views',
]);

export function middleware(request) {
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
  // BAGIAN 2: ADMIN & API PROTECTION (LOCAL-ONLY DOUBLE-LOCK)
  // ============================================================
  const isLocalAdminAllowed =
    process.env.ADMIN_ENABLED === 'true' && !process.env.VERCEL;

  // 1. Proteksi Halaman /admin dan /admin/*
  if (normalizedPath === '/admin' || normalizedPath.startsWith('/admin/')) {
    if (!isLocalAdminAllowed) {
      return new NextResponse('Not Found', { status: 404 });
    }

    return NextResponse.next();
  }

  // 2. Proteksi Route /api/*
  if (normalizedPath === '/api' || normalizedPath.startsWith('/api/')) {
    // Endpoint POST publik selalu diizinkan
    if (method === 'POST' && PUBLIC_POST_API_ROUTES.has(normalizedPath)) {
      return NextResponse.next();
    }

    const isProtectedGetRoute =
      normalizedPath === '/api/comments/all' ||
      normalizedPath.startsWith('/api/admin/');
    const isMutationMethod = !['GET', 'HEAD', 'OPTIONS'].includes(method);

    if ((isProtectedGetRoute || isMutationMethod) && !isLocalAdminAllowed) {
      return NextResponse.json(
        {
          success: false,
          error: 'Admin access is disabled outside local environment',
        },
        { status: 403 }
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
