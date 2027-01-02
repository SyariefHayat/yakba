import Link from "next/link";
import { ArrowLeft, Compass, Home, Search } from "lucide-react";

type NotFoundContentProps = {
  fullScreen?: boolean;
};

const QUICK_LINKS = [
  { label: "Program", href: "/#program" },
  { label: "Produk", href: "/#product" },
  { label: "Tentang Kami", href: "/about" },
  { label: "Hubungi Kami", href: "/contact" },
];

export default function NotFoundContent({
  fullScreen = false,
}: NotFoundContentProps) {
  return (
    <main
      className={`relative flex w-full items-center justify-center overflow-hidden bg-[#FFD502] px-4 py-20 sm:px-6 lg:py-28 ${
        fullScreen ? "min-h-screen" : "min-h-[70vh]"
      }`}
    >
      {/* Decorative static shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -left-16 size-56 rounded-full bg-[#FFEA66]/70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -bottom-20 size-72 rounded-full bg-[#0B5D2E]/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 right-10 hidden size-10 rotate-12 rounded-2xl bg-[#0B5D2E]/15 sm:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 left-12 hidden size-8 -rotate-12 rounded-full bg-white/50 sm:block"
      />

      <div className="relative z-10 w-full max-w-2xl rounded-3xl border-2 border-[#E5E5E5]/60 bg-white px-6 py-10 text-center shadow-sm sm:px-10 sm:py-14">
        <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-[#F7FBF8] text-[#0B5D2E] sm:size-20">
          <Compass aria-hidden="true" className="size-8 sm:size-10" />
        </div>

        <p className="mt-6 font-heading text-7xl font-extrabold leading-none tracking-tight text-[#0B5D2E] sm:text-8xl lg:text-9xl">
          404
        </p>

        <h1 className="mt-3 font-heading text-2xl font-bold leading-tight text-[#121212] sm:text-3xl lg:text-4xl">
          Halaman Tidak Ditemukan
        </h1>

        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-[#404040] sm:text-base sm:leading-7">
          Maaf, halaman yang Anda cari mungkin telah dipindahkan, dihapus, atau
          alamat URL yang dimasukkan belum tepat.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <Link
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0B5D2E] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#084923] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D2E] sm:w-auto sm:text-base"
            href="/"
          >
            <Home aria-hidden="true" className="size-4 shrink-0" />
            Kembali ke Beranda
          </Link>
          <Link
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border-2 border-[#0B5D2E] bg-white px-7 py-3 text-sm font-semibold text-[#0B5D2E] transition-colors hover:bg-[#F7FBF8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D2E] sm:w-auto sm:text-base"
            href="/#program"
          >
            <Search aria-hidden="true" className="size-4 shrink-0" />
            Lihat Program
          </Link>
        </div>

        <nav
          aria-label="Tautan cepat"
          className="mt-10 border-t border-[#E5E5E5] pt-6"
        >
          <p className="text-xs font-semibold tracking-wide text-[#525252] uppercase">
            Atau kunjungi halaman lain
          </p>
          <ul className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {QUICK_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  className="inline-flex items-center gap-1 rounded-full bg-[#F5F5F5] px-4 py-2 text-sm font-medium text-[#171717] transition-colors hover:bg-[#E7F2EC] hover:text-[#0B5D2E]"
                  href={item.href}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#0B5D2E] hover:underline"
            href="/"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            YAKBA Learning Center
          </Link>
        </nav>
      </div>
    </main>
  );
}
