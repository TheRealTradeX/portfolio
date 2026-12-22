import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

/**
 * Metadata for one page. A page that sets its own openGraph object replaces
 * the root one, so each page has to name the shared social image.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = `${title} · ${siteConfig.name}`;
  const images = [
    {
      url: "/opengraph-image",
      width: 1200,
      height: 630,
      alt: `${siteConfig.name}, ${siteConfig.role}`,
    },
  ];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: siteConfig.name,
      type: "website",
      locale: "en_US",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/opengraph-image"],
    },
  };
}
