// Server-only: explicit registration (email + password, or Google).

import { eq } from "drizzle-orm"

import { db } from "@/db"
import { users } from "@/db/schemas"
import { hashPassword } from "@/hooks/global/hash-helper"
import { AuthError, MIN_PASSWORD_LENGTH } from "@/hooks/global/use-cred"
import { loginWithGoogle } from "@/hooks/global/use-google"
import { insertUserWithRole } from "@/hooks/global/use-user-store"

export type RegisterInput = { email: string; password: string }

function assertPasswordPolicy(password: string) {
  if (password.length < MIN_PASSWORD_LENGTH) {
    throw new AuthError(400, "invalid_password", "api.invalid_password", {
      min: MIN_PASSWORD_LENGTH,
    })
  }
}

export async function registerWithCredential({ email, password }: RegisterInput) {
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

    // A Google-only account has no password yet; registering sets the first one.
    if (!user.password) {
      assertPasswordPolicy(password)
      const hashed = await hashPassword(password)

      await db.update(users).set({ password: hashed }).where(eq(users.id, user.id))
      return user.id
    }

    throw new AuthError(409, "email_exists", "api.email_exists")
  }

  assertPasswordPolicy(password)
  const hashed = await hashPassword(password)

  return insertUserWithRole(
    { email: normalizedEmail, password: hashed, googleBind: false },
    "api.email_exists"
  )
}

/**
 * Google registration uses the verified Google identity, so an existing email
 * signs in instead of failing. The GIS button is labelled "signup_with".
 */
export async function registerWithGoogle(idToken: string) {
  return loginWithGoogle(idToken)
}
