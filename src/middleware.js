import { NextResponse } from 'next/server'
import { SITE_ON_HOLD } from './config/siteStatus'

const PASSTHROUGH_PATHS = new Set([
  '/favicon.ico',
  '/icon.png',
  '/apple-icon.png',
  '/robots.txt',
])

const HOLD_HEADERS = {
  'X-Robots-Tag': 'noindex, nofollow',
  'Retry-After': '86400',
  'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
}

export function middleware(request) {
  const { pathname } = request.nextUrl

  if (!SITE_ON_HOLD) {
    if (pathname === '/unavailable') {
      return NextResponse.redirect(new URL('/', request.url))
    }
    return NextResponse.next()
  }

  if (PASSTHROUGH_PATHS.has(pathname)) {
    return NextResponse.next()
  }

  if (pathname.startsWith('/api/')) {
    return NextResponse.json(
      { error: 'Website is temporarily unavailable.' },
      { status: 503, headers: HOLD_HEADERS }
    )
  }

  if (pathname === '/unavailable') {
    const response = NextResponse.next()
    Object.entries(HOLD_HEADERS).forEach(([key, value]) => {
      response.headers.set(key, value)
    })
    return response
  }

  const rewriteUrl = request.nextUrl.clone()
  rewriteUrl.pathname = '/unavailable'

  return NextResponse.rewrite(rewriteUrl, {
    status: 503,
    headers: HOLD_HEADERS,
  })
}

export const config = {
  matcher: ['/((?!_next/static|_next/image).*)'],
}
