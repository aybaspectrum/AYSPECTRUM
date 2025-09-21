CREATE TABLE "analytics" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"event" text NOT NULL,
	"payload" jsonb NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "generated_portfolios" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"uu_profile_id" uuid NOT NULL,
	"user_id" text NOT NULL,
	"portfolio_type" text NOT NULL,
	"portfolio_data" jsonb NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"is_active" text DEFAULT 'true' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "insights" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"text" text NOT NULL,
	"nodes_snapshot" jsonb NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"source" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "journals" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"path_id" uuid NOT NULL,
	"summary_encrypted" text NOT NULL,
	"takeaway_encrypted" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"user_id" text
);
--> statement-breakpoint
CREATE TABLE "nodes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"text" text NOT NULL,
	"type" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"session_id" text,
	"user_id" text
);
--> statement-breakpoint
CREATE TABLE "paths" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"node_id" uuid NOT NULL,
	"step_text" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"user_id" text
);
--> statement-breakpoint
CREATE TABLE "portfolio_limits" (
	"user_type" text PRIMARY KEY NOT NULL,
	"max_portfolios" integer NOT NULL,
	"max_file_size_mb" integer NOT NULL,
	"allowed_file_types" jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "portfolios" (
	"id" text PRIMARY KEY DEFAULT 'default' NOT NULL,
	"data" jsonb NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "posts" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "resources" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"title" text NOT NULL,
	"summary" text NOT NULL,
	"url" text NOT NULL,
	"source" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "temp_portfolios" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"session_id" text NOT NULL,
	"portfolio_data" jsonb NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"expires_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user_uploaded_files" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" text NOT NULL,
	"file_name" text NOT NULL,
	"file_type" text NOT NULL,
	"file_size" integer NOT NULL,
	"file_path" text NOT NULL,
	"upload_date" timestamp DEFAULT now() NOT NULL,
	"processed" text DEFAULT 'false' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" text PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"email" text NOT NULL,
	"password_hash" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	"name" text,
	"email_verified" timestamp,
	"image" text,
	"first_name" text,
	"last_name" text,
	"phone" text,
	"bio" text,
	"social_links" text,
	"education" text,
	"skills" text,
	"profile_pic" text
);
--> statement-breakpoint
CREATE TABLE "uu_profile_data_table" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" text NOT NULL,
	"source_files" jsonb NOT NULL,
	"extracted_data" jsonb NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	"version" integer DEFAULT 1 NOT NULL
);
--> statement-breakpoint
CREATE INDEX "generated_portfolios_user_id_idx" ON "generated_portfolios" USING btree ("user_id" text_ops);--> statement-breakpoint
CREATE INDEX "generated_portfolios_uu_profile_id_idx" ON "generated_portfolios" USING btree ("uu_profile_id" uuid_ops);--> statement-breakpoint
CREATE INDEX "Post_name_idx" ON "posts" USING btree ("name" text_ops);--> statement-breakpoint
CREATE INDEX "temp_portfolios_expires_at_idx" ON "temp_portfolios" USING btree ("expires_at" timestamp_ops);--> statement-breakpoint
CREATE INDEX "temp_portfolios_session_id_idx" ON "temp_portfolios" USING btree ("session_id" text_ops);--> statement-breakpoint
CREATE INDEX "user_uploaded_files_user_id_idx" ON "user_uploaded_files" USING btree ("user_id" text_ops);--> statement-breakpoint
CREATE INDEX "User_email_idx" ON "users" USING btree ("email" text_ops);--> statement-breakpoint
CREATE INDEX "uu_profile_user_id_idx" ON "uu_profile_data_table" USING btree ("user_id" text_ops);