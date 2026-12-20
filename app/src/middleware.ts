import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone()
  let searchChanged = false

  if (url.searchParams.has('amp')) {
    url.searchParams.delete('amp')
    searchChanged = true
  }

  const page = url.searchParams.get('page')
  if (page === '1') {
    url.searchParams.delete('page')
    searchChanged = true
  }

  if (searchChanged) {
    return NextResponse.redirect(url, 308)
  }

  if (url.pathname.length > 1 && url.pathname.endsWith('/')) {
    url.pathname = url.pathname.replace(/\/+$/, '') || '/'
    return NextResponse.redirect(url, 308)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!admin|api|_next|.*\\..*).*)'],
}