import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Atmosphere } from "@/components/Atmosphere";
import { ImageZoom } from "@/components/ImageZoom";
import { siteConfig } from "@/data/site";

const sans = localFont({ src: "../fonts/geist-latin.woff2", variable: "--geist", display: "swap" });
const mono = localFont({ src: "../fonts/geist-mono-latin.woff2", variable: "--geist-mono", display: "swap" });

const title = "Jefrey Peralta · Software Engineer and Founder of Velocity Labs";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: title, template: `%s · ${siteConfig.name}` },
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description: siteConfig.description,
    url: "/",
    siteName: siteConfig.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteConfig.description,
  },
  robots: { index: process.env.VERCEL_ENV !== "preview", follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="relative isolate">
        <Atmosphere />
        {children}
        <ImageZoom />
      </body>
    </html>
  );
}
