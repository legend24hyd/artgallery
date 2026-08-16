import { getCategories, listPublishedPaintings } from "@/lib/data/paintings";
import { siteUrl } from "@/lib/utils/format";
import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const url = siteUrl();
  const staticRoutes = ["", "/gallery", "/about", "/contact", "/cart", "/wishlist"].map((path) => ({
    url: `${url}${path}`,
    lastModified: new Date(),
  }));
  try {
    const [paintings, categories] = await Promise.all([
      listPublishedPaintings({ page: 1, pageSize: 500, sort: "newest" }),
      getCategories(),
    ]);
    return [
      ...staticRoutes,
      ...paintings.items.map((p) => ({
        url: `${url}/paintings/${p.slug}`,
        lastModified: new Date(p.updated_at),
      })),
      ...categories.map((c) => ({
        url: `${url}/gallery?category=${c.slug}`,
        lastModified: new Date(c.updated_at),
      })),
    ];
  } catch {
    return staticRoutes;
  }
}
