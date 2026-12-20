import { config } from "dotenv"
import { defineConfig } from "drizzle-kit"

// Next injects .env.local at runtime; drizzle-kit runs outside Next, so load it here.
config({ path: [".env.local", ".env"], quiet: true })

export default defineConfig({
  out: "./drizzle",
  schema: [
    "./src/db/schemas/users.ts",
    "./src/db/schemas/session.ts",
    "./src/db/enum/users.ts",
  ],
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
})
