import { createHash } from "node:crypto";
import { ValidationError, type CollectionConfig } from "payload";

export const Media: CollectionConfig = {
  slug: "media",
  access: {
    admin: ({ req: { user } }) => Boolean(user),
    create: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
    read: () => true,
    update: ({ req: { user } }) => Boolean(user),
  },
  admin: {
    group: "Konten",
    useAsTitle: "alt",
    defaultColumns: ["alt", "filename", "updatedAt"],
  },
  hooks: {
    beforeChange: [
      async ({ data, originalDoc, operation, req }) => {
        const file = req.file;

        if (!file?.data) {
          return data;
        }

        const contentHash = createHash("sha256").update(file.data).digest("hex");
        const duplicate = await req.payload.find({
          collection: "media",
          depth: 0,
          limit: 1,
          overrideAccess: true,
          where: {
            content_hash: { equals: contentHash },
          },
        });
        const duplicateID = duplicate.docs[0]?.id;

        if (duplicateID !== undefined && (operation === "create" || String(duplicateID) !== String(originalDoc?.id))) {
          throw new ValidationError({
            errors: [
              {
                path: "file",
                label: "File",
                message: "File identik sudah ada di Media. Gunakan Media yang sudah tersedia agar file tidak diunggah ulang.",
              },
            ],
            req,
          });
        }

        return {
          ...data,
          content_hash: contentHash,
        };
      },
    ],
  },
  fields: [
    {
      name: "alt",
      type: "text",
      required: true,
      label: "Teks alternatif",
      admin: {
        description: "Deskripsi singkat gambar untuk aksesibilitas.",
      },
    },
    {
      name: "content_hash",
      type: "text",
      unique: true,
      index: true,
      admin: {
        hidden: true,
      },
    },
  ],
  upload: {
    mimeTypes: ["image/*"],
    imageSizes: [
      {
        name: "programCard",
        width: 640,
        height: 400,
        fit: "cover",
      },
      {
        name: "thumbnail",
        width: 320,
        height: 200,
        fit: "cover",
      },
    ],
    adminThumbnail: "thumbnail",
  },
};
