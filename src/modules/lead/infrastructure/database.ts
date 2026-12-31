import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

type LeadDatabase = NodePgDatabase<typeof schema>;

const globalForLeadDatabase = globalThis as typeof globalThis & {
  leadDatabase?: LeadDatabase;
  leadPool?: Pool;
};

export function getLeadDatabase() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("DATABASE_URL is required for the Lead module.");
  }

  if (!globalForLeadDatabase.leadPool) {
    globalForLeadDatabase.leadPool = new Pool({
      connectionString,
      connectionTimeoutMillis: 5_000,
      idleTimeoutMillis: 10_000,
      max: 2,
      allowExitOnIdle: true,
    });
  }

  globalForLeadDatabase.leadDatabase ??= drizzle({
    client: globalForLeadDatabase.leadPool,
    schema,
  });

  return globalForLeadDatabase.leadDatabase;
}
