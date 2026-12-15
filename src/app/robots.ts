import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/dashboard",
        "/patients",
        "/appointments",
        "/billing",
        "/pharmacy",
        "/laboratory",
        "/staff",
        "/audit",
        "/settings",
        "/forbidden",
        "/api/",
      ],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
