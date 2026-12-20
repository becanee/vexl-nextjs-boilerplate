// Server-only: Google ID token verification and user upsert.
// The token comes from @react-oauth/google (GIS credential flow).

import { eq } from "drizzle-orm"

import { db } from "@/db"
import { users } from "@/db/schemas"
import { AuthError } from "@/hooks/global/use-cred"
import { insertUserWithRole } from "@/hooks/global/use-user-store"

const GOOGLE_JWKS = "https://www.googleapis.com/oauth2/v3/certs"

type GoogleClaims = {
  email?: string
  email_verified?: boolean
  name?: string
  picture?: string
}

function getClientId() {
  const clientId = process.env.GOOGLE_CLIENT_ID
  if (!clientId || clientId.startsWith("your-google-client-id")) {
    throw new AuthError(503, "google_not_configured", "api.google_not_configured")
  }

  return clientId
}

async function verifyGoogleIdToken(idToken: string) {
  // Read configuration before the try so a missing client ID surfaces as 503,
  // not as a generic invalid token.
  const audience = getClientId()
  const { createRemoteJWKSet, jwtVerify } = await import("jose")

  const jwks = createRemoteJWKSet(new URL(GOOGLE_JWKS))

  try {
    const { payload } = await jwtVerify(idToken, jwks, {
      issuer: ["https://accounts.google.com", "accounts.google.com"],
      audience,
    })

    return payload as GoogleClaims
  } catch {
    throw new AuthError(401, "invalid_google_token", "api.invalid_google_token")
  }
}

export async function loginWithGoogle(idToken: string) {
  const claims = await verifyGoogleIdToken(idToken)
  const email = claims.email?.trim().toLowerCase()

  if (!email || claims.email_verified !== true) {
    throw new AuthError(
      401,
      "google_email_unverified",
      "api.google_email_unverified"
    )
  }

  const existing = await db
    .select({ id: users.id, isActive: users.isActive, name: users.name, avatarUrl: users.avatarUrl })
    .from(users)
    .where(eq(users.email, email))
    .limit(1)

  if (existing.length > 0) {
    const user = existing[0]

    if (!user.isActive) {
      throw new AuthError(403, "account_inactive", "api.account_inactive")
    }

    await db
      .update(users)
      .set({
        googleBind: true,
        name: user.name ?? claims.name ?? null,
        avatarUrl: user.avatarUrl ?? claims.picture ?? null,
      })
      .where(eq(users.id, user.id))

    return user.id
  }

  return insertUserWithRole(
    {
      email,
      name: claims.name ?? null,
      avatarUrl: claims.picture ?? null,
      googleBind: true,
    },
    "api.email_exists"
  )
}
