import { formatMoney } from "@/lib/commerce/rules";
import { isPaintingAvailable } from "@/lib/gallery/query";

export { formatMoney, isPaintingAvailable };

export function siteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "http://localhost:3000";
}

export function paintingPath(slug: string) {
  return `/paintings/${slug}`;
}

export function availabilityLabel(painting: {
  status: string;
  sold_at: string | null;
  inventory_quantity: number;
}) {
  if (isPaintingAvailable(painting)) return "Available";
  if (painting.sold_at || painting.inventory_quantity <= 0) return "Sold";
  return "Unavailable";
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
