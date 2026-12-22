import type { CollectionConfig } from "payload";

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
