import { describe, expect, it } from "vitest";
import {
  applyGalleryFilters,
  matchesSearch,
  paginate,
  paginationRange,
} from "@/lib/gallery/query";
import {
  applyDisplayOrder,
  assertOriginalQuantity,
  calculateCartTotals,
  markSoldAfterPurchase,
  requireAdmin,
  resolveCheckoutItems,
} from "@/lib/commerce/rules";
import type { Painting } from "@/types/database";

function painting(
  partial: Partial<Painting> &
    Pick<Painting, "id" | "title" | "price"> & {
      categorySlug?: string;
      categoryName?: string;
    },
): Painting & { categorySlug?: string; categoryName?: string } {
  return {
    slug: partial.slug ?? partial.title.toLowerCase().replace(/\s+/g, "-"),
    short_description: "A study of light.",
    description: "A longer description of the work.",
    currency: "INR",
    category_id: "cat-1",
    medium: "Oil on canvas",
    dimensions: "90 × 120 cm",
    width_cm: 90,
    height_cm: 120,
    orientation: "portrait",
    year_created: 2024,
    artist_name: "Noor Rahman",
    status: "published",
    featured: false,
    featured_order: 0,
    display_order: 1,
    tags: [],
    seo_title: null,
    seo_description: null,
    framed: false,
    frame_details: null,
    shipping_info: null,
    is_original: true,
    inventory_quantity: 1,
    sold_at: null,
    created_at: "2024-01-01T00:00:00.000Z",
    updated_at: "2024-01-01T00:00:00.000Z",
    ...partial,
  };
}

describe("pagination", () => {
  it("returns 20 items per page from the source list", () => {
    const items = Array.from({ length: 45 }, (_, i) => i + 1);
    const page1 = paginate(items, 1, 20);
    const page3 = paginate(items, 3, 20);
    expect(page1.items).toHaveLength(20);
    expect(page1.totalPages).toBe(3);
    expect(page3.items).toEqual([41, 42, 43, 44, 45]);
    expect(page3.hasNext).toBe(false);
  });

  it("builds compact page ranges", () => {
    expect(paginationRange(1, 3)).toEqual([1, 2, 3]);
    expect(paginationRange(4, 10)[0]).toBe(1);
    expect(paginationRange(4, 10).at(-1)).toBe(10);
  });
});

describe("painting filtering", () => {
  const catalog = [
    painting({
      id: "1",
      title: "Whispers of the Evening",
      price: 85000,
      medium: "Oil on canvas",
      categorySlug: "landscape",
      categoryName: "Landscape",
      featured: true,
      display_order: 2,
    }),
    painting({
      id: "2",
      title: "Temple Silence",
      price: 42000,
      medium: "Acrylic",
      categorySlug: "spiritual",
      categoryName: "Spiritual",
      sold_at: "2024-06-01T00:00:00.000Z",
      inventory_quantity: 0,
      display_order: 1,
    }),
    painting({
      id: "3",
      title: "Monsoon Geometry",
      price: 61000,
      medium: "Acrylic",
      categorySlug: "abstract",
      categoryName: "Abstract",
      display_order: 3,
      status: "draft",
    }),
  ] as Array<Painting & { categorySlug?: string; categoryName?: string }>;

  it("searches title, description, category, medium, and artist", () => {
    expect(matchesSearch(catalog[0], "evening")).toBe(true);
    expect(matchesSearch(catalog[0], "landscape")).toBe(true);
    expect(matchesSearch(catalog[0], "oil")).toBe(true);
    expect(matchesSearch(catalog[0], "missing")).toBe(false);
  });

  it("hides drafts and respects availability and category filters", () => {
    const filtered = applyGalleryFilters(catalog, {
      page: 1,
      pageSize: 20,
      category: "spiritual",
      availability: "sold",
    });
    expect(filtered.map((p) => p.id)).toEqual(["2"]);
  });

  it("sorts featured works ahead of display order", () => {
    const filtered = applyGalleryFilters(
      catalog.filter((p) => p.status === "published"),
      { page: 1, pageSize: 20, sort: "featured" },
    );
    expect(filtered[0].id).toBe("1");
  });
});

describe("cart and checkout", () => {
  it("calculates subtotal, shipping, and free-shipping threshold", () => {
    expect(calculateCartTotals([{ price: 10000, quantity: 1 }], 2500, 50000)).toEqual({
      subtotal: 10000,
      shipping: 2500,
      total: 12500,
    });
    expect(calculateCartTotals([{ price: 60000, quantity: 1 }], 2500, 50000).shipping).toBe(0);
  });

  it("rejects quantity other than 1 for original paintings", () => {
    expect(() => assertOriginalQuantity(true, 2)).toThrow(/single work/);
  });

  it("uses database prices instead of client-provided prices", () => {
    const result = resolveCheckoutItems(
      [{ paintingId: "1", quantity: 1, clientPrice: 1 }],
      [painting({ id: "1", title: "River Hymn", price: 99000 })],
    );
    expect(result[0].unitPrice).toBe(99000);
    expect(result[0].lineTotal).toBe(99000);
  });

  it("prevents purchasing a sold original", () => {
    expect(() =>
      resolveCheckoutItems(
        [{ paintingId: "1", quantity: 1 }],
        [
          painting({
            id: "1",
            title: "Sold Work",
            price: 10000,
            sold_at: "2024-01-01T00:00:00.000Z",
            inventory_quantity: 0,
          }),
        ],
      ),
    ).toThrow(/already been sold/);
  });

  it("marks an original as sold after purchase", () => {
    const next = markSoldAfterPurchase(
      { inventory_quantity: 1, is_original: true },
      1,
    );
    expect(next.inventory_quantity).toBe(0);
    expect(next.sold_at).toBeTruthy();
  });
});

describe("admin authorization and ordering", () => {
  it("rejects non-admin profiles", () => {
    expect(() => requireAdmin({ role: "customer" })).toThrow("Unauthorized");
    expect(() => requireAdmin(null)).toThrow("Unauthorized");
    expect(() => requireAdmin({ role: "admin" })).not.toThrow();
  });

  it("rewrites display_order from drag-and-drop id sequence", () => {
    expect(applyDisplayOrder(["d", "a", "c"])).toEqual([
      { id: "d", display_order: 1 },
      { id: "a", display_order: 2 },
      { id: "c", display_order: 3 },
    ]);
  });
});
