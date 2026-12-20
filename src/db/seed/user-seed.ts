import { config } from "dotenv"

// Run outside Next (bun run db:seed), so load .env.local explicitly.
config({ path: [".env.local", ".env"], quiet: true })

import { eq } from "drizzle-orm"

import { db } from "@/db"
import { users } from "@/db/schemas"
import { hashPassword } from "@/hooks/global/hash-helper"

const SEED_EMAIL = "me@vexl.dev"
const SEED_PASSWORD = "rahasia"

async function seed() {
  const now = new Date()

  const password = await hashPassword(SEED_PASSWORD)
  const values = {
    email: SEED_EMAIL,
    password,
    name: "Super Administrator",
    avatarUrl: null,
    role: "Superadmin" as const,
    googleBind: false,
    isActive: true,
    created: now,
    updated: now,
  }

  const existing = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.email, SEED_EMAIL))
    .limit(1)

  if (existing.length > 0) {
    await db
      .update(users)
      .set({
        password: values.password,
        name: values.name,
        avatarUrl: values.avatarUrl,
        role: values.role,
        googleBind: values.googleBind,
        isActive: values.isActive,
        updated: now,
      })
      .where(eq(users.id, existing[0].id))

    console.log(`[seed] diperbarui: ${SEED_EMAIL} (${existing[0].id})`)
  } else {
    const [inserted] = await db
      .insert(users)
      .values(values)
      .returning({ id: users.id })

    console.log(`[seed] dibuat: ${SEED_EMAIL} (${inserted.id})`)
  }

  await db.$client.end()
}

seed().catch((error) => {
  console.error("[seed] gagal", error)
  process.exit(1)
})
