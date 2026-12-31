import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/brand/"] },
    sitemap: `${profile.siteUrl.replace(/\/$/, "")}/sitemap.xml`,
  };
}
