import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_products_reviews_status" AS ENUM('draft', 'active', 'inactive');
  CREATE TYPE "public"."enum_products_product_type" AS ENUM('physical', 'digital');
  CREATE TABLE "products_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"reviewer_name" varchar NOT NULL,
  	"rating" numeric NOT NULL,
  	"title" varchar NOT NULL,
  	"comment" varchar NOT NULL,
  	"review_date" timestamp(3) with time zone NOT NULL,
  	"status" "enum_products_reviews_status" DEFAULT 'draft' NOT NULL
  );
  
  CREATE TABLE "products_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  ALTER TABLE "programs" ALTER COLUMN "enrolled_count" SET NOT NULL;
  ALTER TABLE "products" ADD COLUMN "slug" varchar NOT NULL;
  ALTER TABLE "products" ADD COLUMN "product_type" "enum_products_product_type" DEFAULT 'physical' NOT NULL;
  ALTER TABLE "products" ADD COLUMN "sold_count" numeric DEFAULT 0 NOT NULL;
  ALTER TABLE "products" ADD COLUMN "stock_available" numeric;
  ALTER TABLE "products_reviews" ADD CONSTRAINT "products_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "products_reviews_order_idx" ON "products_reviews" USING btree ("_order");
  CREATE INDEX "products_reviews_parent_id_idx" ON "products_reviews" USING btree ("_parent_id");
  CREATE INDEX "products_rels_order_idx" ON "products_rels" USING btree ("order");
  CREATE INDEX "products_rels_parent_idx" ON "products_rels" USING btree ("parent_id");
  CREATE INDEX "products_rels_path_idx" ON "products_rels" USING btree ("path");
  CREATE INDEX "products_rels_media_id_idx" ON "products_rels" USING btree ("media_id");
  CREATE UNIQUE INDEX "products_slug_idx" ON "products" USING btree ("slug");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "products_reviews" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "products_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "products_reviews" CASCADE;
  DROP TABLE "products_rels" CASCADE;
  DROP INDEX "products_slug_idx";
  ALTER TABLE "programs" ALTER COLUMN "enrolled_count" DROP NOT NULL;
  ALTER TABLE "products" DROP COLUMN "slug";
  ALTER TABLE "products" DROP COLUMN "product_type";
  ALTER TABLE "products" DROP COLUMN "sold_count";
  ALTER TABLE "products" DROP COLUMN "stock_available";
  DROP TYPE "public"."enum_products_reviews_status";
  DROP TYPE "public"."enum_products_product_type";`)
}
