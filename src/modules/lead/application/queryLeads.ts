import { and, count, desc, eq, gte, ilike, lt, type SQL } from "drizzle-orm";
import { getLeadDatabase } from "@/modules/lead/infrastructure/database";
import { leads } from "@/modules/lead/infrastructure/schema";

export type LeadFilters = {
  from?: Date;
  toExclusive?: Date;
  name?: string;
  targetName?: string;
  targetType?: "program" | "product";
};
export type LeadRecord = typeof leads.$inferSelect;

function buildWhere(filters: LeadFilters): SQL | undefined {
  const conditions: SQL[] = [];

  if (filters.from) conditions.push(gte(leads.createdAt, filters.from));
  if (filters.toExclusive) conditions.push(lt(leads.createdAt, filters.toExclusive));
  if (filters.name) conditions.push(ilike(leads.name, `%${filters.name}%`));
  if (filters.targetName) conditions.push(ilike(leads.targetName, `%${filters.targetName}%`));
  if (filters.targetType) conditions.push(eq(leads.targetType, filters.targetType));

  return conditions.length ? and(...conditions) : undefined;
}

export async function queryLeads(filters: LeadFilters, page: number, pageSize: number) {
  const database = getLeadDatabase();
  const where = buildWhere(filters);
  const [rows, totalRows] = await Promise.all([
    database.select().from(leads).where(where).orderBy(desc(leads.createdAt)).limit(pageSize).offset((page - 1) * pageSize),
    database.select({ count: count() }).from(leads).where(where),
  ]);

  return { rows, total: totalRows[0]?.count ?? 0 };
}

export async function exportLeads(filters: LeadFilters) {
  const database = getLeadDatabase();
  const where = buildWhere(filters);
  const pageSize = 1000;
  const rows = [];

  for (let offset = 0; ; offset += pageSize) {
    const page = await database
      .select()
      .from(leads)
      .where(where)
      .orderBy(desc(leads.createdAt))
      .limit(pageSize)
      .offset(offset);
    rows.push(...page);
    if (page.length < pageSize) break;
  }

  return rows;
}

export async function deleteLeadByID(id: number) {
  const database = getLeadDatabase();
  const deleted = await database.delete(leads).where(eq(leads.id, id)).returning({ id: leads.id });
  return deleted.length > 0;
}
