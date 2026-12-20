import "dotenv/config"
import { drizzle } from "drizzle-orm/postgres"

// Next already injects .env.local into process.env. The dotenv import only helps
// scripts run outside Next (drizzle-kit, seed scripts), where .env is common.
export const db = drizzle(process.env.DATABASE_URL!)
