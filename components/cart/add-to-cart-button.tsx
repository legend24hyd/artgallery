"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { addToCart } from "@/lib/actions/cart";
import { isPaintingAvailable } from "@/lib/gallery/query";

export function AddToCartButton({
  paintingId,
  painting,
  className,
}: {
  paintingId: string;
  painting: { status: string; sold_at: string | null; inventory_quantity: number };
  className?: string;
}) {
  const [pending, start] = useTransition();
  const available = isPaintingAvailable(painting);

  return (
    <Button
      className={className}
      disabled={!available || pending}
      onClick={() => {
        start(async () => {
          const result = await addToCart(paintingId);
          if (result.error) toast.error(result.error);
          else toast.success(result.message ?? "Painting added to your cart.");
        });
      }}
    >
      {available ? (pending ? "Adding…" : "Add to Cart") : "Sold"}
    </Button>
  );
}
