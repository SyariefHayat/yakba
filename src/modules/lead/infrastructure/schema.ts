import { sql } from "drizzle-orm";
import {
  check,
  index,
  pgEnum,
  pgTable,
  serial,
  timestamp,
  unique,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

export const leadTargetType = pgEnum("lead_target_type", ["program", "product"]);
export const leadManagingUnit = pgEnum("lead_managing_unit", ["yakba", "qfa"]);

export const leads = pgTable(
  "leads",
  {
    id: serial("id").primaryKey(),
    clientUUID: uuid("client_uuid").notNull(),
    name: varchar("name", { length: 120 }).notNull(),
    childName: varchar("child_name", { length: 120 }),
    childOrigin: varchar("child_origin", { length: 160 }),
    whatsapp: varchar("whatsapp", { length: 20 }),
    email: varchar("email", { length: 254 }),
    targetType: leadTargetType("target_type").notNull(),
    targetID: varchar("target_id", { length: 128 }).notNull(),
    targetName: varchar("target_name", { length: 200 }).notNull(),
    sourcePage: varchar("source_page", { length: 2048 }).notNull(),
    managingUnit: leadManagingUnit("managing_unit").notNull(),
    consentVersion: varchar("consent_version", { length: 100 }).notNull(),
    consentedAt: timestamp("consented_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    unique("leads_client_uuid_unique").on(table.clientUUID),
    index("leads_created_at_idx").on(table.createdAt),
    index("leads_target_idx").on(table.targetType, table.targetID),
    check("leads_name_not_blank", sql`length(trim(${table.name})) > 0`),
    check(
      "leads_contact_required",
      sql`${table.whatsapp} IS NOT NULL OR ${table.email} IS NOT NULL`,
    ),
  ],
);
