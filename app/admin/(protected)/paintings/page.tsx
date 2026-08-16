import Link from "next/link";
import { deletePainting, setPaintingFlag } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { PriceDisplay } from "@/components/paintings/price-display";
import { StatusBadge } from "@/components/ui-custom/status-badge";

export const dynamic = "force-dynamic";

export default async function AdminPaintingsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const admin = createSupabaseAdminClient();
  let query = admin.from("paintings").select("id, title, slug, price, currency, status, featured, sold_at, inventory_quantity, display_order").order("display_order");
  if (q) query = query.ilike("title", `%${q}%`);
  const { data } = await query;

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-heading text-4xl">Paintings</h1>
          <p className="text-sm text-muted-foreground">Manage the wall, prices, and publication.</p>
        </div>
        <Button nativeButton={false} render={<Link href="/admin/paintings/new" />}>
          Add painting
        </Button>
      </div>
      <form className="mt-6 max-w-sm">
        <Input name="q" placeholder="Search paintings" defaultValue={q} />
      </form>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead>
            <tr className="border-b text-muted-foreground">
              <th className="py-2">Title</th>
              <th>Price</th>
              <th>Status</th>
              <th>Featured</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {(data ?? []).map((row) => (
              <tr key={row.id} className="border-b border-border/60">
                <td className="py-3">
                  <Link href={`/admin/paintings/${row.id}`} className="hover:underline">
                    {row.title}
                  </Link>
                </td>
                <td>
                  <PriceDisplay amount={Number(row.price)} currency={row.currency} />
                </td>
                <td>
                  <StatusBadge
                    label={row.sold_at ? "Sold" : row.status}
                    tone={row.sold_at ? "danger" : row.status === "published" ? "success" : "warning"}
                  />
                </td>
                <td>{row.featured ? "Yes" : "No"}</td>
                <td className="flex flex-wrap gap-2 py-3">
                  <form
                    action={async () => {
                      "use server";
                      await setPaintingFlag(row.id, "featured", !row.featured);
                    }}
                  >
                    <Button type="submit" size="sm" variant="outline">
                      {row.featured ? "Unfeature" : "Feature"}
                    </Button>
                  </form>
                  <form
                    action={async () => {
                      "use server";
                      await setPaintingFlag(row.id, "status", row.status === "published" ? "unpublished" : "published");
                    }}
                  >
                    <Button type="submit" size="sm" variant="outline">
                      {row.status === "published" ? "Unpublish" : "Publish"}
                    </Button>
                  </form>
                  <form action={async () => { "use server"; await setPaintingFlag(row.id, "sold", !row.sold_at); }}>
                    <Button type="submit" size="sm" variant="outline">
                      {row.sold_at ? "Mark available" : "Mark sold"}
                    </Button>
                  </form>
                  <form
                    action={async () => {
                      "use server";
                      await deletePainting(row.id);
                    }}
                  >
                    <Button type="submit" size="sm" variant="destructive">
                      Delete
                    </Button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
