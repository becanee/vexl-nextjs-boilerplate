// Server-only: JWT session helpers on top of `jose`.
// The payload describes a row in `sessions`; the cookie carries the signed JWT.

import type { DeviceInfo } from "@/db/schemas"

export const AUTH_COOKIE = "__vexl_credential"
export const AUTH_COOKIE_MAX_AGE = 60 * 60 * 24
export const TOKEN_TYPE = "Bearer"

export function authCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: AUTH_COOKIE_MAX_AGE,
  }
}

const ISSUER = "vexl"
const AUDIENCE = "vexl-session"

export type SessionClaims = {
  id: string
  token_version: number
  token_type: string
  device_info: DeviceInfo | null
}

function getSecret() {
  const secret = process.env.AUTH_SECRET
  if (!secret || secret.length < 32) {
    throw new Error(
      "AUTH_SECRET belum diisi atau kurang dari 32 karakter. Isi di .env.local (lihat .env.example)."
    )
  }

  return new TextEncoder().encode(secret)
}

export async function signSession(claims: SessionClaims) {
  const { SignJWT } = await import("jose")

  return new SignJWT({
    id: claims.id,
    token_version: claims.token_version,
    token_type: claims.token_type,
    device_info: claims.device_info,
  })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setIssuer(ISSUER)
    .setAudience(AUDIENCE)
    .setIssuedAt()
    .setExpirationTime(`${AUTH_COOKIE_MAX_AGE}s`)
    .sign(getSecret())
}

/**
 * Signature + shape check only. Whether the session row is still valid (not
 * revoked, token_version unchanged) is decided in `use-me`, which owns the
 * database write that invalidates a stolen token.
 */
export async function verifySessionJwt(
  token: string
): Promise<SessionClaims | null> {
  try {
    const { jwtVerify } = await import("jose")
    const { payload } = await jwtVerify(token, getSecret(), {
      issuer: ISSUER,
      audience: AUDIENCE,
      algorithms: ["HS256"],
    })

    if (
      typeof payload.id !== "string" ||
      typeof payload.token_version !== "number" ||
      typeof payload.token_type !== "string"
    ) {
      return null
    }

    return {
      id: payload.id,
      token_version: payload.token_version,
      token_type: payload.token_type,
      device_info: (payload.device_info as DeviceInfo | null) ?? null,
    }
  } catch {
    return null
  }
}
