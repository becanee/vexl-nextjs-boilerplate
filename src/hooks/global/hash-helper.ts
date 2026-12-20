// Server-only: Argon2id password hashing via the `argon2` package.
// Works under both the Bun and the Node runtime (native binding, no Bun.password).
// Hashes are standard `$argon2id$v=19$...` and interoperate with older Bun.password output.

import argon2 from "argon2"

export async function hashPassword(plain: string) {
  return argon2.hash(plain, { type: argon2.argon2id })
}

export async function verifyPassword(plain: string, hash: string) {
  try {
    return await argon2.verify(hash, plain)
  } catch {
    // Malformed hash: treat as a mismatch instead of throwing a 500.
    return false
  }
}
