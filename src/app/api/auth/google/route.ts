import { NextResponse } from "next/server"

import { loginWithGoogle } from "@/hooks/global/use-google"
import { AUTH_COOKIE, authCookieOptions } from "@/hooks/global/jose-helper"
import { startSession } from "@/hooks/global/use-session"
import {
  handleAuthFailure,
  isSameOrigin,
  localizedError,
} from "@/modules/auth/server/http"

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return localizedError(403, "invalid_origin", "api.invalid_origin")
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return localizedError(400, "invalid_body", "api.invalid_body")
  }

  const { credential } = (body ?? {}) as { credential?: unknown }

  if (typeof credential !== "string" || credential.length === 0) {
    return localizedError(400, "invalid_credential", "api.invalid_credential")
  }

  try {
    const userId = await loginWithGoogle(credential)
    const session = await startSession(userId, request)

    const response = NextResponse.json({
      user: { id: userId },
      session: { id: session.id },
      redirectTo: "/dash",
    })
    response.cookies.set(AUTH_COOKIE, session.token, authCookieOptions())

    return response
  } catch (error) {
    return handleAuthFailure(error)
  }
}
