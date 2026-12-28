import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "programs_categories" RENAME TO "programs_texts";
  ALTER TABLE "programs_texts" RENAME COLUMN "value" TO "text";
  ALTER TABLE "programs_texts" ALTER COLUMN "text" TYPE varchar USING "text"::varchar;
  ALTER TABLE "programs_texts" DROP CONSTRAINT "programs_categories_parent_fk";

  DROP INDEX "programs_categories_order_idx";
  DROP INDEX "programs_categories_parent_idx";
  ALTER TABLE "programs_texts" ADD COLUMN "path" varchar;
  UPDATE "programs_texts" SET "path" = 'categories';
  ALTER TABLE "programs_texts" ALTER COLUMN "path" SET NOT NULL;
  ALTER TABLE "programs_texts" ADD CONSTRAINT "programs_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "programs_texts_order_parent" ON "programs_texts" USING btree ("order","parent_id");
  DROP TYPE "public"."enum_programs_categories";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_programs_categories" AS ENUM('reguler', 'calistung', 'rumah-quran', 'bahasa', 'seni-kreativitas', 'alam-sains');
  ALTER TABLE "programs_texts" RENAME TO "programs_categories";
  ALTER TABLE "programs_categories" RENAME COLUMN "text" TO "value";
  ALTER TABLE "programs_categories" ALTER COLUMN "value" TYPE "public"."enum_programs_categories" USING "value"::"public"."enum_programs_categories";
  ALTER TABLE "programs_categories" DROP CONSTRAINT "programs_texts_parent_fk";

  DROP INDEX "programs_texts_order_parent";
  ALTER TABLE "programs_categories" ADD CONSTRAINT "programs_categories_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "programs_categories_order_idx" ON "programs_categories" USING btree ("order");
  CREATE INDEX "programs_categories_parent_idx" ON "programs_categories" USING btree ("parent_id");
  ALTER TABLE "programs_categories" DROP COLUMN "path";`)
}
