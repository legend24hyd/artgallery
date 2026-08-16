import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { PaintingFilters } from "@/components/gallery/painting-filters";
import { GalleryPagination } from "@/components/gallery/pagination";
import { EmptyState } from "@/components/ui-custom/empty-state";
import { getWishlistIds } from "@/lib/actions/wishlist";
import { getCurrentUser } from "@/lib/auth/session";
import { getCategories, getMediaOptions, listPublishedPaintings } from "@/lib/data/paintings";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { galleryQuerySchema } from "@/lib/validations";
import { DEFAULT_PAGE_SIZE } from "@/lib/gallery/query";

export async function GalleryView({
  searchParams,
  basePath = "/gallery",
}: {
  searchParams: Record<string, string | string[] | undefined>;
  basePath?: string;
}) {
  const parsedResult = galleryQuerySchema.safeParse({
    page: searchParams.page ?? 1,
    pageSize: DEFAULT_PAGE_SIZE,
    search: first(searchParams.search),
    category: first(searchParams.category),
    medium: first(searchParams.medium),
    availability: first(searchParams.availability) || "all",
    orientation: first(searchParams.orientation),
    minPrice: first(searchParams.minPrice),
    maxPrice: first(searchParams.maxPrice),
    sort: first(searchParams.sort) || "featured",
  });
  const parsed = parsedResult.success
    ? parsedResult.data
    : { page: 1, pageSize: DEFAULT_PAGE_SIZE, sort: "featured" as const };

  const [{ user }, categories, media, result, savedIds] = await Promise.all([
    getCurrentUser(),
    getCategories(),
    getMediaOptions(),
    listPublishedPaintings(parsed),
    getWishlistIds(),
  ]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">The collection</p>
          <h2 className="mt-2 font-heading text-4xl">Gallery wall</h2>
        </div>
        <p className="text-sm text-muted-foreground">{result.total} works</p>
      </div>
      <PaintingFilters categories={categories} media={media} />
      <div className="mt-10">
        {!isSupabaseConfigured() ? (
          <EmptyState
            title="Connect the studio database"
            description="Add your Supabase project URL and keys to .env.local, then run the migration and seed files in /supabase."
          />
        ) : result.items.length === 0 ? (
          <EmptyState
            title="No paintings found matching your search."
            description="Try another name, medium, or collection, or clear the filters to return to the full wall."
          />
        ) : (
          <GalleryGrid paintings={result.items} authenticated={Boolean(user)} savedIds={savedIds} />
        )}
      </div>
      <GalleryPagination
        page={result.page}
        totalPages={result.totalPages}
        basePath={basePath}
        search={searchParams}
      />
    </section>
  );
}

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}
