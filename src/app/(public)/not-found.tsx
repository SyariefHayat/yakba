import type { Metadata } from "next";
import NotFoundContent from "@/components/modules/not-found/NotFoundContent";

export const metadata: Metadata = {
  title: "404 - Halaman Tidak Ditemukan | YAKBA Learning Center",
  description:
    "Halaman yang Anda cari tidak ditemukan. Kembali ke beranda YAKBA Learning Center.",
};

export default function NotFound() {
  return <NotFoundContent />;
}
