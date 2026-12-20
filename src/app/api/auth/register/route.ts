import { NextResponse } from "next/server"

import { AUTH_COOKIE, authCookieOptions } from "@/hooks/global/jose-helper"
import { startSession } from "@/hooks/global/use-session"
import {
  registerWithCredential,
  registerWithGoogle,
} from "@/hooks/global/use-register"
import {
  handleAuthFailure,
  isSameOrigin,
  localizedError,
} from "@/modules/auth/server/http"

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type RegisterBody = {
  email?: unknown
  password?: unknown
  credential?: unknown
}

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

  const { email, password, credential } = (body ?? {}) as RegisterBody

  try {
    // Google credential takes precedence: the GIS button posts { credential }.
    if (typeof credential === "string" && credential.length > 0) {
      const userId = await registerWithGoogle(credential)
      return signInResponse(userId, request)
    }

    if (typeof email !== "string" || typeof password !== "string") {
      return localizedError(400, "invalid_input", "api.invalid_input")
    }

    if (!EMAIL_PATTERN.test(email.trim())) {
      return localizedError(400, "invalid_email", "api.invalid_email")
    }

    const userId = await registerWithCredential({ email, password })
    return signInResponse(userId, request)
  } catch (error) {
    return handleAuthFailure(error)
  }
}

async function signInResponse(userId: string, request: Request) {
  const session = await startSession(userId, request)

  const response = NextResponse.json(
    {
      user: { id: userId },
      session: { id: session.id },
      redirectTo: "/dash",
    },
    { status: 201 }
  )
  response.cookies.set(AUTH_COOKIE, session.token, authCookieOptions())

  return response
}
