import "./globals.css";
import type { Metadata } from "next";
import { Baloo_2, Nunito } from "next/font/google";
import NotFoundContent from "@/components/modules/not-found/NotFoundContent";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const baloo = Baloo_2({
  variable: "--font-baloo-2",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "404 - Halaman Tidak Ditemukan | YAKBA Learning Center",
  description:
    "Halaman yang Anda cari tidak ditemukan. Kembali ke beranda YAKBA Learning Center.",
};

export default function GlobalNotFound() {
  return (
    <html
      lang="id"
      className={`${nunito.variable} ${baloo.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#FFD502] font-sans text-[#121212]">
        <NotFoundContent fullScreen />
      </body>
    </html>
  );
}
