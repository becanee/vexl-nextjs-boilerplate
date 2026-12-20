// Server-only: create the `sessions` row every login/register writes, and
// sign the JWT whose payload is the session id plus its version/type/device.

import { randomUUID } from "node:crypto"

import { userAgent } from "next/server"

import { db } from "@/db"
import { sessions, type DeviceInfo } from "@/db/schemas"
import { signSession, TOKEN_TYPE } from "@/hooks/global/jose-helper"

/** Every session starts at version 1; invalidation sets it to 0. */
export const ACTIVE_TOKEN_VERSION = 1

/** Narrow `userAgent(request)` to the four fields stored with the session. */
export function readDeviceInfo(request: Request): DeviceInfo {
  const { ua, cpu, os } = userAgent(request)

  return {
    user_agent: ua,
    cpu_architecture: cpu.architecture ?? null,
    os: os.name ?? null,
    os_version: os.version ?? null,
  }
}

/**
 * Inserts the session and returns the signed JWT for the cookie. `request` is
 * read only for its User-Agent, never trusted for identity.
 * The token is stored on the row so logout can find it without the cookie.
 */
export async function startSession(userId: string, request: Request) {
  const id = randomUUID()
  const deviceInfo = readDeviceInfo(request)

  const token = await signSession({
    id,
    token_version: ACTIVE_TOKEN_VERSION,
    token_type: TOKEN_TYPE,
    device_info: deviceInfo,
  })

  await db.insert(sessions).values({
    id,
    userId,
    token,
    tokenVersion: ACTIVE_TOKEN_VERSION,
    tokenType: TOKEN_TYPE,
    deviceInfo,
  })

  return {
    id,
    token,
    token_version: ACTIVE_TOKEN_VERSION,
    token_type: TOKEN_TYPE,
    device_info: deviceInfo,
  }
}

export type StartedSession = Awaited<ReturnType<typeof startSession>>
