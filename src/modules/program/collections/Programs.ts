import { ValidationError, type Access, type CollectionConfig } from "payload";
import { revalidateTag } from "next/cache";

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

function relationID(value: unknown): number | string | null {
  if (typeof value === "number" || typeof value === "string") {
    return value;
  }

  if (value && typeof value === "object" && "id" in value) {
    const id = value.id;
    return typeof id === "number" || typeof id === "string" ? id : null;
  }

  return null;
}

function sameID(left: number | string, right: number | string) {
  return String(left) === String(right);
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
      ({ data, originalDoc, req }) => {
        const hasPriceAmount = Object.prototype.hasOwnProperty.call(data, "price_amount");
        const hasPriceLabel = Object.prototype.hasOwnProperty.call(data, "price_label");
        const hasGallery = Object.prototype.hasOwnProperty.call(data, "gallery");
        const hasThumbnail = Object.prototype.hasOwnProperty.call(data, "thumbnail");

        const priceAmount = hasPriceAmount ? data.price_amount : originalDoc?.price_amount;
        const priceLabel = hasPriceLabel ? data.price_label : originalDoc?.price_label;
        const galleryValue = hasGallery ? data.gallery : originalDoc?.gallery;
        const gallery = Array.isArray(galleryValue) ? galleryValue : [];
        const galleryIDs = gallery.map(relationID).filter((id): id is number | string => id !== null);
        const thumbnailValue = hasThumbnail ? data.thumbnail : originalDoc?.thumbnail;
        const thumbnailID = relationID(thumbnailValue);

        if (galleryIDs.length === 0 && thumbnailID !== null) {
          throw new ValidationError({
            errors: [
              {
                path: "thumbnail",
                label: "Thumbnail",
                message: "Thumbnail harus dipilih dari galeri gambar Program.",
              },
            ],
            req,
          });
        }

        if (thumbnailID !== null && !galleryIDs.some((id) => sameID(id, thumbnailID))) {
          throw new ValidationError({
            errors: [
              {
                path: "thumbnail",
                label: "Thumbnail",
                message: "Thumbnail harus merupakan salah satu gambar di galeri Program.",
              },
            ],
            req,
          });
        }

        const selectedThumbnail = galleryIDs.length === 0 ? null : (thumbnailID ?? galleryIDs[0]);

        if (hasPriceLabel && typeof priceLabel === "string" && priceLabel.trim() && !hasPriceAmount) {
          return {
            ...data,
            price_amount: null,
            price_label: priceLabel.trim(),
            thumbnail: selectedThumbnail,
          };
        }

        if (priceAmount !== null && priceAmount !== undefined) {
          return {
            ...data,
            price_amount: priceAmount,
            price_label: null,
            thumbnail: selectedThumbnail,
          };
        }

        return {
          ...data,
          price_amount: null,
          price_label:
            typeof priceLabel === "string" && priceLabel.trim() ? priceLabel.trim() : "Hubungi kami",
          thumbnail: selectedThumbnail,
        };
      },
    ],
    afterChange: [
      () => {
        revalidateTag("programs", { expire: 0 });
      },
    ],
    afterDelete: [
      () => {
        revalidateTag("programs", { expire: 0 });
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
      name: "gallery",
      type: "upload",
      relationTo: "media",
      hasMany: true,
      label: "Galeri Gambar Program",
      admin: {
        isSortable: true,
        description: "Tambahkan dan urutkan beberapa gambar untuk halaman Program.",
      },
    },
    {
      name: "thumbnail",
      type: "upload",
      relationTo: "media",
      label: "Thumbnail Program",
      admin: {
        description: "Pilih satu gambar dari galeri di atas. Jika belum dipilih, gambar pertama menjadi thumbnail.",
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
