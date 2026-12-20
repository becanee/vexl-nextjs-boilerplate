// Server-only: email + password login.
// Accounts are created through /api/auth/register (or Google), never here.

import { eq } from "drizzle-orm"

import { db } from "@/db"
import { users } from "@/db/schemas"
import { verifyPassword } from "@/hooks/global/hash-helper"
import type { MessageKey } from "@/i18n"

export type CredentialInput = { email: string; password: string }

/** Carries a message key so the route can answer in the caller's language. */
export class AuthError extends Error {
  status: number
  code: string
  key: MessageKey
  vars?: Record<string, string | number>

  constructor(
    status: number,
    code: string,
    key: MessageKey,
    vars?: Record<string, string | number>
  ) {
    super(key)
    this.name = "AuthError"
    this.status = status
    this.code = code
    this.key = key
    this.vars = vars
  }
}

export const MIN_PASSWORD_LENGTH = 8

export async function loginWithCredential({
  email,
  password,
}: CredentialInput) {
  const normalizedEmail = email.trim().toLowerCase()
  const existing = await db
    .select({ id: users.id, password: users.password, isActive: users.isActive })
    .from(users)
    .where(eq(users.email, normalizedEmail))
    .limit(1)

  if (existing.length > 0) {
    const user = existing[0]

    if (!user.isActive) {
      throw new AuthError(403, "account_inactive", "api.account_inactive")
    }

    if (!user.password) {
      throw new AuthError(401, "invalid_credentials", "api.invalid_credentials")
    }

    const matches = await verifyPassword(password, user.password)
    if (!matches) {
      throw new AuthError(401, "invalid_credentials", "api.invalid_credentials")
    }

    return user.id
  }

  throw new AuthError(404, "account_not_found", "api.account_not_found")
}

/** Used by routes to convert unknown DB failures into the right status. */
export function isDatabaseUnavailable(error: unknown) {
  return (
    error instanceof Error &&
    ("code" in error
      ? ["ECONNREFUSED", "ENOTFOUND", "ETIMEDOUT", "ECONNRESET"].includes(
          String((error as { code?: string }).code)
        )
      : false)
  )
}
