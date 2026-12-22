import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "programs_rels" (
	"id" serial PRIMARY KEY NOT NULL,
	"order" integer,
	"parent_id" integer NOT NULL,
	"path" varchar NOT NULL,
	"media_id" integer
  );

  INSERT INTO "programs_rels" ("parent_id", "path", "media_id", "order")
    SELECT "id", 'gallery', "image_id", 0
    FROM "programs"
    WHERE "image_id" IS NOT NULL;

  ALTER TABLE "programs" RENAME COLUMN "image_id" TO "thumbnail_id";
  ALTER TABLE "programs" DROP CONSTRAINT "programs_image_id_media_id_fk";

  DROP INDEX "programs_image_idx";
  ALTER TABLE "media" ADD COLUMN "_objectkey" varchar;
  ALTER TABLE "programs_rels" ADD CONSTRAINT "programs_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_rels" ADD CONSTRAINT "programs_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "programs_rels_order_idx" ON "programs_rels" USING btree ("order");
  CREATE INDEX "programs_rels_parent_idx" ON "programs_rels" USING btree ("parent_id");
  CREATE INDEX "programs_rels_path_idx" ON "programs_rels" USING btree ("path");
  CREATE INDEX "programs_rels_media_id_idx" ON "programs_rels" USING btree ("media_id");
  ALTER TABLE "programs" ADD CONSTRAINT "programs_thumbnail_id_media_id_fk" FOREIGN KEY ("thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "programs_thumbnail_idx" ON "programs" USING btree ("thumbnail_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "programs_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "programs_rels" CASCADE;
  ALTER TABLE "programs" RENAME COLUMN "thumbnail_id" TO "image_id";
  ALTER TABLE "programs" DROP CONSTRAINT "programs_thumbnail_id_media_id_fk";

  DROP INDEX "programs_thumbnail_idx";
  ALTER TABLE "programs" ADD CONSTRAINT "programs_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "programs_image_idx" ON "programs" USING btree ("image_id");
  ALTER TABLE "media" DROP COLUMN "_objectkey";`)
}
