import type { Access, CollectionConfig } from "payload";

const authenticatedAdmin: Access = ({ req: { user } }) => Boolean(user);

const readPublicPrograms: Access = ({ req: { user } }) => {
  if (user) {
    return true;
  }

  return {
    status: {
      equals: "active",
    },
  };
};

function slugFromName(name: string) {
  return name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const Programs: CollectionConfig = {
  slug: "programs",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "managing_unit", "status", "sort_order", "updatedAt"],
    group: "Konten",
  },
  access: {
    admin: ({ req: { user } }) => Boolean(user),
    create: authenticatedAdmin,
    read: readPublicPrograms,
    update: authenticatedAdmin,
    delete: authenticatedAdmin,
  },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (!data) {
          return data;
        }

        if (typeof data.name === "string" && (!data.slug || data.slug.trim() === "")) {
          return {
            ...data,
            slug: slugFromName(data.name),
          };
        }

        return data;
      },
    ],
    beforeChange: [
      ({ data, originalDoc }) => {
        const hasPriceAmount = Object.prototype.hasOwnProperty.call(data, "price_amount");
        const hasPriceLabel = Object.prototype.hasOwnProperty.call(data, "price_label");

        const priceAmount = hasPriceAmount ? data.price_amount : originalDoc?.price_amount;
        const priceLabel = hasPriceLabel ? data.price_label : originalDoc?.price_label;

        if (hasPriceLabel && typeof priceLabel === "string" && priceLabel.trim() && !hasPriceAmount) {
          return {
            ...data,
            price_amount: null,
            price_label: priceLabel.trim(),
          };
        }

        if (priceAmount !== null && priceAmount !== undefined) {
          return {
            ...data,
            price_amount: priceAmount,
            price_label: null,
          };
        }

        return {
          ...data,
          price_amount: null,
          price_label:
            typeof priceLabel === "string" && priceLabel.trim() ? priceLabel.trim() : "Hubungi kami",
        };
      },
    ],
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
      label: "Nama Program",
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
      label: "Slug",
      admin: {
        position: "sidebar",
        description: "Identitas URL yang unik. Otomatis dibuat dari nama jika dikosongkan.",
      },
    },
    {
      name: "summary",
      type: "textarea",
      required: true,
      label: "Ringkasan",
    },
    {
      name: "description",
      type: "textarea",
      required: true,
      label: "Deskripsi",
    },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
      label: "Gambar Program",
      admin: {
        description: "Gambar utama yang digunakan pada kartu dan halaman detail Program.",
      },
    },
    {
      name: "price_amount",
      type: "number",
      min: 0,
      label: "Harga (Rupiah)",
      admin: {
        description: "Isi harga numerik atau gunakan label harga di bawah.",
      },
    },
    {
      name: "price_label",
      type: "text",
      label: "Label Harga",
      defaultValue: "Hubungi kami",
      admin: {
        condition: (_, siblingData) => siblingData.price_amount === null || siblingData.price_amount === undefined,
        description: "Ditampilkan jika harga numerik belum ditetapkan.",
      },
    },
    {
      name: "managing_unit",
      type: "select",
      required: true,
      defaultValue: "yakba",
      label: "Unit Pengelola",
      options: [
        { label: "YAKBA", value: "yakba" },
        { label: "Qur'an Fun Academy", value: "qfa" },
      ],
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
