import { cookies } from "next/headers";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { calculateCartTotals } from "@/lib/commerce/rules";
import { getSettings } from "@/lib/data/settings";
import type { PaintingWithRelations } from "@/types/database";

export const CART_COOKIE = "atelier_cart";

export type CartLine = {
  itemId: string;
  quantity: number;
  painting: PaintingWithRelations;
};

export async function getSessionId(create = false) {
  const store = await cookies();
  let session = store.get(CART_COOKIE)?.value;
  if (!session && create) {
    session = crypto.randomUUID();
    try {
      store.set(CART_COOKIE, session, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 30,
      });
    } catch {
      // Read-only context; mutations set the cookie.
    }
  }
  return session ?? null;
}

export async function getCartId(create = false) {
  if (!isSupabaseConfigured()) return null;
  const sessionId = await getSessionId(create);
  if (!sessionId) return null;
  const admin = createSupabaseAdminClient();
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: existing } = await admin.from("carts").select("id").eq("session_id", sessionId).maybeSingle();
  if (existing?.id) {
    if (user) await admin.from("carts").update({ user_id: user.id }).eq("id", existing.id);
    return existing.id as string;
  }
  if (!create) return null;

  const { data, error } = await admin
    .from("carts")
    .insert({ session_id: sessionId, user_id: user?.id ?? null })
    .select("id")
    .single();
  if (error) throw error;
  return data.id as string;
}

export async function getCartLines(): Promise<CartLine[]> {
  if (!isSupabaseConfigured()) return [];
  const cartId = await getCartId(false);
  if (!cartId) return [];
  const admin = createSupabaseAdminClient();
  const { data, error } = await admin
    .from("cart_items")
    .select("id, quantity, painting:paintings(*, category:categories(*), images:painting_images(*))")
    .eq("cart_id", cartId);
  if (error) throw error;
  return (data ?? [])
    .filter((row) => row.painting)
    .map((row) => ({
      itemId: row.id as string,
      quantity: row.quantity as number,
      painting: row.painting as unknown as PaintingWithRelations,
    }));
}

export async function getCartSummary() {
  const lines = await getCartLines();
  const settings = await getSettings();
  const totals = calculateCartTotals(
    lines.map((line) => ({ price: Number(line.painting.price), quantity: line.quantity })),
    Number(settings.shipping_flat_rate),
    settings.free_shipping_threshold,
  );
  return { lines, ...totals, currency: settings.currency, itemCount: lines.length };
}
