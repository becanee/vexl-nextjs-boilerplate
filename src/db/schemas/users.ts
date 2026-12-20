import {
  boolean,
  index,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from "drizzle-orm/pg-core"

import { userRoles } from "@/db/enum/users"

export const users = pgTable(
  "users",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    email: varchar("email", { length: 100 }),
    password: text("password"),
    name: varchar("name", { length: 100 }),
    avatarUrl: text("avatar_url"),
    role: userRoles("role").default("User").notNull(),
    googleBind: boolean("google_bind").default(false).notNull(),
    isActive: boolean("is_active").default(true).notNull(),
    created: timestamp("created", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updated: timestamp("updated", { withTimezone: true })
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    uniqueIndex("users_email_unique").on(table.email),
    index("users_created_idx").on(table.created),
  ]
)

export type Users = typeof users.$inferSelect
export type NewUser = typeof users.$inferInsert
export type PublicUser = Pick<
  Users,
  "id" | "email" | "name" | "avatarUrl" | "role" | "googleBind" | "created"
>
