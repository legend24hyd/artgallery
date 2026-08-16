import type { GalleryQuery, Painting } from "@/types/database";

export const DEFAULT_PAGE_SIZE = 20;

export function normalizePage(page: number, totalPages: number) {
  if (totalPages <= 0) return 1;
  return Math.min(Math.max(1, page), totalPages);
}

export function paginate<T>(items: T[], page: number, pageSize = DEFAULT_PAGE_SIZE) {
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = normalizePage(page, totalPages);
  const start = (safePage - 1) * pageSize;
  return {
    items: items.slice(start, start + pageSize),
    page: safePage,
    pageSize,
    total,
    totalPages,
    hasNext: safePage < totalPages,
    hasPrevious: safePage > 1,
  };
}

export function paginationRange(page: number, totalPages: number) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const pages = new Set<number>([1, totalPages, page, page - 1, page + 1, page - 2, page + 2]);
  return [...pages].filter((n) => n >= 1 && n <= totalPages).sort((a, b) => a - b);
}

export function matchesSearch(
  painting: Pick<Painting, "title" | "short_description" | "description" | "medium" | "artist_name"> & {
    categoryName?: string | null;
  },
  search?: string,
) {
  if (!search?.trim()) return true;
  const q = search.trim().toLowerCase();
  return [painting.title, painting.short_description, painting.description, painting.medium, painting.artist_name, painting.categoryName ?? ""]
    .join(" ")
    .toLowerCase()
    .includes(q);
}

export function isPaintingAvailable(painting: {
  status: string;
  sold_at: string | null;
  inventory_quantity: number;
}) {
  return (
    painting.status === "published" &&
    painting.sold_at == null &&
    painting.inventory_quantity > 0
  );
}

export function applyGalleryFilters<
  T extends Pick<
    Painting,
    | "title"
    | "short_description"
    | "description"
    | "medium"
    | "artist_name"
    | "price"
    | "orientation"
    | "status"
    | "sold_at"
    | "inventory_quantity"
    | "featured"
    | "featured_order"
    | "display_order"
    | "created_at"
    | "category_id"
  > & { categorySlug?: string | null; categoryName?: string | null },
>(paintings: T[], query: GalleryQuery) {
  let result = paintings.filter((p) => p.status === "published");

  if (query.search) {
    result = result.filter((p) => matchesSearch(p, query.search));
  }
  if (query.category) {
    result = result.filter(
      (p) => p.categorySlug === query.category || p.category_id === query.category,
    );
  }
  if (query.medium) {
    result = result.filter((p) => p.medium.toLowerCase() === query.medium!.toLowerCase());
  }
  if (query.orientation) {
    result = result.filter((p) => p.orientation === query.orientation);
  }
  if (query.minPrice != null) {
    result = result.filter((p) => p.price >= query.minPrice!);
  }
  if (query.maxPrice != null) {
    result = result.filter((p) => p.price <= query.maxPrice!);
  }
  if (query.availability === "available") {
    result = result.filter((p) => isPaintingAvailable(p));
  } else if (query.availability === "sold") {
    result = result.filter((p) => p.sold_at != null || p.inventory_quantity <= 0);
  }
  if (query.featuredOnly) {
    result = result.filter((p) => p.featured);
  }

  const sort = query.sort ?? "featured";
  result = [...result].sort((a, b) => {
    switch (sort) {
      case "newest":
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      case "price_asc":
        return a.price - b.price;
      case "price_desc":
        return b.price - a.price;
      case "name_asc":
        return a.title.localeCompare(b.title);
      case "featured":
      default:
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        if (a.featured && b.featured) return a.featured_order - b.featured_order;
        return a.display_order - b.display_order;
    }
  });

  return result;
}

export function fromOffset(page: number, pageSize = DEFAULT_PAGE_SIZE) {
  const safePage = Math.max(1, page);
  return { from: (safePage - 1) * pageSize, to: safePage * pageSize - 1 };
}
