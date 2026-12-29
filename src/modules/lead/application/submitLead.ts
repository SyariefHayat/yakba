import { and, eq } from "drizzle-orm";
import { getLeadDatabase } from "@/modules/lead/infrastructure/database";
import { leads } from "@/modules/lead/infrastructure/schema";

export type CreateLeadInput = {
  targetType: "program" | "product";
  clientUUID: string;
  name: string;
  childName: string | null;
  childOrigin: string | null;
  whatsapp: string | null;
  email: string | null;
  targetID: string;
  targetName: string;
  sourcePage: string;
  managingUnit: "yakba" | "qfa";
  consentVersion: string;
  consentedAt: Date;
};

export async function createLead(input: CreateLeadInput) {
  const database = getLeadDatabase();
  await database.insert(leads).values(input).onConflictDoNothing({
    target: leads.clientUUID,
  });

  return database.query.leads.findFirst({
    where: and(eq(leads.clientUUID, input.clientUUID)),
    columns: { id: true },
  });
}
