import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const host = request.headers.get('host') || '';
  const url = request.nextUrl.clone();

  // Single-hop 301 redirect: www.tugasmu.com -> https://tugasmu.com
  if (host.startsWith('www.tugasmu.com')) {
    url.protocol = 'https:';
    url.host = 'tugasmu.com';
    url.port = '';
    return NextResponse.redirect(url, 301);
  }

  const response = NextResponse.next();

  // Prevent preview/workers.dev hosts from indexing
  if (
    host.endsWith('.workers.dev') ||
    host.endsWith('.pages.dev') ||
    host.endsWith('.vercel.app')
  ) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  }

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
