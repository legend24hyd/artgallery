import { fromOffset } from "@/lib/gallery/query";
import { primaryImage } from "@/lib/paintings/images";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Category, GalleryQuery, PaintingWithRelations } from "@/types/database";

function sanitizeTerm(value: string) {
  return value.replace(/[%_,()]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80);
}

export async function getCategories(): Promise<Category[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("display_order", { ascending: true });
  if (error) throw error;
  return (data ?? []) as Category[];
}

export async function getMediaOptions() {
  if (!isSupabaseConfigured()) return [];
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("paintings")
    .select("medium")
    .eq("status", "published");
  if (error) throw error;
  return [...new Set((data ?? []).map((row) => row.medium as string))].sort();
}

export async function listPublishedPaintings(query: GalleryQuery) {
  if (!isSupabaseConfigured()) {
    return { items: [] as PaintingWithRelations[], total: 0, page: 1, pageSize: query.pageSize, totalPages: 1 };
  }

  const supabase = await createSupabaseServerClient();
  const pageSize = query.pageSize;
  const { from, to } = fromOffset(query.page, pageSize);

  let request = supabase
    .from("paintings")
    .select("*, category:categories(*), images:painting_images(*)", { count: "exact" })
    .eq("status", "published");

  if (query.category) {
    const { data: category } = await supabase
      .from("categories")
      .select("id")
      .eq("slug", query.category)
      .maybeSingle();
    if (category?.id) request = request.eq("category_id", category.id);
    else request = request.eq("category_id", query.category);
  }

  if (query.medium) request = request.eq("medium", query.medium);
  if (query.orientation) request = request.eq("orientation", query.orientation);
  if (query.minPrice != null) request = request.gte("price", query.minPrice);
  if (query.maxPrice != null) request = request.lte("price", query.maxPrice);
  if (query.featuredOnly) request = request.eq("featured", true);

  if (query.availability === "available") {
    request = request.is("sold_at", null).gt("inventory_quantity", 0);
  } else if (query.availability === "sold") {
    request = request.or("sold_at.not.is.null,inventory_quantity.eq.0");
  }

  if (query.search) {
    const term = sanitizeTerm(query.search);
    if (term) {
      const { data: cats } = await supabase.from("categories").select("id").ilike("name", `%${term}%`);
      const catIds = (cats ?? []).map((c) => c.id);
      const catFilter = catIds.length ? `,category_id.in.(${catIds.join(",")})` : "";
      request = request.or(
        `title.ilike.%${term}%,short_description.ilike.%${term}%,description.ilike.%${term}%,medium.ilike.%${term}%,artist_name.ilike.%${term}%${catFilter}`,
      );
    }
  }

  const sort = query.sort ?? "featured";
  if (sort === "newest") request = request.order("created_at", { ascending: false });
  else if (sort === "price_asc") request = request.order("price", { ascending: true });
  else if (sort === "price_desc") request = request.order("price", { ascending: false });
  else if (sort === "name_asc") request = request.order("title", { ascending: true });
  else {
    request = request
      .order("featured", { ascending: false })
      .order("display_order", { ascending: true });
  }

  const { data, error, count } = await request.range(from, to);
  if (error) throw error;

  const items = ((data ?? []) as PaintingWithRelations[]).map(sortImages);
  const total = count ?? 0;
  return {
    items,
    total,
    page: query.page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  };
}

export async function getFeaturedPaintings(limit = 4) {
  if (!isSupabaseConfigured()) return [];
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("paintings")
    .select("*, category:categories(*), images:painting_images(*)")
    .eq("status", "published")
    .eq("featured", true)
    .order("featured_order", { ascending: true })
    .limit(limit);
  if (error) throw error;
  return ((data ?? []) as PaintingWithRelations[]).map(sortImages);
}

export async function getPaintingBySlug(slug: string) {
  if (!isSupabaseConfigured()) return null;
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("paintings")
    .select("*, category:categories(*), images:painting_images(*)")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();
  if (error) throw error;
  return data ? sortImages(data as PaintingWithRelations) : null;
}

export async function getRelatedPaintings(painting: PaintingWithRelations, limit = 4) {
  if (!isSupabaseConfigured()) return [];
  const supabase = await createSupabaseServerClient();
  let request = supabase
    .from("paintings")
    .select("*, category:categories(*), images:painting_images(*)")
    .eq("status", "published")
    .neq("id", painting.id)
    .limit(limit);
  if (painting.category_id) request = request.eq("category_id", painting.category_id);
  const { data, error } = await request;
  if (error) throw error;
  return ((data ?? []) as PaintingWithRelations[]).map(sortImages);
}

export { primaryImage };

function sortImages(painting: PaintingWithRelations) {
  return {
    ...painting,
    images: [...(painting.images ?? [])].sort((a, b) => a.display_order - b.display_order),
  };
}
