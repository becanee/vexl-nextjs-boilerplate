// Server-only: shared request helpers for the auth API routes.

import { NextResponse } from "next/server"

import { AuthError, isDatabaseUnavailable } from "@/hooks/global/use-cred"
import { getServerLang, serverTranslate } from "@/i18n/server"

export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin")
  if (!origin) return false

  try {
    return new URL(origin).origin === new URL(request.url).origin
  } catch {
    return false
  }
}

export function jsonError(status: number, message: string, code: string) {
  return NextResponse.json({ error: { code, message } }, { status })
}

/** Translates a message key into the language the browser last chose. */
export async function localizedError(
  status: number,
  code: string,
  key: Parameters<typeof serverTranslate>[1],
  vars?: Record<string, string | number>
) {
  const lang = await getServerLang()
  const raw = serverTranslate(lang, key)
  const message = vars
    ? raw.replace(/\{(\w+)\}/g, (_, token: string) => String(vars[token] ?? `{${token}}`))
    : raw

  return jsonError(status, message, code)
}

export async function handleAuthFailure(error: unknown) {
  if (error instanceof AuthError) {
    return localizedError(error.status, error.code, error.key, error.vars)
  }

  if (isDatabaseUnavailable(error)) {
    return localizedError(503, "database_unavailable", "api.database_unavailable")
  }

  console.error("[auth] unhandled error", error)
  return localizedError(500, "internal_error", "api.internal_error")
}
