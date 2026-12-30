import type { Metadata } from "next";
import type { Media } from "@/payload-types";

export const SITE_NAME = "YAKBA Learning Center";

export const DEFAULT_DESCRIPTION =
  "YAKBA Learning Center dan Qur'an Fun Academy menghadirkan program belajar menyenangkan untuk membantu anak berkembang optimal.";

export function getSiteUrl(): URL {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL?.trim(),
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim(),
    process.env.VERCEL_URL?.trim(),
  ];

  for (const raw of candidates) {
    if (!raw) continue;
    const normalized =
      raw.startsWith("http://") || raw.startsWith("https://")
        ? raw
        : `https://${raw}`;
    try {
      return new URL(normalized);
    } catch {
      // Skip malformed URL candidates and try the next fallback.
    }
  }

  return new URL("http://localhost:3000");
}

export function getMediaUrl(
  value: number | Media | null | undefined,
): string | undefined {
  if (typeof value !== "object" || value === null || !value.url) {
    return undefined;
  }
  return value.url;
}

export function truncateDescription(
  text: string | null | undefined,
  maxLength = 155,
): string {
  const normalized = text?.replace(/\s+/g, " ").trim();
  if (!normalized) {
    return DEFAULT_DESCRIPTION;
  }
  if (normalized.length <= maxLength) {
    return normalized;
  }
  const sliced = normalized.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  const clean = lastSpace > maxLength * 0.6 ? sliced.slice(0, lastSpace) : sliced;
  return `${clean.trimEnd()}…`;
}

type BuildPageMetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  noIndex?: boolean;
};

export function buildPageMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
  noIndex = false,
}: BuildPageMetadataInput): Metadata {
  const images = image
    ? [{ url: image, alt: imageAlt ?? title }]
    : undefined;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "id_ID",
      siteName: SITE_NAME,
      title: `${title} | ${SITE_NAME}`,
      description,
      url: path,
      ...(images ? { images } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      ...(images ? { images: images.map((item) => item.url) } : {}),
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
  };
}
