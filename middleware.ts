import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyAccessToken } from '@/lib/auth/jwt';
import { AUTH_COOKIE_NAME } from '@/lib/auth/session';

const protectedPaths = ['/cv', '/resumes'];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === '/login') {
    return NextResponse.redirect(new URL('/?auth=login', request.url));
  }

  if (pathname === '/register') {
    return NextResponse.redirect(new URL('/?auth=register', request.url));
  }

  if (pathname === '/account' || pathname.startsWith('/account/')) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  if (pathname === '/dashboard' || pathname.startsWith('/dashboard/')) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  if (pathname === '/profiles' || pathname.startsWith('/profiles/')) {
    if (pathname === '/profiles/new') {
      return NextResponse.redirect(new URL('/resumes', request.url));
    }
    const resumesPath = pathname.replace(/^\/profiles/, '/resumes');
    return NextResponse.redirect(new URL(resumesPath, request.url));
  }

  if (pathname.startsWith('/cv/')) {
    const resumePath = pathname.replace(/^\/cv/, '/resumes');
    return NextResponse.redirect(new URL(resumePath, request.url));
  }

  const isProtected = protectedPaths.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );

  if (!isProtected) {
    return NextResponse.next();
  }

  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;
  if (!token) {
    return NextResponse.redirect(new URL('/?auth=login', request.url));
  }

  const payload = await verifyAccessToken(token);
  if (!payload) {
    const response = NextResponse.redirect(new URL('/?auth=login', request.url));
    response.cookies.delete(AUTH_COOKIE_NAME);
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/login',
    '/register',
    '/dashboard/:path*',
    '/cv/:path*',
    '/profiles/:path*',
    '/resumes/:path*',
  ],
};
