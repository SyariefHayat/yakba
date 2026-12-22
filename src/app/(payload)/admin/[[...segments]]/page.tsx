import type { Metadata } from "next";
import { io } from "next/cache";
import { Suspense } from "react";
import config from "@payload-config";
import { RootPage } from "@payloadcms/next/views";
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

export const instant = false;

export default function AdminPage(props: Args) {
  return (
    <Suspense fallback={<div role="status">Loading admin panel…</div>}>
      <AdminPageContent {...props} />
    </Suspense>
  );
}

async function AdminPageContent({ params, searchParams }: Args) {
  await io();

  return RootPage({ config, params, searchParams, importMap });
}
