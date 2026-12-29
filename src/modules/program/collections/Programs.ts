import { ValidationError, type Access, type CollectionConfig } from "payload";
import { revalidateTag } from "next/cache";
import { deleteOrphanedMedia } from "@/modules/cms/services/deleteOrphanedMedia";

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
        const hasCapacityTotal = Object.prototype.hasOwnProperty.call(data, "capacity_total");
        const hasEnrolledCount = Object.prototype.hasOwnProperty.call(data, "enrolled_count");

        const capacityTotal = hasCapacityTotal
          ? data.capacity_total
          : originalDoc?.capacity_total ?? null;
        const enrolledCount = hasEnrolledCount
          ? data.enrolled_count
          : originalDoc?.enrolled_count ?? 0;
        const capacityErrors = [];

        if (capacityTotal !== null && capacityTotal !== undefined && (!Number.isInteger(capacityTotal) || capacityTotal < 1)) {
          capacityErrors.push({
            path: "capacity_total",
            label: "Kapasitas Kelas",
            message: "Kapasitas harus berupa bilangan bulat minimal 1.",
          });
        }

        if (!Number.isInteger(enrolledCount) || enrolledCount < 0) {
          capacityErrors.push({
            path: "enrolled_count",
            label: "Peserta Terkonfirmasi",
            message: "Jumlah peserta terkonfirmasi harus berupa bilangan bulat dan tidak boleh negatif.",
          });
        } else if (typeof capacityTotal === "number" && enrolledCount > capacityTotal) {
          capacityErrors.push({
            path: "enrolled_count",
            label: "Peserta Terkonfirmasi",
            message: "Jumlah peserta terkonfirmasi tidak boleh melebihi kapasitas kelas.",
          });
        }

        if (capacityErrors.length > 0) {
          throw new ValidationError({ errors: capacityErrors, req });
        }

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
      async ({ doc, req }) => {
        await deleteOrphanedMedia(req, [doc.gallery, doc.thumbnail]);
        revalidateTag("programs", { expire: 0 });
      },
    ],
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Detail Program",
          fields: [
            {
              name: "name",
              type: "text",
              required: true,
              label: "Nama Program",
              admin: { placeholder: "Contoh: Reguler" },
            },
            {
              name: "slug",
              type: "text",
              required: true,
              unique: true,
              index: true,
              label: "Slug URL",
              admin: {
                description: "Identitas URL unik. Otomatis dibuat dari nama jika dikosongkan.",
              },
            },
            {
              name: "managing_unit",
              type: "select",
              required: true,
              defaultValue: "yakba",
              label: "Pengelola",
              options: [
                { label: "Yakba Learning Center", value: "yakba" },
                { label: "Qur'an Fun Academy", value: "qfa" },
              ],
            },
            {
              name: "categories",
              type: "text",
              hasMany: true,
              label: "Kategori Program",
              admin: {
                placeholder: "Ketik kategori, lalu tekan Enter",
                description: "Pilih kategori yang ada atau ketik kategori baru, lalu tekan Enter. Bisa menambahkan beberapa kategori.",
              },
            },
            {
              name: "summary",
              type: "textarea",
              required: true,
              label: "Ringkasan Program",
              admin: { description: "Ditampilkan pada kartu program." },
            },
            {
              name: "description",
              type: "textarea",
              required: true,
              label: "Deskripsi",
            },
            {
              name: "learning_outcomes",
              type: "array",
              label: "Apa yang dipelajari",
              labels: { singular: "Butir materi", plural: "Butir materi" },
              admin: { initCollapsed: true },
              fields: [
                { name: "item", type: "text", required: true, label: "Materi" },
              ],
            },
            {
              name: "teaching_methods",
              type: "array",
              label: "Metode Pembelajaran",
              labels: { singular: "Metode", plural: "Metode" },
              admin: { initCollapsed: true },
              fields: [
                { name: "item", type: "textarea", required: true, label: "Metode" },
              ],
            },
            {
              name: "class_schedule",
              type: "array",
              label: "Jadwal Kelas",
              labels: { singular: "Jadwal", plural: "Jadwal" },
              admin: { initCollapsed: true },
              fields: [
                { name: "day", type: "text", required: true, label: "Hari" },
                { name: "time", type: "text", required: true, label: "Waktu" },
                { name: "subject", type: "text", required: true, label: "Mata Pelajaran" },
              ],
            },
            {
              type: "collapsible",
              label: "Biaya Belajar",
              admin: { initCollapsed: false },
              fields: [
                {
                  name: "price_amount",
                  type: "number",
                  min: 0,
                  label: "Biaya (Rupiah)",
                  admin: {
                    components: {
                      Field: "/src/modules/cms/components/RupiahPriceField#RupiahPriceField",
                    },
                    description: "Masukkan nominal Rupiah, misalnya 216.000. Nilai disimpan sebagai angka penuh.",
                  },
                },
                {
                  name: "price_period",
                  type: "text",
                  label: "Periode Biaya",
                  defaultValue: "/ bulan",
                  admin: {
                    condition: (_, siblingData) => siblingData.price_amount !== null && siblingData.price_amount !== undefined,
                    placeholder: "Contoh: / bulan",
                  },
                },
                {
                  name: "price_detail",
                  type: "textarea",
                  label: "Keterangan Biaya",
                  admin: { placeholder: "Contoh: Belajar 3 kali seminggu, maksimal 8 siswa per kelas." },
                },
                {
                  name: "price_label",
                  type: "text",
                  label: "Label Biaya",
                  defaultValue: "Hubungi kami",
                  admin: {
                    condition: (_, siblingData) => siblingData.price_amount === null || siblingData.price_amount === undefined,
                    description: "Ditampilkan jika biaya numerik belum ditetapkan.",
                  },
                },
              ],
            },
          ],
        },
        {
          label: "Media",
          fields: [
            {
              name: "gallery",
              type: "upload",
              relationTo: "media",
              hasMany: true,
              label: "Gambar Program",
              admin: {
                isSortable: true,
                description: "Unggah dan urutkan satu atau beberapa gambar Program.",
              },
            },
            {
              name: "thumbnail",
              type: "upload",
              relationTo: "media",
              label: "Thumbnail",
              admin: {
                description: "Pilih satu gambar dari galeri. Jika kosong, gambar pertama digunakan sebagai thumbnail.",
              },
            },
          ],
        },
        {
          label: "Publikasi",
          fields: [
            {
              name: "sort_order",
              type: "number",
              defaultValue: 0,
              label: "Urutan Tampil",
            },
            {
              name: "capacity_total",
              type: "number",
              min: 1,
              label: "Kapasitas Kelas",
              admin: {
                description: "Kapasitas maksimal kelas sebagai jumlah kursi. Kosongkan jika belum ditetapkan.",
              },
            },
            {
              name: "enrolled_count",
              type: "number",
              required: true,
              min: 0,
              defaultValue: 0,
              label: "Peserta Terkonfirmasi",
              admin: {
                description: "Isi jumlah peserta yang sudah dikonfirmasi. Jumlah Lead tidak dihitung otomatis sebagai peserta.",
              },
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
        },
      ],
    },
  ],
};
