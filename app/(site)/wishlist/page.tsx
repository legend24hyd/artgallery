import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { EmptyState } from "@/components/ui-custom/empty-state";
import { getWishlistIds } from "@/lib/actions/wishlist";
import { getCurrentUser } from "@/lib/auth/session";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { WishlistLocal } from "@/components/paintings/wishlist-local";
import type { PaintingWithRelations } from "@/types/database";

export const dynamic = "force-dynamic";
export const metadata = { title: "Saved works" };

export default async function WishlistPage() {
  const { user } = await getCurrentUser();
  if (!user) return <WishlistLocal />;
  const ids = await getWishlistIds();
  if (!ids.length) {
    return <EmptyState title="No saved works yet" description="Tap the heart on a painting to keep it close." />;
  }
  if (!isSupabaseConfigured()) return <EmptyState title="Database not connected" />;
  const admin = createSupabaseAdminClient();
  const { data } = await admin
    .from("paintings")
    .select("*, category:categories(*), images:painting_images(*)")
    .in("id", ids)
    .eq("status", "published");
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <h1 className="mb-10 font-heading text-4xl">Saved works</h1>
      <GalleryGrid paintings={(data ?? []) as PaintingWithRelations[]} authenticated savedIds={ids} />
    </section>
  );
}
