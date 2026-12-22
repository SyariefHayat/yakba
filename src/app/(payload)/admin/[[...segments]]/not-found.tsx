import type { Metadata } from "next";
import { io } from "next/cache";
import { Suspense } from "react";
import config from "@payload-config";
import { NotFoundPage } from "@payloadcms/next/views";
import { importMap } from "../importMap.js";

type Args = {
  params: Promise<{
    segments: string[];
  }>;
  searchParams: Promise<{
    [key: string]: string | string[];
  }>;
};

export const metadata: Metadata = {
  title: "YAKBA Admin",
};

export default function AdminNotFound(props: Args) {
  return (
    <Suspense fallback={null}>
      <AdminNotFoundContent {...props} />
    </Suspense>
  );
}

async function AdminNotFoundContent({ params, searchParams }: Args) {
  await io();

  return NotFoundPage({ config, params, searchParams, importMap });
}
