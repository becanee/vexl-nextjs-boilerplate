// Server-only: the single place that inserts a user, including the
// "first row becomes Superadmin" rule and the advisory lock that guards it.

import { count, sql } from "drizzle-orm"

import { db } from "@/db"
import { users, type NewUser } from "@/db/schemas"
import { AuthError } from "@/hooks/global/use-cred"
import type { MessageKey } from "@/i18n"

type InsertUserInput = Pick<
  NewUser,
  "email" | "password" | "name" | "avatarUrl" | "googleBind"
>

export async function insertUserWithRole(
  input: InsertUserInput,
  conflictKey: MessageKey = "api.email_exists"
) {
  return db.transaction(async (tx) => {
    // Serializes first-user detection so two concurrent signups on an empty
    // table cannot both become Superadmin.
    await tx.execute(sql`select pg_advisory_xact_lock(hashtext('vexl_first_user'))`)

    const [{ total }] = await tx.select({ total: count() }).from(users)
    const role = Number(total) === 0 ? "Superadmin" : "User"

    const inserted = await tx
      .insert(users)
      .values({ ...input, role })
      .onConflictDoNothing({ target: users.email })
      .returning({ id: users.id })

    if (inserted.length > 0) {
      return inserted[0].id
    }

    throw new AuthError(409, "email_exists", conflictKey)
  })
}
