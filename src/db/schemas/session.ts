import {
  index,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core"

import { users } from "./users"

/** Device facts captured with `userAgent(request)` when a session is created. */
export type DeviceInfo = {
  user_agent: string
  cpu_architecture: string | null
  os: string | null
  os_version: string | null
}

export const sessions = pgTable(
  "sessions",
  {
    id: uuid("id").primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    token: text("token"),
    tokenVersion: integer("token_version").default(1).notNull(),
    tokenType: text("token_type").default("Bearer").notNull(),
    deviceInfo: jsonb("device_info").$type<DeviceInfo | null>().default(null),
    created: timestamp("created", { withTimezone: true }).defaultNow().notNull(),
    revoked: timestamp("revoked", { withTimezone: true }),
  },
  (table) => [index("sessions_user_idx").on(table.userId)]
)

export type Session = typeof sessions.$inferSelect
export type NewSession = typeof sessions.$inferInsert
