import type { MetadataRoute } from "next";
import { indexableRoutes } from "@/config/navigation";
import { siteConfig } from "@/config/site";

/** `/thank-you` is intentionally not listed: it is noindex and only meaningful after a submission. */
export default function sitemap(): MetadataRoute.Sitemap {
  return indexableRoutes.map((path) => ({
    url: `${siteConfig.url}${path === "/" ? "" : path}`,
    changeFrequency: path === "/" || path === "/work" ? "monthly" : "yearly",
    priority: path === "/" ? 1 : path === "/work" || path === "/contact" ? 0.8 : 0.3,
  }));
}
