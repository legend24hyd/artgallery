import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/utils/format";

export default function robots(): MetadataRoute.Robots {
  const url = siteUrl();
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/admin", "/checkout", "/account", "/api"] },
    ],
    sitemap: `${url}/sitemap.xml`,
  };
}
