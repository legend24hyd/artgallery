"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth/session";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export async function toggleWishlist(paintingId: string) {
  if (!isSupabaseConfigured()) return { error: "Database not connected.", ids: [] as string[] };
  const { user } = await getCurrentUser();
  if (!user) return { anonymous: true };
  const admin = createSupabaseAdminClient();
  const { data: existing } = await admin
    .from("wishlist")
    .select("id")
    .eq("user_id", user.id)
    .eq("painting_id", paintingId)
    .maybeSingle();
  if (existing) {
    await admin.from("wishlist").delete().eq("id", existing.id);
  } else {
    await admin.from("wishlist").insert({ user_id: user.id, painting_id: paintingId });
  }
  revalidatePath("/wishlist");
  const { data } = await admin.from("wishlist").select("painting_id").eq("user_id", user.id);
  return { ids: (data ?? []).map((row) => row.painting_id as string) };
}

export async function getWishlistIds() {
  if (!isSupabaseConfigured()) return [] as string[];
  const { user } = await getCurrentUser();
  if (!user) return [];
  const admin = createSupabaseAdminClient();
  const { data } = await admin.from("wishlist").select("painting_id").eq("user_id", user.id);
  return (data ?? []).map((row) => row.painting_id as string);
}
