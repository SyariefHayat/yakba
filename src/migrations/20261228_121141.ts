import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_programs_categories" AS ENUM('reguler', 'calistung', 'rumah-quran', 'bahasa', 'seni-kreativitas', 'alam-sains');
  CREATE TABLE "programs_categories" (
    "order" integer NOT NULL,
    "parent_id" integer NOT NULL,
    "value" "enum_programs_categories",
    "id" serial PRIMARY KEY NOT NULL
  );

  ALTER TABLE "programs_categories" ADD CONSTRAINT "programs_categories_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "programs_categories_order_idx" ON "programs_categories" USING btree ("order");
  CREATE INDEX "programs_categories_parent_idx" ON "programs_categories" USING btree ("parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "programs_categories" CASCADE;
  DROP TYPE "public"."enum_programs_categories";`)
}
