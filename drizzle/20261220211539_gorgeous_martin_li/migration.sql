CREATE TABLE "sessions" (
	"id" uuid PRIMARY KEY,
	"user_id" uuid NOT NULL,
	"token" text,
	"token_version" integer DEFAULT 1 NOT NULL,
	"token_type" text DEFAULT 'Bearer' NOT NULL,
	"device_info" jsonb DEFAULT 'null',
	"created" timestamp with time zone DEFAULT now() NOT NULL,
	"revoked" timestamp with time zone
);
--> statement-breakpoint
CREATE INDEX "sessions_user_idx" ON "sessions" ("user_id");--> statement-breakpoint
ALTER TABLE "sessions" ADD CONSTRAINT "sessions_user_id_users_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE;