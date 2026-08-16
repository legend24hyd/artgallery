import { PaintingReorderList } from "@/components/admin/painting-reorder-list";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

export default async function ReorderPage() {
  const admin = createSupabaseAdminClient();
  const [{ data: all }, { data: featured }] = await Promise.all([
    admin.from("paintings").select("id, title").order("display_order"),
    admin.from("paintings").select("id, title").eq("featured", true).order("featured_order"),
  ]);

  return (
    <div className="grid gap-12 lg:grid-cols-2">
      <section>
        <h1 className="font-heading text-4xl">Rearrange the gallery</h1>
        <p className="mt-2 text-sm text-muted-foreground">Drag to change display_order. The public wall follows this sequence.</p>
        <div className="mt-6">
          <PaintingReorderList items={all ?? []} mode="gallery" />
        </div>
      </section>
      <section>
        <h2 className="font-heading text-3xl">Featured collection</h2>
        <p className="mt-2 text-sm text-muted-foreground">Separate order for the home page selection.</p>
        <div className="mt-6">
          <PaintingReorderList items={featured ?? []} mode="featured" />
        </div>
      </section>
    </div>
  );
}
