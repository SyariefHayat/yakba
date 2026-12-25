import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/modules/home/PlaceholderPage";

export const metadata: Metadata = {
  title: "Tentang Kami | YAKBA Learning Center",
};

export default function AboutPage() {
  return <PlaceholderPage title="Tentang Kami" />;
}
