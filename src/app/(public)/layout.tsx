import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import type { ReactNode } from "react";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "YAKBA Learning Center",
  description: "Program belajar YAKBA Learning Center dan Qur'an Fun Academy.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-zinc-950">
        <header className="border-b border-zinc-200">
          <nav aria-label="Navigasi utama" className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
            <Link className="font-semibold tracking-tight" href="/">YAKBA Learning Center</Link>
            <div className="flex items-center gap-4 text-sm font-medium text-zinc-700">
              <Link className="hover:text-zinc-950" href="/program">Program</Link>
              <Link className="hover:text-zinc-950" href="/quran-fun-academy">Qur&apos;an Fun Academy</Link>
            </div>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
