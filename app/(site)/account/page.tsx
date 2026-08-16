import { loginCustomer, logoutCustomer, signUpCustomer } from "@/lib/actions/auth";
import { getCurrentUser } from "@/lib/auth/session";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PriceDisplay } from "@/components/paintings/price-display";
import Link from "next/link";

export const dynamic = "force-dynamic";
export const metadata = { title: "Account" };

export default async function AccountPage() {
  const { user, profile } = await getCurrentUser();
  if (!user) {
    return (
      <section className="mx-auto grid max-w-4xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2">
        <div>
          <h1 className="font-heading text-4xl">Sign in</h1>
          <p className="mt-2 text-sm text-muted-foreground">Optional. Guest checkout remains available.</p>
          <form
            action={async (formData) => {
              await loginCustomer(formData);
            }}
            className="mt-6 grid gap-3"
          >
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" required />
            <Label htmlFor="password">Password</Label>
            <Input id="password" name="password" type="password" required minLength={8} />
            <Button type="submit">Sign in</Button>
          </form>
        </div>
        <div>
          <h2 className="font-heading text-4xl">Create account</h2>
          <form
            action={async (formData) => {
              await signUpCustomer(formData);
            }}
            className="mt-6 grid gap-3"
          >
            <Label htmlFor="fullName">Full name</Label>
            <Input id="fullName" name="fullName" required />
            <Label htmlFor="email2">Email</Label>
            <Input id="email2" name="email" type="email" required />
            <Label htmlFor="password2">Password</Label>
            <Input id="password2" name="password" type="password" required minLength={8} />
            <Button type="submit" variant="secondary">
              Create account
            </Button>
          </form>
        </div>
      </section>
    );
  }

  let orders: Array<{ id: string; total: number; currency: string; fulfillment_status: string; created_at: string }> = [];
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase.from("orders").select("id, total, currency, fulfillment_status, created_at").eq("user_id", user.id).order("created_at", { ascending: false });
    orders = (data ?? []) as typeof orders;
  }

  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <h1 className="font-heading text-4xl">Hello, {profile?.full_name ?? "collector"}</h1>
      <p className="mt-2 text-muted-foreground">{profile?.email}</p>
      <form action={logoutCustomer} className="mt-4">
        <Button type="submit" variant="outline">
          Sign out
        </Button>
      </form>
      <h2 className="mt-12 font-heading text-3xl">Order history</h2>
      {orders.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">No orders yet. Guest purchases made before signing in will not appear here.</p>
      ) : (
        <ul className="mt-6 divide-y">
          {orders.map((order) => (
            <li key={order.id} className="flex items-center justify-between py-4 text-sm">
              <span>
                {new Date(order.created_at).toLocaleDateString("en-IN")} · {order.fulfillment_status}
              </span>
              <PriceDisplay amount={Number(order.total)} currency={order.currency} />
            </li>
          ))}
        </ul>
      )}
      <Link href="/wishlist" className="mt-8 inline-block text-sm underline-offset-4 hover:underline">
        Saved paintings
      </Link>
    </section>
  );
}
