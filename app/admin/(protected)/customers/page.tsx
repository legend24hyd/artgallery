import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

export default async function CustomersPage() {
  const admin = createSupabaseAdminClient();
  const { data: profiles } = await admin.from("profiles").select("*").eq("role", "customer").order("created_at", { ascending: false });
  const { data: guests } = await admin.from("orders").select("email, customer_name, created_at").is("user_id", null).order("created_at", { ascending: false });

  return (
    <div>
      <h1 className="font-heading text-4xl">Customers</h1>
      <p className="mt-2 text-sm text-muted-foreground">Accounts are optional. Guest checkout emails appear below.</p>
      <h2 className="mt-10 font-heading text-2xl">Registered</h2>
      <ul className="mt-4 divide-y text-sm">
        {(profiles ?? []).map((p) => (
          <li key={p.id} className="py-3">
            {p.full_name} · {p.email}
          </li>
        ))}
      </ul>
      <h2 className="mt-10 font-heading text-2xl">Guest orders</h2>
      <ul className="mt-4 divide-y text-sm">
        {(guests ?? []).map((g, i) => (
          <li key={`${g.email}-${i}`} className="py-3">
            {g.customer_name} · {g.email}
          </li>
        ))}
      </ul>
    </div>
  );
}
