// Server-only: resolve the signed-in user from a Bearer session token.
// A token that no longer matches its session row is invalidated here
// (token_version -> 0, revoked -> now) and the caller must drop the cookie.

import { and, eq, isNull } from "drizzle-orm"

import { db } from "@/db"
import { sessions, users, type PublicUser } from "@/db/schemas"
import { verifySessionJwt } from "@/hooks/global/jose-helper"
import { ACTIVE_TOKEN_VERSION } from "@/hooks/global/use-session"

/** Shape the spec asks /api/auth/me to return (snake_case, includes is_active). */
export type MeUser = {
  id: string
  email: string | null
  name: string | null
  avatar_url: string | null
  role: PublicUser["role"]
  google_bind: boolean
  is_active: boolean
  created: Date
  updated: Date
}

export type ResolvedUser =
  | { status: "ok"; user: MeUser }
  | {
      status: "invalid"
      reason: "missing" | "malformed" | "revoked" | "inactive"
      sessionId?: string
    }

/** Revoke a session row: version 0 plus a revoked timestamp. Idempotent. */
export async function revokeSession(sessionId: string) {
  await db
    .update(sessions)
    .set({ tokenVersion: 0, revoked: new Date() })
    .where(eq(sessions.id, sessionId))
}

/**
 * Valid means: signature verifies, the session row still exists, is not
 * revoked, its token_version is still 1 and matches the token, and the user
 * is active. Anything else revokes that row so a copied token stops working.
 */
export async function resolveSession(
  token: string | undefined
): Promise<ResolvedUser> {
  if (!token) return { status: "invalid", reason: "missing" }

  const claims = await verifySessionJwt(token)
  if (!claims) return { status: "invalid", reason: "malformed" }

  const rows = await db
    .select({
      sessionId: sessions.id,
      tokenVersion: sessions.tokenVersion,
      revoked: sessions.revoked,
      id: users.id,
      email: users.email,
      name: users.name,
      avatarUrl: users.avatarUrl,
      role: users.role,
      googleBind: users.googleBind,
      isActive: users.isActive,
      created: users.created,
      updated: users.updated,
    })
    .from(sessions)
    .innerJoin(users, eq(users.id, sessions.userId))
    .where(eq(sessions.id, claims.id))
    .limit(1)

  const row = rows[0]
  if (!row) return { status: "invalid", reason: "revoked" }

  const stillValid =
    row.revoked === null &&
    row.tokenVersion === ACTIVE_TOKEN_VERSION &&
    claims.token_version === row.tokenVersion &&
    claims.token_type === "Bearer"

  if (!stillValid) {
    await revokeSession(row.sessionId)
    return { status: "invalid", reason: "revoked", sessionId: row.sessionId }
  }

  if (!row.isActive) {
    await revokeSession(row.sessionId)
    return { status: "invalid", reason: "inactive", sessionId: row.sessionId }
  }

  return { status: "ok", user: toMeUser(row) }
}

function toMeUser(row: {
  id: string
  email: string | null
  name: string | null
  avatarUrl: string | null
  role: PublicUser["role"]
  googleBind: boolean
  isActive: boolean
  created: Date
  updated: Date
}): MeUser {
  return {
    id: row.id,
    email: row.email,
    name: row.name,
    avatar_url: row.avatarUrl,
    role: row.role,
    google_bind: row.googleBind,
    is_active: row.isActive,
    created: row.created,
    updated: row.updated,
  }
}

/** Convenience for server components: the user, or null. */
export async function getAuthenticatedUser(
  token: string | undefined
): Promise<MeUser | null> {
  const resolved = await resolveSession(token)
  return resolved.status === "ok" ? resolved.user : null
}

/** Sessions a user can still use. Present for a future "active devices" screen. */
export async function listActiveSessions(userId: string) {
  return db
    .select({
      id: sessions.id,
      deviceInfo: sessions.deviceInfo,
      tokenType: sessions.tokenType,
      created: sessions.created,
    })
    .from(sessions)
    .where(
      and(
        eq(sessions.userId, userId),
        eq(sessions.tokenVersion, ACTIVE_TOKEN_VERSION),
        isNull(sessions.revoked)
      )
    )
}
