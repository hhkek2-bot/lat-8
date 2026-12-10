import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/data/blog";
import { SITE_URL } from "@/data/company";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/forklift-rental/", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/transportation/", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/storage-warehousing/", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/about-us/", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/blog/", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/contact-us/", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/privacy-policy/", priority: 0.3, changeFrequency: "yearly" as const },
    ...BLOG_POSTS.map((post) => ({
      path: `/blog/${post.slug}/`,
      priority: 0.7,
      changeFrequency: "monthly" as const,
    })),
  ];

  const lastModified = new Date("2026-12-10");

  return routes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
