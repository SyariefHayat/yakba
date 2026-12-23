import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_consent_versions_status" AS ENUM('draft', 'active', 'inactive');
  CREATE TABLE "consent_versions" (
	"id" serial PRIMARY KEY NOT NULL,
	"version" varchar NOT NULL,
	"content" varchar NOT NULL,
	"status" "enum_consent_versions_status" DEFAULT 'draft' NOT NULL,
	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "privacy_settings" (
	"id" serial PRIMARY KEY NOT NULL,
	"policy_content" varchar,
	"deletion_contact_email" varchar,
	"updated_at" timestamp(3) with time zone,
	"created_at" timestamp(3) with time zone
  );

  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "consent_versions_id" integer;
  CREATE UNIQUE INDEX "consent_versions_version_idx" ON "consent_versions" USING btree ("version");
  CREATE INDEX "consent_versions_updated_at_idx" ON "consent_versions" USING btree ("updated_at");
  CREATE INDEX "consent_versions_created_at_idx" ON "consent_versions" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_consent_versions_fk" FOREIGN KEY ("consent_versions_id") REFERENCES "public"."consent_versions"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_consent_versions_id_idx" ON "payload_locked_documents_rels" USING btree ("consent_versions_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "consent_versions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "privacy_settings" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "consent_versions" CASCADE;
  DROP TABLE "privacy_settings" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_consent_versions_fk";

  DROP INDEX "payload_locked_documents_rels_consent_versions_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "consent_versions_id";
  DROP TYPE "public"."enum_consent_versions_status";`)
}
