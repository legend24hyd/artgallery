import { deleteEnquiry, updateEnquiry } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { StatusBadge } from "@/components/ui-custom/status-badge";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function EnquiriesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; q?: string; painting?: string }>;
}) {
  const params = await searchParams;
  const admin = createSupabaseAdminClient();
  let query = admin
    .from("enquiries")
    .select("*, painting:paintings(title, slug)")
    .order("created_at", { ascending: false });
  if (params.status) query = query.eq("status", params.status);
  if (params.painting) query = query.eq("painting_id", params.painting);
  if (params.q) query = query.or(`customer_name.ilike.%${params.q}%,email.ilike.%${params.q}%,message.ilike.%${params.q}%`);
  const { data } = await query;

  return (
    <div>
      <h1 className="font-heading text-4xl">Enquiries</h1>
      <form className="mt-6 flex flex-wrap gap-2">
        <Input name="q" placeholder="Search" defaultValue={params.q} className="max-w-xs" />
        <select name="status" defaultValue={params.status ?? ""} className="h-8 rounded-lg border px-2 text-sm">
          <option value="">All statuses</option>
          {["new", "contacted", "in_progress", "converted", "closed"].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <Button type="submit" variant="secondary">
          Filter
        </Button>
      </form>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead>
            <tr className="border-b text-muted-foreground">
              <th className="py-2">Customer</th>
              <th>Painting</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Message</th>
              <th>Status</th>
              <th>Date</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {(data ?? []).map((row) => (
              <tr key={row.id} className={cn("border-b align-top", row.status === "new" && "bg-amber-50/60")}>
                <td className="py-3">{row.customer_name}</td>
                <td>{row.painting?.title ?? "—"}</td>
                <td>{row.email}</td>
                <td>{row.phone}</td>
                <td className="max-w-xs">
                  <details>
                    <summary className="cursor-pointer">{String(row.message).slice(0, 48)}…</summary>
                    <p className="mt-2 whitespace-pre-wrap">{row.message}</p>
                  </details>
                </td>
                <td>
                  <StatusBadge label={row.status} tone={row.status === "new" ? "warning" : "neutral"} />
                </td>
                <td>{new Date(row.created_at).toLocaleDateString("en-IN")}</td>
                <td className="space-y-2 py-3">
                  <form
                    action={async (formData: FormData) => {
                      "use server";
                      await updateEnquiry(row.id, {
                        status: String(formData.get("status")),
                        internal_notes: String(formData.get("internal_notes") || ""),
                      });
                    }}
                    className="grid gap-2"
                  >
                    <select name="status" defaultValue={row.status} className="h-8 rounded-lg border px-2 text-sm">
                      {["new", "contacted", "in_progress", "converted", "closed"].map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <Textarea name="internal_notes" defaultValue={row.internal_notes ?? ""} placeholder="Internal notes" rows={2} />
                    <Button type="submit" size="sm">
                      Update
                    </Button>
                  </form>
                  <form action={async () => { "use server"; await deleteEnquiry(row.id); }}>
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
