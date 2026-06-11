import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { blogPosts } from "@/lib/blog";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "/produse",
    "/compatibilitate",
    "/servicii",
    "/despre-noi",
    "/blog",
    "/contact",
    "/termeni-si-conditii",
    "/politica-de-confidentialitate",
  ];

  const entries: MetadataRoute.Sitemap = [];
  for (const locale of locales) {
    for (const path of staticPaths) {
      entries.push({
        url: `${site.url}/${locale}${path}`,
        changeFrequency: path === "" || path === "/produse" ? "weekly" : "monthly",
        priority: path === "" ? 1 : 0.7,
      });
    }
    for (const post of blogPosts) {
      entries.push({
        url: `${site.url}/${locale}/blog/${post.slug}`,
        lastModified: post.date,
        changeFrequency: "yearly",
        priority: 0.5,
      });
    }
  }
  return entries;
}
