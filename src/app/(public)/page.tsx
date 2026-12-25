import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/modules/home/PlaceholderPage";

export const metadata: Metadata = { title: "Beranda | YAKBA Learning Center" };

export default function HomePage() {
  return (
    <PlaceholderPage
      title="Beranda"
      description="Halaman utama YAKBA Learning Center sedang disiapkan."
      showHomeLink={false}
    />
  );
}
