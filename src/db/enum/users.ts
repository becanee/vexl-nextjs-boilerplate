import { pgEnum } from "drizzle-orm/pg-core"

export const userRoles = pgEnum("user_roles", ["Superadmin", "Admin", "User"])

export type UserRole = (typeof userRoles.enumValues)[number]
