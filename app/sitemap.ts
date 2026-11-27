import type { MetadataRoute } from "next";
import { PAGES, absoluteUrl } from "@/lib/seo";

/**
 * Canonical, indexable pages only. `lastModified` is the real date of each
 * page's last content change (kept in lib/seo.ts) — Google uses lastmod only
 * when it is accurate, and ignores priority/changefreq.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(PAGES).map((p) => ({
    url: absoluteUrl(p.path),
    lastModified: new Date(`${p.lastModified}T00:00:00Z`),
  }));
}
