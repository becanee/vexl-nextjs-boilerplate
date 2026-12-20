import { NextResponse } from "next/server"

import { loginWithCredential } from "@/hooks/global/use-cred"
import { AUTH_COOKIE, authCookieOptions } from "@/hooks/global/jose-helper"
import { startSession } from "@/hooks/global/use-session"
import {
  handleAuthFailure,
  isSameOrigin,
  localizedError,
} from "@/modules/auth/server/http"

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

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

  const { email, password } = (body ?? {}) as {
    email?: unknown
    password?: unknown
  }

  if (typeof email !== "string" || typeof password !== "string") {
    return localizedError(400, "invalid_input", "api.invalid_input")
  }

  if (!EMAIL_PATTERN.test(email.trim())) {
    return localizedError(400, "invalid_email", "api.invalid_email")
  }

  if (password.length === 0) {
    return localizedError(400, "invalid_password", "api.password_required")
  }

  try {
    const userId = await loginWithCredential({ email, password })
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
