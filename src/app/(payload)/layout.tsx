import "@payloadcms/next/css";
import { io } from "next/cache";
import { Suspense } from "react";
import config from "@payload-config";
import { handleServerFunctions, RootLayout } from "@payloadcms/next/layouts";
import type { ServerFunctionClient } from "payload";
import { importMap } from "./admin/importMap.js";

const serverFunction: ServerFunctionClient = async function (args) {
  "use server";

  return handleServerFunctions({
    ...args,
    config,
    importMap,
  });
};

export default function PayloadLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div role="status">Loading admin panel…</div>}>
      <RequestTimePayloadLayout>{children}</RequestTimePayloadLayout>
    </Suspense>
  );
}

async function RequestTimePayloadLayout({ children }: { children: React.ReactNode }) {
  await io();

  return (
    <RootLayout config={config} importMap={importMap} serverFunction={serverFunction}>
      {children}
    </RootLayout>
  );
}
