import { NextResponse } from "next/server"

import { AUTH_COOKIE, authCookieOptions } from "@/hooks/global/jose-helper"
import { resolveSession } from "@/hooks/global/use-me"
import {
  handleAuthFailure,
  localizedError,
} from "@/modules/auth/server/http"

/** Reads `Authorization: Bearer <session jwt>`, never the cookie. */
function readBearerToken(request: Request) {
  const header = request.headers.get("authorization")
  if (!header) return null

  const [scheme, value] = header.split(" ")
  if (!scheme || scheme.toLowerCase() !== "bearer" || !value) return null

  return value.trim()
}

export async function GET(request: Request) {
  const token = readBearerToken(request)

  if (!token) {
    return localizedError(401, "unauthenticated", "api.unauthenticated")
  }

  try {
    const resolved = await resolveSession(token)

    if (resolved.status === "invalid") {
      const response = await localizedError(
        401,
        "unauthenticated",
        "api.unauthenticated"
      )
      // Token version was set to 0 and revoked in resolveSession; drop the cookie too.
      response.cookies.set(AUTH_COOKIE, "", {
        ...authCookieOptions(),
        maxAge: 0,
        expires: new Date(0),
      })

      return response
    }

    return NextResponse.json({ user: resolved.user })
  } catch (error) {
    return handleAuthFailure(error)
  }
}
