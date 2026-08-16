import { loginAdmin } from "@/lib/actions/auth";
import { getCurrentUser } from "@/lib/auth/session";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { redirect } from "next/navigation";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata = { title: "Studio login" };

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; reason?: string }>;
}) {
  const params = await searchParams;
  const { profile } = await getCurrentUser();
  if (profile?.role === "admin") redirect("/admin");

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4">
      <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">Private</p>
      <h1 className="mt-3 font-heading text-4xl">Studio login</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Administrators sign in with Supabase Auth. Visitors cannot reach the dashboard.
      </p>
      {!isSupabaseConfigured() || params.reason === "config" ? (
        <p className="mt-6 border border-border bg-muted p-4 text-sm">
          Configure NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, and SUPABASE_SERVICE_ROLE_KEY to enable login.
        </p>
      ) : null}
      <form
        action={async (formData) => {
          await loginAdmin(formData);
        }}
        className="mt-8 grid gap-4"
      >
        <input type="hidden" name="next" value={params.next || "/admin"} />
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required autoComplete="username" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" name="password" type="password" required autoComplete="current-password" />
        </div>
        <Button type="submit">Enter the studio</Button>
      </form>
    </main>
  );
}
