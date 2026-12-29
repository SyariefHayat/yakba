import { revalidateTag } from "next/cache";
import { ValidationError, type Access, type CollectionConfig } from "payload";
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

function slugFromName(name: string) {
  return name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function relationID(value: unknown): number | string | null {
  if (typeof value === "number" || typeof value === "string") return value;
  if (!isRecord(value) || !("id" in value)) return null;
  return typeof value.id === "number" || typeof value.id === "string" ? value.id : null;
}

export const Products: CollectionConfig = {
  slug: "products",
  admin: {
    group: "Konten",
    useAsTitle: "name",
    defaultColumns: ["name", "product_type", "price_amount", "stock_available", "sold_count", "status"],
  },
  access: {
    admin: ({ req: { user } }) => Boolean(user),
    create: authenticatedAdmin,
    delete: authenticatedAdmin,
    read: readPublicProducts,
    update: authenticatedAdmin,
  },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (!data || typeof data.name !== "string") return data;
        if (typeof data.slug === "string" && data.slug.trim()) return data;

        return { ...data, slug: slugFromName(data.name) };
      },
    ],
    beforeChange: [
      ({ data, originalDoc, req }) => {
        const productType = data.product_type ?? originalDoc?.product_type ?? "physical";
        const stockAvailable = Object.hasOwn(data, "stock_available")
          ? data.stock_available
          : originalDoc?.stock_available ?? (productType === "physical" ? 0 : null);
        const soldCount = Object.hasOwn(data, "sold_count")
          ? data.sold_count
          : originalDoc?.sold_count ?? 0;
        const reviews = Object.hasOwn(data, "reviews")
          ? data.reviews
          : originalDoc?.reviews ?? [];
        const galleryValue = Object.hasOwn(data, "gallery")
          ? data.gallery
          : originalDoc?.gallery;
        const gallery = Array.isArray(galleryValue) ? galleryValue : [];
        const galleryIDs = gallery
          .map(relationID)
          .filter((id): id is number | string => id !== null);
        const thumbnailValue = Object.hasOwn(data, "thumbnail")
          ? data.thumbnail
          : originalDoc?.thumbnail;
        const thumbnailID = relationID(thumbnailValue);
        const errors = [];

        if (productType !== "physical" && productType !== "digital") {
          errors.push({
            path: "product_type",
            label: "Jenis Produk",
            message: "Jenis produk harus fisik atau digital.",
          });
        }

        const missingPhysicalStock =
          productType === "physical" && (stockAvailable === null || stockAvailable === undefined);
        const invalidStock =
          stockAvailable !== null &&
          stockAvailable !== undefined &&
          (typeof stockAvailable !== "number" || !Number.isInteger(stockAvailable) || stockAvailable < 0);
        if (missingPhysicalStock || invalidStock) {
          errors.push({
            path: "stock_available",
            label: "Stok Tersedia",
            message: "Stok produk fisik wajib berupa bilangan bulat dan tidak boleh negatif.",
          });
        }

        if (typeof soldCount !== "number" || !Number.isInteger(soldCount) || soldCount < 0) {
          errors.push({
            path: "sold_count",
            label: "Jumlah Terjual",
            message: "Jumlah terjual harus berupa bilangan bulat dan tidak boleh negatif.",
          });
        }

        if (Array.isArray(reviews)) {
          reviews.forEach((review, index) => {
            if (
              !isRecord(review) ||
              typeof review.rating !== "number" ||
              !Number.isInteger(review.rating) ||
              review.rating < 1 ||
              review.rating > 5
            ) {
              errors.push({
                path: `reviews.${index}.rating`,
                label: "Bintang",
                message: "Nilai ulasan harus berupa bilangan bulat 1 sampai 5.",
              });
            }
          });
        }

        if (galleryIDs.length === 0 && thumbnailID !== null) {
          errors.push({
            path: "thumbnail",
            label: "Thumbnail",
            message: "Thumbnail harus dipilih dari galeri gambar produk.",
          });
        } else if (
          thumbnailID !== null &&
          !galleryIDs.some((id) => String(id) === String(thumbnailID))
        ) {
          errors.push({
            path: "thumbnail",
            label: "Thumbnail",
            message: "Thumbnail harus merupakan salah satu gambar di galeri produk.",
          });
        }

        if (errors.length > 0) {
          throw new ValidationError({ errors, req });
        }

        return {
          ...data,
          thumbnail: galleryIDs.length > 0 ? (thumbnailID ?? galleryIDs[0]) : null,
        };
      },
    ],
    afterRead: [
      ({ context, doc, req }) => {
        if (
          req.user ||
          context.includeUnpublishedReviews === true ||
          !Array.isArray(doc.reviews)
        ) return doc;

        return {
          ...doc,
          reviews: doc.reviews.filter(
            (review: { status?: string }) => review.status === "active",
          ),
        };
      },
    ],
    afterChange: [
      () => {
        revalidateTag("products", { expire: 0 });
      },
    ],
    afterDelete: [
      async ({ doc, req }) => {
        await deleteOrphanedMedia(req, [doc.image, doc.gallery, doc.thumbnail]);
        revalidateTag("products", { expire: 0 });
      },
    ],
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Detail Produk",
          fields: [
            { name: "name", type: "text", required: true, label: "Nama Produk" },
            {
              name: "slug",
              type: "text",
              required: true,
              unique: true,
              index: true,
              label: "Slug URL",
              admin: { description: "Dibuat otomatis dari nama jika dikosongkan." },
            },
            {
              name: "product_type",
              type: "select",
              required: true,
              defaultValue: "physical",
              label: "Jenis Produk",
              options: [
                { label: "Fisik", value: "physical" },
                { label: "Digital", value: "digital" },
              ],
            },
            {
              name: "categories",
              type: "text",
              hasMany: true,
              label: "Kategori Produk",
              admin: {
                placeholder: "Ketik kategori, lalu tekan Enter",
                description: "Pilih kategori yang ada atau tambahkan kategori baru.",
              },
            },
            {
              name: "summary",
              type: "textarea",
              required: true,
              label: "Ringkasan Produk",
              admin: { description: "Ditampilkan pada kartu katalog produk." },
            },
            {
              name: "product_detail",
              type: "text",
              required: true,
              maxLength: 160,
              label: "Detail Produk",
              admin: { placeholder: "Contoh: Buku" },
            },
            {
              name: "description",
              type: "textarea",
              label: "Deskripsi Produk",
              admin: { description: "Ditampilkan pada halaman detail produk." },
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
                description: "Masukkan nominal Rupiah, misalnya 35.000. Nilai disimpan sebagai angka penuh.",
              },
            },
            {
              name: "gallery",
              type: "upload",
              relationTo: "media",
              hasMany: true,
              label: "Galeri Produk",
              admin: { isSortable: true, description: "Gambar pertama menjadi gambar utama." },
            },
            {
              name: "thumbnail",
              type: "upload",
              relationTo: "media",
              label: "Thumbnail",
              admin: {
                description: "Pilih satu gambar dari galeri. Jika kosong, gambar pertama dipakai.",
              },
            },
            {
              name: "image",
              type: "upload",
              relationTo: "media",
              label: "Gambar Produk Lama",
              admin: {
                hidden: true,
                description: "Field kompatibilitas untuk gambar produk yang sudah tersimpan.",
              },
            },
          ],
        },
        {
          label: "Stok dan Publikasi",
          fields: [
            {
              name: "sold_count",
              type: "number",
              required: true,
              min: 0,
              defaultValue: 0,
              label: "Terjual",
              admin: { description: "Diperbarui manual; sistem tidak menghitung transaksi otomatis." },
            },
            {
              name: "stock_available",
              type: "number",
              min: 0,
              label: "Stok Tersedia",
              admin: {
                condition: (_, siblingData) => siblingData.product_type === "physical",
                description: "Wajib untuk produk fisik. Produk digital boleh tanpa batas stok.",
              },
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
        },
        {
          label: "Ulasan",
          fields: [
            {
              name: "reviews",
              type: "array",
              label: "Ulasan Produk",
              labels: { singular: "Ulasan", plural: "Ulasan" },
              admin: {
                initCollapsed: true,
                description: "Ulasan dari pengunjung masuk sebagai draft/menunggu moderasi. Tinjau isi dan persetujuan publikasi sebelum mengaktifkannya.",
              },
              fields: [
                {
                  name: "reviewer_name",
                  type: "text",
                  required: true,
                  maxLength: 80,
                  label: "Nama Tampilan",
                },
                {
                  name: "rating",
                  type: "number",
                  required: true,
                  min: 1,
                  max: 5,
                  label: "Bintang",
                },
                { name: "title", type: "text", required: true, maxLength: 120, label: "Judul Ulasan" },
                { name: "comment", type: "textarea", required: true, maxLength: 2000, label: "Komentar" },
                {
                  name: "review_date",
                  type: "date",
                  required: true,
                  label: "Tanggal Ulasan",
                },
                {
                  name: "publication_consent",
                  type: "checkbox",
                  required: true,
                  label: "Pengunjung menyetujui nama dan ulasan dipublikasikan",
                },
                {
                  name: "status",
                  type: "select",
                  required: true,
                  defaultValue: "draft",
                  label: "Status Ulasan",
                  options: [
                    { label: "Menunggu Moderasi", value: "draft" },
                    { label: "Aktif", value: "active" },
                    { label: "Nonaktif", value: "inactive" },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
