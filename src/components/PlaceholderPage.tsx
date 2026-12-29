import Link from "next/link";

type PlaceholderPageProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  showHomeLink?: boolean;
};

export function PlaceholderPage({
  eyebrow = "YAKBA Learning Center",
  title,
  description = "Halaman ini sedang disiapkan.",
  showHomeLink = true,
}: PlaceholderPageProps) {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 items-center px-5 py-20 sm:px-8 sm:py-28">
      <section className="max-w-2xl space-y-5">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-zinc-500">
          {eyebrow}
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
          {title}
        </h1>
        <p className="max-w-xl text-lg leading-8 text-zinc-600">{description}</p>
        {showHomeLink && (
          <Link
            className="inline-flex rounded-lg bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-700"
            href="/"
          >
            Kembali ke beranda
          </Link>
        )}
      </section>
    </main>
  );
}
