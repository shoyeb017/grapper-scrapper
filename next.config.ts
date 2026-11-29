import type { NextConfig } from "next";
import path from "node:path";

// Vercel always uses demo mode. APP_RUNTIME_MODE=demo previews it locally.
const demo = process.env.VERCEL === "1" || process.env.APP_RUNTIME_MODE === "demo";

const mapSessionTraceIncludes = [
  "./node_modules/playwright/**/*",
  "./node_modules/playwright-core/**/*",
  "./node_modules/playwright-core/.local-browsers/**/*",
];

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_APP_RUNTIME_MODE: demo ? "demo" : "full",
    NEXT_PUBLIC_DEMO_ALLOW_WRITES: demo && process.env.APP_DEMO_ALLOW_WRITES !== "true" ? "false" : "true",
  },
  // Keep build parallelism bounded on smaller machines and free build runners.
  experimental: { cpus: 1 },
  serverExternalPackages: demo ? ["cheerio", "exceljs"] : ["playwright", "cheerio", "exceljs"],
  // Override Next's automatic Playwright externalization so the demo alias applies.
  transpilePackages: demo ? ["playwright"] : [],
  turbopack: { resolveAlias: demo ? { playwright: "./lib/demo-playwright.ts" } : {} },
  webpack(config) {
    if (demo) config.resolve.alias = { ...config.resolve.alias, playwright: path.resolve(process.cwd(), "lib/demo-playwright.ts") };
    return config;
  },
  // Playwright is loaded dynamically by the map-session route handlers.
  // Include its external runtime packages in Vercel's per-route function trace.
  outputFileTracingIncludes: demo ? {} : { "/api/**": mapSessionTraceIncludes },
  outputFileTracingExcludes: demo ? {
    "/api/**": ["./node_modules/playwright/**/*", "./node_modules/playwright-core/**/*", "./.data/**/*"],
  } : {},
  // Type safety is enforced via `npx tsc --noEmit` before building;
  // skipping the in-build type worker, which OOMs on this machine.
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
