import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { Profile } from "@/types/database";

export async function getCurrentUser() {
  if (!isSupabaseConfigured()) return { user: null, profile: null as Profile | null };
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { user: null, profile: null as Profile | null };
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle();
  return { user, profile: (profile as Profile | null) ?? null };
}

export async function requireAdminUser() {
  const { user, profile } = await getCurrentUser();
  if (!user || profile?.role !== "admin") {
    const error = new Error("Unauthorized");
    error.name = "UnauthorizedError";
    throw error;
  }
  return { user, profile };
}
