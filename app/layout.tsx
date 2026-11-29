import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { Shell } from "@/components/shell";
import { BRAND, BRAND_BOOTSTRAP_SCRIPT } from "@/lib/brand";
import { DemoNotice } from "@/components/demo-notice";

const deploymentHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;

export const metadata: Metadata = {
  metadataBase: new URL(deploymentHost ? `https://${deploymentHost}` : "http://localhost:3000"),
  applicationName: BRAND.name,
  title: { default: `${BRAND.name} | Business Discovery`, template: `%s | ${BRAND.name}` },
  description: BRAND.description,
  openGraph: { title: `${BRAND.name} | Business Discovery`, description: BRAND.description, siteName: BRAND.name, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title: `${BRAND.name} | Business Discovery`, description: BRAND.description },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/brand/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/brand/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: BRAND.colors.forest,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <head>
        <Script
          id="grapper-preferences"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: BRAND_BOOTSTRAP_SCRIPT,
          }}
        />
      </head>
      <body className="min-h-screen text-slate-900 dark:text-white dark:text-slate-100">
        <Shell notice={<DemoNotice />}>{children}</Shell>
      </body>
    </html>
  );
}

