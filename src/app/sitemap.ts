import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/work",
    "/work/core",
    "/work/velocity",
    "/work/rivyx",
    "/work/resolveos",
    "/work/plate",
    "/work/velocityfunds-site",
    "/about",
  ];
  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
