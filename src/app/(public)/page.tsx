import type { Metadata } from "next";
import HeroSection from "@/components/modules/home/HeroSection";

export const metadata: Metadata = { title: "Beranda | YAKBA Learning Center" };

export default function HomePage() {
  return <HeroSection />;
}
