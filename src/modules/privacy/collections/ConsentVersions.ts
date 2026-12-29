import { ValidationError, type Access, type CollectionConfig } from "payload";

const authenticatedAdmin: Access = ({ req: { user } }) => Boolean(user);

export const ConsentVersions: CollectionConfig = {
  slug: "consent-versions",
  admin: {
    group: "Privasi",
    useAsTitle: "version",
    defaultColumns: ["version", "status", "createdAt"],
  },
  access: {
    // Keep the collection route visible in Payload; data operations remain guarded below.
    admin: () => true,
    create: authenticatedAdmin,
    read: ({ req: { user } }) =>
      user
        ? true
        : {
            status: {
              equals: "active",
            },
          },
    update: authenticatedAdmin,
    delete: () => false,
  },
  fields: [
    {
      name: "version",
      type: "text",
      required: true,
      unique: true,
      label: "Versi",
      admin: {
        description: "Gunakan identitas baru setiap kali isi atau cakupan persetujuan berubah.",
      },
    },
    {
      name: "content",
      type: "textarea",
      required: true,
      label: "Teks Persetujuan",
      admin: {
        description: "Untuk form pendaftaran program, jelaskan pengumpulan nama anak dan asal sekolah/daerah, tujuannya, masa retensi, serta persetujuan orang tua/wali. Buat versi baru bila isi atau cakupannya berubah.",
      },
    },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "draft",
      label: "Status",
      options: [
        { label: "Draft", value: "draft" },
        { label: "Aktif", value: "active" },
        { label: "Tidak aktif", value: "inactive" },
      ],
    },
  ],
  hooks: {
    beforeChange: [
      ({ data, operation, originalDoc, req }) => {
        if (
          operation === "update" &&
          originalDoc &&
          originalDoc.status !== "draft" &&
          ((data.version !== undefined && data.version !== originalDoc.version) ||
            (data.content !== undefined && data.content !== originalDoc.content))
        ) {
          throw new ValidationError({
            errors: [
              {
                path: "content",
                message: "Versi persetujuan yang sudah dibuat tidak dapat diubah. Buat versi baru.",
              },
            ],
            req,
          });
        }

        return data;
      },
    ],
    afterChange: [
      async ({ doc, req }) => {
        if (doc.status !== "active") {
          return doc;
        }

        const activeVersions = await req.payload.find({
          collection: "consent-versions",
          depth: 0,
          limit: 1000,
          overrideAccess: true,
          req,
          where: {
            status: {
              equals: "active",
            },
          },
        });

        await Promise.all(
          activeVersions.docs
            .filter((version) => version.id !== doc.id)
            .map((version) =>
              req.payload.update({
                collection: "consent-versions",
                data: { status: "inactive" },
                id: version.id,
                overrideAccess: true,
                req,
              }),
            ),
        );

        return doc;
      },
    ],
  },
};
