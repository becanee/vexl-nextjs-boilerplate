// Server-only: logout revokes the session row and clears the cookie.

import { eq } from "drizzle-orm"
import { NextResponse } from "next/server"

import { db } from "@/db"
import { sessions } from "@/db/schemas"
import { AUTH_COOKIE, authCookieOptions, verifySessionJwt } from "@/hooks/global/jose-helper"

function clearAuthCookie(response: NextResponse) {
  response.cookies.set(AUTH_COOKIE, "", {
    ...authCookieOptions(),
    maxAge: 0,
    expires: new Date(0),
  })
}

/**
 * Deletes the session row identified by the cookie's JWT. If the JWT is
 * missing or already expired, the cookie is still cleared so the browser
 * stops sending it. The row itself is deleted, not merely revoked, because
 * logout is an explicit user action.
 */
export async function logoutResponse(request: Request) {
  const cookieToken = readCookie(request, AUTH_COOKIE)
  const headerToken = readBearer(request)
  const token = headerToken ?? cookieToken

  if (token) {
    const claims = await verifySessionJwt(token)
    if (claims) {
      await db.delete(sessions).where(eq(sessions.id, claims.id))
    }
  }

  const wantsJson = (request.headers.get("accept") ?? "").includes(
    "application/json"
  )

  const response = wantsJson
    ? NextResponse.json({ redirectTo: "/login" })
    : NextResponse.redirect(new URL("/login", request.url), 303)

  clearAuthCookie(response)
  return response
}

function readCookie(request: Request, name: string) {
  const header = request.headers.get("cookie")
  if (!header) return null

  for (const part of header.split(";")) {
    const [key, ...rest] = part.trim().split("=")
    if (key === name) return rest.join("=")
  }

  return null
}

function readBearer(request: Request) {
  const header = request.headers.get("authorization")
  if (!header) return null

  const [scheme, value] = header.split(" ")
  if (!scheme || scheme.toLowerCase() !== "bearer" || !value) return null

  return value.trim()
}
