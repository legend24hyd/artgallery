import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { formatMoney } from "@/lib/commerce/rules";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const admin = createSupabaseAdminClient();
  const [
    paintings,
    available,
    sold,
    enquiries,
    newEnquiries,
    orders,
    paid,
  ] = await Promise.all([
    admin.from("paintings").select("id", { count: "exact", head: true }),
    admin.from("paintings").select("id", { count: "exact", head: true }).eq("status", "published").is("sold_at", null).gt("inventory_quantity", 0),
    admin.from("paintings").select("id", { count: "exact", head: true }).not("sold_at", "is", null),
    admin.from("enquiries").select("id", { count: "exact", head: true }),
    admin.from("enquiries").select("id", { count: "exact", head: true }).eq("status", "new"),
    admin.from("orders").select("id", { count: "exact", head: true }),
    admin.from("orders").select("total, currency").eq("payment_status", "paid"),
  ]);

  const revenue = (paid.data ?? []).reduce((sum, row) => sum + Number(row.total), 0);

  const cards = [
    { label: "Total paintings", value: paintings.count ?? 0 },
    { label: "Available paintings", value: available.count ?? 0 },
    { label: "Sold paintings", value: sold.count ?? 0 },
    { label: "Total enquiries", value: enquiries.count ?? 0 },
    { label: "New enquiries", value: newEnquiries.count ?? 0 },
    { label: "Orders", value: orders.count ?? 0 },
    { label: "Revenue", value: formatMoney(revenue) },
  ];

  return (
    <div>
      <h1 className="font-heading text-4xl">Dashboard</h1>
      <p className="mt-2 text-sm text-muted-foreground">A quiet view of the studio.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <Card key={card.label}>
            <CardHeader>
              <CardTitle className="text-sm font-normal text-muted-foreground">{card.label}</CardTitle>
            </CardHeader>
            <CardContent className="font-heading text-3xl">{card.value}</CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
