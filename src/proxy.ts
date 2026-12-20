import { NextResponse, type NextRequest } from "next/server"

import { AUTH_COOKIE, verifySessionJwt } from "@/hooks/global/jose-helper"

/**
 * Optimistic gate for /dash: signature + shape only. Whether the session row
 * is still valid (not revoked, token_version 1) is decided by the page through
 * resolveSession, which owns the database invalidation write.
 */
export async function proxy(request: NextRequest) {
  const token = request.cookies.get(AUTH_COOKIE)?.value
  const claims = token ? await verifySessionJwt(token) : null

  if (claims) {
    return NextResponse.next()
  }

  const loginUrl = new URL("/login", request.url)
  loginUrl.searchParams.set("next", request.nextUrl.pathname)

  const response = NextResponse.redirect(loginUrl)
  if (token) {
    response.cookies.delete(AUTH_COOKIE)
  }

  return response
}

export const config = {
  matcher: ["/dash/:path*"],
}
