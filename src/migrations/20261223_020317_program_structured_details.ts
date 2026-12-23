import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "programs_learning_outcomes" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "item" varchar NOT NULL
  );

  CREATE TABLE "programs_teaching_methods" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "item" varchar NOT NULL
  );

  CREATE TABLE "programs_class_schedule" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "day" varchar NOT NULL,
    "time" varchar NOT NULL,
    "subject" varchar NOT NULL
  );

  ALTER TABLE "programs" ADD COLUMN "price_period" varchar DEFAULT '/ bulan';
  ALTER TABLE "programs" ADD COLUMN "price_detail" varchar;
  ALTER TABLE "programs_learning_outcomes" ADD CONSTRAINT "programs_learning_outcomes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_teaching_methods" ADD CONSTRAINT "programs_teaching_methods_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_class_schedule" ADD CONSTRAINT "programs_class_schedule_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "programs_learning_outcomes_order_idx" ON "programs_learning_outcomes" USING btree ("_order");
  CREATE INDEX "programs_learning_outcomes_parent_id_idx" ON "programs_learning_outcomes" USING btree ("_parent_id");
  CREATE INDEX "programs_teaching_methods_order_idx" ON "programs_teaching_methods" USING btree ("_order");
  CREATE INDEX "programs_teaching_methods_parent_id_idx" ON "programs_teaching_methods" USING btree ("_parent_id");
  CREATE INDEX "programs_class_schedule_order_idx" ON "programs_class_schedule" USING btree ("_order");
  CREATE INDEX "programs_class_schedule_parent_id_idx" ON "programs_class_schedule" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "programs_learning_outcomes" CASCADE;
  DROP TABLE "programs_teaching_methods" CASCADE;
  DROP TABLE "programs_class_schedule" CASCADE;
  ALTER TABLE "programs" DROP COLUMN "price_period";
  ALTER TABLE "programs" DROP COLUMN "price_detail";`)
}
