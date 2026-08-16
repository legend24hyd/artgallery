"use client";

import { Heart } from "lucide-react";
import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { useLocalWishlist } from "@/hooks/use-local-wishlist";
import { toggleWishlist } from "@/lib/actions/wishlist";
import { cn } from "@/lib/utils";

export function WishlistButton({
  paintingId,
  authenticated,
  initialSaved = false,
}: {
  paintingId: string;
  authenticated: boolean;
  initialSaved?: boolean;
}) {
  const local = useLocalWishlist();
  const [remoteSaved, setRemoteSaved] = useState(initialSaved);
  const [pending, start] = useTransition();
  const saved = authenticated ? remoteSaved : local.has(paintingId);

  return (
    <Button
      type="button"
      size="icon"
      variant="outline"
      aria-pressed={saved}
      aria-label={saved ? "Remove from saved works" : "Save this work"}
      disabled={pending}
      onClick={() => {
        if (!authenticated) {
          local.toggle(paintingId);
          return;
        }
        start(async () => {
          const result = await toggleWishlist(paintingId);
          if (!result.error && result.ids) setRemoteSaved(result.ids.includes(paintingId));
        });
      }}
    >
      <Heart className={cn("size-4", saved && "fill-current")} />
    </Button>
  );
}
