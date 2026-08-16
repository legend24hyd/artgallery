"use server";

import { redirect } from "next/navigation";
import { checkoutSchema } from "@/lib/validations";
import { getCartId, getCartLines } from "@/lib/data/cart";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getPaymentProvider } from "@/lib/payments/provider";
import { notifyOrderPlaced } from "@/lib/notifications/email";
import { formatMoney } from "@/lib/commerce/rules";

export async function placeOrder(input: unknown) {
  if (!isSupabaseConfigured()) return { error: "The gallery database is not connected yet." };
  const parsed = checkoutSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Please complete the checkout form." };
  }

  const lines = await getCartLines();
  if (!lines.length) return { error: "Your cart is empty." };

  const cartId = await getCartId(false);
  if (!cartId) return { error: "Your cart could not be found." };

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const admin = createSupabaseAdminClient();
  const provider = getPaymentProvider();

  const { data, error } = await admin.rpc("place_order", {
    p_cart_id: cartId,
    p_customer_name: parsed.data.fullName,
    p_email: parsed.data.email,
    p_phone: parsed.data.phone,
    p_shipping_address: parsed.data.address,
    p_user_id: user?.id ?? null,
    p_payment_provider: provider.name,
  });

  if (error) {
    const message = error.message.includes("PAINTING_UNAVAILABLE")
      ? "One of the paintings in your cart is no longer available."
      : error.message.includes("CART_EMPTY")
        ? "Your cart is empty."
        : "The order could not be completed. Please try again.";
    return { error: message };
  }

  const result = data as { order_id: string; total: number; payment_status: string };
  try {
    await provider.createPayment({
      orderId: result.order_id,
      amount: Number(result.total),
      currency: "INR",
      customerEmail: parsed.data.email,
    });
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Payment could not be started." };
  }

  await notifyOrderPlaced({
    email: parsed.data.email,
    orderId: result.order_id,
    total: formatMoney(Number(result.total)),
  });

  redirect(`/checkout/success?order=${result.order_id}`);
}
