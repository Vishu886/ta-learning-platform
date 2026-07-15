import type { Metadata, Viewport } from "next";
import { Manrope, Syne } from "next/font/google";
import { SerwistProvider } from "@serwist/turbopack/react";
import { AppShell } from "@/components/layout/app-shell";
import { AppProviders } from "@/components/providers/app-providers";
import { siteConfig } from "@/config/site";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
});

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.author} · ${siteConfig.role}`,
    template: `%s · ${siteConfig.author}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: siteConfig.shortName,
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: [
      { url: `${basePath}/icons/icon-192.png`, sizes: "192x192", type: "image/png" },
      { url: `${basePath}/icons/icon-512.png`, sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: `${basePath}/icons/apple-touch-icon.png`, sizes: "180x180" }],
  },
  manifest: `${basePath}/manifest.webmanifest`,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: `${siteConfig.author} · ${siteConfig.role}`,
    description: siteConfig.description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#141414" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${syne.variable} dark`}
    >
      <body className="min-h-screen font-sans antialiased">
        <SerwistProvider swUrl={`${basePath}/serwist/sw.js`}>
          <AppProviders>
            <AppShell>{children}</AppShell>
          </AppProviders>
        </SerwistProvider>
      </body>
    </html>
  );
}
