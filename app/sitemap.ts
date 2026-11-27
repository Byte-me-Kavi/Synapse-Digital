import type { MetadataRoute } from "next";
import { getPublishedPosts } from "@/lib/blog";
import { CASE_STUDIES } from "@/lib/projects";
import { PAGES, absoluteUrl } from "@/lib/seo";

/**
 * Canonical, indexable pages only. `lastModified` is the real date of each
 * page's last content change — Google uses lastmod only when it is accurate,
 * and ignores priority/changefreq.
 */
const CASE_STUDIES_UPDATED = "2026-11-27";

export default function sitemap(): MetadataRoute.Sitemap {
  const day = (d: string) => new Date(`${d}T00:00:00Z`);
  const posts = getPublishedPosts();

  return [
    ...Object.values(PAGES).map((p) => ({ url: absoluteUrl(p.path), lastModified: day(p.lastModified) })),
    ...CASE_STUDIES.map((p) => ({ url: absoluteUrl(`/projects/${p.slug}`), lastModified: day(CASE_STUDIES_UPDATED) })),
    // The blog joins the sitemap once the first post is published
    ...(posts.length
      ? [
          { url: absoluteUrl("/blog"), lastModified: day(posts[0].updated ?? posts[0].date) },
          ...posts.map((p) => ({ url: absoluteUrl(`/blog/${p.slug}`), lastModified: day(p.updated ?? p.date) })),
        ]
      : []),
  ];
}
