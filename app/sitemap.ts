import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/constants";
import { blogPosts } from "@/data/blog-posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "/",
    "/leistungen",
    "/leistungen/sanitaer",
    "/leistungen/heizung",
    "/leistungen/klima",
    "/leistungen/notdienst",
    "/projekte",
    "/ueber-uns",
    "/blog",
    "/kontakt",
    "/impressum",
    "/datenschutz",
  ];

  const lastModified = new Date();

  const staticEntries: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));

  const blogEntries: MetadataRoute.Sitemap = blogPosts.map((p) => ({
    url: `${siteUrl}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticEntries, ...blogEntries];
}
