export function calculateCartTotals(
  items: { price: number; quantity: number }[],
  shippingFlatRate: number,
  freeShippingThreshold: number | null = null,
) {
  const subtotal = items.reduce((sum, item) => {
    if (item.quantity < 1) {
      throw new Error("Quantity must be at least 1.");
    }
    return sum + item.price * item.quantity;
  }, 0);
  const shipping =
    freeShippingThreshold != null && subtotal >= freeShippingThreshold
      ? 0
      : shippingFlatRate;
  return {
    subtotal,
    shipping,
    total: subtotal + shipping,
  };
}

export function assertOriginalQuantity(isOriginal: boolean, quantity: number) {
  if (isOriginal && quantity !== 1) {
    throw new Error("Original paintings can only be purchased as a single work.");
  }
}

export function assertCanPurchase(painting: {
  status: string;
  sold_at: string | null;
  inventory_quantity: number;
  is_original: boolean;
  title: string;
}) {
  if (painting.status !== "published") {
    throw new Error(`${painting.title} is not available for purchase.`);
  }
  if (painting.sold_at || painting.inventory_quantity < 1) {
    throw new Error(`${painting.title} has already been sold.`);
  }
}

export function resolveCheckoutItems<
  T extends {
    id: string;
    price: number;
    title: string;
    status: string;
    sold_at: string | null;
    inventory_quantity: number;
    is_original: boolean;
  },
>(
  requested: { paintingId: string; quantity: number; clientPrice?: number }[],
  paintings: T[],
) {
  return requested.map((item) => {
    const painting = paintings.find((p) => p.id === item.paintingId);
    if (!painting) {
      throw new Error("A painting in the cart is no longer available.");
    }
    assertCanPurchase(painting);
    assertOriginalQuantity(painting.is_original, item.quantity);
    if (item.quantity > painting.inventory_quantity) {
      throw new Error(`${painting.title} does not have sufficient inventory.`);
    }
    return {
      painting,
      quantity: item.quantity,
      unitPrice: painting.price,
      lineTotal: painting.price * item.quantity,
    };
  });
}

export function markSoldAfterPurchase<T extends { inventory_quantity: number; is_original: boolean }>(
  painting: T,
  quantity: number,
) {
  const remaining = painting.inventory_quantity - quantity;
  return {
    inventory_quantity: remaining,
    sold_at: remaining <= 0 || painting.is_original ? new Date().toISOString() : null,
  };
}

export function applyDisplayOrder(ids: string[]) {
  return ids.map((id, index) => ({ id, display_order: index + 1 }));
}

export function requireAdmin(profile: { role: string } | null | undefined) {
  if (!profile || profile.role !== "admin") {
    const error = new Error("Unauthorized");
    error.name = "UnauthorizedError";
    throw error;
  }
}

export function formatMoney(amount: number, currency = "INR") {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}
