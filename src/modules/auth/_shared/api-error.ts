// Shared by both auth forms: API errors keep their code so the UI can show
// them in whatever language is active, not the one used when they arrived.

import type { MessageKey } from "@/i18n"

export type ApiError = { code: string; message: string }

const CODE_KEYS: Record<string, MessageKey> = {
  invalid_credentials: "api.invalid_credentials",
  account_not_found: "api.account_not_found",
  account_inactive: "api.account_inactive",
  email_exists: "api.email_exists",
  invalid_google_token: "api.invalid_google_token",
  google_email_unverified: "api.google_email_unverified",
  google_not_configured: "api.google_not_configured",
  database_unavailable: "api.database_unavailable",
  internal_error: "api.internal_error",
  unauthenticated: "api.unauthenticated",
  invalid_origin: "api.invalid_origin",
  invalid_body: "api.invalid_body",
  invalid_input: "api.invalid_input",
  invalid_email: "api.invalid_email",
  invalid_password: "api.invalid_password",
  invalid_credential: "api.invalid_credential",
}

export function keyForCode(code: string | undefined): MessageKey | null {
  return code ? (CODE_KEYS[code] ?? null) : null
}

/** A notice is either a translatable key or a server string we must show as-is. */
export type Notice = { key: MessageKey; vars?: Record<string, string | number> } | { message: string }

export async function readApiError(
  response: Response,
  fallback: MessageKey
): Promise<Notice> {
  try {
    const data = (await response.json()) as {
      error?: { code?: string; message?: string }
    }

    const key = keyForCode(data.error?.code)
    if (key) return { key }

    return { message: data.error?.message ?? "" }
  } catch {
    return { key: fallback }
  }
}
