import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildConfig } from "payload";
import { Users } from "@/modules/auth/collections/Users";
import { Programs } from "@/modules/program/collections/Programs";

const dirname = path.dirname(fileURLToPath(import.meta.url));

function requiredEnvironmentVariable(name: "DATABASE_URL" | "PAYLOAD_SECRET") {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

export default buildConfig({
  admin: {
    user: Users.slug,
  },
  collections: [Users, Programs],
  db: postgresAdapter({
    pool: {
      connectionString: requiredEnvironmentVariable("DATABASE_URL"),
    },
    migrationDir: path.resolve(dirname, "migrations"),
    push: false,
  }),
  editor: lexicalEditor(),
  graphQL: {
    disable: true,
  },
  secret: requiredEnvironmentVariable("PAYLOAD_SECRET"),
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
});
