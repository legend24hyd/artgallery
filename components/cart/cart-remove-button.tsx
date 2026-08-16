"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { removeFromCart } from "@/lib/actions/cart";

export function CartRemoveButton({ itemId }: { itemId: string }) {
  const [pending, start] = useTransition();
  return (
    <Button
      variant="ghost"
      disabled={pending}
      onClick={() =>
        start(async () => {
          const result = await removeFromCart(itemId);
          if (result.error) toast.error(result.error);
        })
      }
    >
      Remove
    </Button>
  );
}
