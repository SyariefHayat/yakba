import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildConfig } from "payload";
import { Users } from "@/modules/auth/collections/Users";
import { Media } from "@/modules/cms/collections/Media";
import { ConsentVersions } from "@/modules/privacy/collections/ConsentVersions";
import { PrivacySettings } from "@/modules/privacy/globals/PrivacySettings";
import { Programs } from "@/modules/program/collections/Programs";
import { Products } from "@/modules/category/collections/Products";
import { SiteSettings } from "@/modules/settings/globals/SiteSettings";
import { TermsSettings } from "@/modules/cms/globals/TermsSettings";
import { s3Storage } from "@payloadcms/storage-s3";

const dirname = path.dirname(fileURLToPath(import.meta.url));

function requiredEnvironmentVariable(name: "DATABASE_URL" | "PAYLOAD_SECRET") {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

const storageBucket = process.env.SUPABASE_STORAGE_BUCKET;
const storageAccessKeyId = process.env.SUPABASE_STORAGE_ACCESS_KEY_ID;
const storageSecretAccessKey = process.env.SUPABASE_STORAGE_SECRET_ACCESS_KEY;
const storageEndpoint = process.env.SUPABASE_STORAGE_ENDPOINT;
const storageRegion = process.env.SUPABASE_STORAGE_REGION;
const storageValues = [
  storageBucket,
  storageAccessKeyId,
  storageSecretAccessKey,
  storageEndpoint,
  storageRegion,
];
const storageConfigured = storageValues.every(Boolean);

if (storageValues.some(Boolean) && !storageConfigured) {
  throw new Error(
    "Supabase Storage requires SUPABASE_STORAGE_BUCKET, SUPABASE_STORAGE_ACCESS_KEY_ID, SUPABASE_STORAGE_SECRET_ACCESS_KEY, SUPABASE_STORAGE_ENDPOINT, and SUPABASE_STORAGE_REGION.",
  );
}

export default buildConfig({
  admin: {
    user: Users.slug,
    components: {
      afterDashboard: [
        "/src/modules/lead/admin/LeadAdminDashboardCard#LeadAdminDashboardCard",
        "/src/modules/category/admin/ProductReviewDashboardCard#ProductReviewDashboardCard",
      ],
      afterNavLinks: [
        "/src/modules/lead/admin/LeadAdminNavLink#LeadAdminNavLink",
        "/src/modules/category/admin/ProductReviewAdminNavLink#ProductReviewAdminNavLink",
      ],
      views: {
        productReviews: {
          Component: "/src/modules/category/admin/ProductReviewAdminView#ProductReviewAdminView",
          exact: true,
          path: "/product-reviews",
        },
        leadManagement: {
          Component: "/src/modules/lead/admin/LeadAdminView#LeadAdminView",
          exact: true,
          path: "/leads",
        },
      },
    },
  },
  collections: [Users, Media, ConsentVersions, Programs, Products],
  db: postgresAdapter({
    pool: {
      connectionString: requiredEnvironmentVariable("DATABASE_URL"),
      max: 2,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 10_000,
      allowExitOnIdle: true,
    },
    migrationDir: path.resolve(dirname, "migrations"),
    push: false,
  }),
  editor: lexicalEditor(),
  graphQL: {
    disable: true,
  },
  globals: [PrivacySettings, SiteSettings, TermsSettings],
  secret: requiredEnvironmentVariable("PAYLOAD_SECRET"),
  plugins: [
    s3Storage({
      enabled: storageConfigured,
      collections: {
        media: true,
      },
      bucket: storageBucket ?? "payload-media",
      config: {
        credentials: {
          accessKeyId: storageAccessKeyId ?? "",
          secretAccessKey: storageSecretAccessKey ?? "",
        },
        endpoint: storageEndpoint,
        forcePathStyle: true,
        region: storageRegion ?? "",
      },
    }),
  ],
  upload: {
    limits: {
      fileSize: 4 * 1024 * 1024,
    },
  },
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
});
