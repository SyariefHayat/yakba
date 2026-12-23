CREATE TYPE "public"."lead_managing_unit" AS ENUM('yakba', 'qfa');--> statement-breakpoint
CREATE TYPE "public"."lead_target_type" AS ENUM('program', 'product');--> statement-breakpoint
CREATE TABLE "leads" (
	"id" serial PRIMARY KEY NOT NULL,
	"client_uuid" uuid NOT NULL,
	"name" varchar(120) NOT NULL,
	"whatsapp" varchar(20),
	"email" varchar(254),
	"target_type" "lead_target_type" NOT NULL,
	"target_id" varchar(128) NOT NULL,
	"target_name" varchar(200) NOT NULL,
	"source_page" varchar(2048) NOT NULL,
	"managing_unit" "lead_managing_unit" NOT NULL,
	"consent_version" varchar(100) NOT NULL,
	"consented_at" timestamp with time zone NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "leads_client_uuid_unique" UNIQUE("client_uuid"),
	CONSTRAINT "leads_name_not_blank" CHECK (length(trim("leads"."name")) > 0),
	CONSTRAINT "leads_contact_required" CHECK ("leads"."whatsapp" IS NOT NULL OR "leads"."email" IS NOT NULL)
);
--> statement-breakpoint
CREATE INDEX "leads_created_at_idx" ON "leads" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "leads_target_idx" ON "leads" USING btree ("target_type","target_id");