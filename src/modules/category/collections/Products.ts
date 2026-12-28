import { revalidateTag } from "next/cache";
import type { Access, CollectionConfig } from "payload";
import { deleteOrphanedMedia } from "@/modules/cms/services/deleteOrphanedMedia";

const authenticatedAdmin: Access = ({ req: { user } }) => Boolean(user);

const readPublicProducts: Access = ({ req: { user } }) => {
  if (user) {
    return true;
  }

  return {
    status: {
      equals: "active",
    },
  };
};

export const Products: CollectionConfig = {
  slug: "products",
  admin: {
    group: "Konten",
    useAsTitle: "name",
    defaultColumns: ["name", "price_amount", "status", "sort_order", "updatedAt"],
  },
  access: {
    admin: ({ req: { user } }) => Boolean(user),
    create: authenticatedAdmin,
    delete: authenticatedAdmin,
    read: readPublicProducts,
    update: authenticatedAdmin,
  },
  hooks: {
    afterChange: [
      () => {
        revalidateTag("products", { expire: 0 });
      },
    ],
    afterDelete: [
      async ({ doc, req }) => {
        await deleteOrphanedMedia(req, doc.image);
        revalidateTag("products", { expire: 0 });
      },
    ],
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
      label: "Nama Produk",
    },
    {
      name: "description",
      type: "textarea",
      label: "Deskripsi",
    },
    {
      name: "price_amount",
      type: "number",
      required: true,
      min: 0,
      label: "Harga (Rupiah)",
      admin: {
        components: {
          Field: "/src/modules/cms/components/RupiahPriceField#RupiahPriceField",
        },
        description: "Masukkan nominal Rupiah, misalnya 216.000. Nilai disimpan sebagai angka penuh.",
      },
    },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
      label: "Gambar Produk",
    },
    {
      name: "sort_order",
      type: "number",
      defaultValue: 0,
      label: "Urutan Tampil",
    },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "active",
      label: "Status",
      options: [
        { label: "Aktif", value: "active" },
        { label: "Nonaktif", value: "inactive" },
      ],
    },
  ],
};
