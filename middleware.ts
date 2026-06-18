// middleware.ts  (root of project, not inside app/)
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const PUBLIC_ROUTES  = [  '/login', '/register']
const AUTH_ROUTES    = ['/login', '/register'] // redirect away if already logged in

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // check for laravel session cookie — presence means logged in
  // not a security check (that's Laravel's job) — just for redirect UX
  const hasSession = request.cookies.has('auth_session')
 
  // already logged in — redirect away from auth pages
  if (hasSession && AUTH_ROUTES.includes(pathname)) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  // not logged in — redirect to login from protected pages
  if (!hasSession && !AUTH_ROUTES.includes(pathname)) {
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('redirect', pathname) // preserve intended destination
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

// which routes middleware runs on — exclude static files and api routes
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.png|.*\\.svg).*)',
  ],
}