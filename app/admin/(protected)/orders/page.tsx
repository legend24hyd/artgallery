import { updateOrder } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { PriceDisplay } from "@/components/paintings/price-display";
import { StatusBadge } from "@/components/ui-custom/status-badge";

export const dynamic = "force-dynamic";

export default async function OrdersPage() {
  const admin = createSupabaseAdminClient();
  const { data } = await admin
    .from("orders")
    .select("*, items:order_items(*)")
    .order("created_at", { ascending: false });

  return (
    <div>
      <h1 className="font-heading text-4xl">Orders</h1>
      <div className="mt-8 space-y-6">
        {(data ?? []).map((order) => (
          <article key={order.id} className="border bg-card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-heading text-2xl">{order.customer_name}</h2>
                <p className="text-sm text-muted-foreground">
                  {order.email} · {order.phone}
                </p>
                <p className="mt-1 text-sm">
                  {order.shipping_address?.line1}, {order.shipping_address?.city}, {order.shipping_address?.country}
                </p>
              </div>
              <div className="text-right">
                <PriceDisplay amount={Number(order.total)} currency={order.currency} />
                <div className="mt-2 flex justify-end gap-2">
                  <StatusBadge label={order.payment_status} tone={order.payment_status === "paid" ? "success" : "warning"} />
                  <StatusBadge label={order.fulfillment_status} />
                </div>
              </div>
            </div>
            <ul className="mt-4 text-sm">
              {(order.items ?? []).map((item: { id: string; painting_title: string; quantity: number; price: number }) => (
                <li key={item.id}>
                  {item.painting_title} × {item.quantity} —{" "}
                  <PriceDisplay amount={Number(item.price)} currency={order.currency} />
                </li>
              ))}
            </ul>
            <form
              action={async (formData: FormData) => {
                "use server";
                await updateOrder(order.id, {
                  fulfillment_status: String(formData.get("fulfillment_status")),
                  tracking_number: String(formData.get("tracking_number") || ""),
                  notes: String(formData.get("notes") || ""),
                });
              }}
              className="mt-4 flex flex-wrap gap-2"
            >
              <select name="fulfillment_status" defaultValue={order.fulfillment_status} className="h-8 rounded-lg border px-2 text-sm">
                {["pending", "processing", "shipped", "delivered", "cancelled", "refunded"].map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <Input name="tracking_number" placeholder="Tracking number" defaultValue={order.tracking_number ?? ""} className="max-w-xs" />
              <Input name="notes" placeholder="Notes" defaultValue={order.notes ?? ""} />
              <Button type="submit" size="sm">
                Update shipping
              </Button>
            </form>
          </article>
        ))}
      </div>
    </div>
  );
}
