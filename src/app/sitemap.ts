import type { MetadataRoute } from "next";

import { posts } from "@/components/marketing/content";
import { stories } from "@/components/marketing/stories";
import { siteConfig } from "@/config/site";

const PATHS = [
  "/",
  "/product",
  "/product/clinical",
  "/product/scheduling",
  "/product/pharmacy",
  "/product/lab",
  "/product/billing",
  "/product/staff",
  "/solutions",
  "/solutions/hospitals",
  "/solutions/clinic-networks",
  "/solutions/diagnostic-centers",
  "/pricing",
  "/security",
  "/customers",
  "/about",
  "/resources",
  "/contact",
  "/integrations",
  "/careers",
  "/changelog",
  "/faq",
  "/partners",
  "/privacy",
  "/terms",
  "/login",
  "/register",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-15T00:00:00.000Z");
  const paths = [
    ...PATHS,
    ...stories.map((story) => `/customers/${story.slug}`),
    ...posts.map((post) => `/resources/${post.slug}`),
  ];
  return paths.map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified,
  }));
}
