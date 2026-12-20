CREATE TYPE "user_roles" AS ENUM('Superadmin', 'Admin', 'User');--> statement-breakpoint
CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"email" varchar(100),
	"password" text,
	"name" varchar(100),
	"avatar_url" text,
	"role" "user_roles" DEFAULT 'User'::"user_roles" NOT NULL,
	"google_bind" boolean DEFAULT false NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created" timestamp with time zone DEFAULT now() NOT NULL,
	"updated" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX "users_email_unique" ON "users" ("email");--> statement-breakpoint
CREATE INDEX "users_created_idx" ON "users" ("created");