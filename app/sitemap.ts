import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/landing/", "/privacy/", "/privacy-policy/", "/terms/", "/terms-of-use/"];
  return paths.map((path) => ({
    url: `${site.siteUrl}${path}`,
    lastModified: "2026-12-06",
    changeFrequency: path === "/" || path === "/landing/" ? "monthly" : "yearly",
    priority: path === "/" ? 1 : 0.6,
  }));
}
