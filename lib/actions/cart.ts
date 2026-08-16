"use server";

import { revalidatePath } from "next/cache";
import { assertCanPurchase, assertOriginalQuantity } from "@/lib/commerce/rules";
import { getCartId } from "@/lib/data/cart";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export async function addToCart(paintingId: string) {
  if (!isSupabaseConfigured()) return { error: "The gallery database is not connected yet." };
  const admin = createSupabaseAdminClient();
  const { data: painting, error } = await admin.from("paintings").select("*").eq("id", paintingId).single();
  if (error || !painting) return { error: "This painting could not be found." };
  try {
    assertCanPurchase(painting);
    assertOriginalQuantity(painting.is_original, 1);
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Unavailable." };
  }

  const cartId = await getCartId(true);
  if (!cartId) return { error: "Your cart could not be created." };

  const { error: insertError } = await admin.from("cart_items").upsert(
    { cart_id: cartId, painting_id: paintingId, quantity: 1 },
    { onConflict: "cart_id,painting_id" },
  );
  if (insertError) return { error: "This painting could not be added to your cart." };

  revalidatePath("/", "layout");
  return { success: true, message: "Painting added to your cart." };
}

export async function removeFromCart(itemId: string) {
  if (!isSupabaseConfigured()) return { error: "The gallery database is not connected yet." };
  const cartId = await getCartId(false);
  if (!cartId) return { error: "Cart not found." };
  const admin = createSupabaseAdminClient();
  const { error } = await admin.from("cart_items").delete().eq("id", itemId).eq("cart_id", cartId);
  if (error) return { error: "The item could not be removed." };
  revalidatePath("/", "layout");
  return { success: true };
}
