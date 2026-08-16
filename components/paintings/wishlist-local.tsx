"use client";

import { useEffect, useState } from "react";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { EmptyState } from "@/components/ui-custom/empty-state";
import { useLocalWishlist } from "@/hooks/use-local-wishlist";
import type { PaintingWithRelations } from "@/types/database";

export function WishlistLocal() {
  const { ids } = useLocalWishlist();
  const [paintings, setPaintings] = useState<PaintingWithRelations[] | null>(null);

  useEffect(() => {
    if (!ids.length) return;
    const controller = new AbortController();
    fetch(`/api/paintings?ids=${ids.join(",")}`, { signal: controller.signal })
      .then((r) => r.json())
      .then((data) => setPaintings(data.paintings ?? []))
      .catch(() => {
        if (!controller.signal.aborted) setPaintings([]);
      });
    return () => controller.abort();
  }, [ids]);

  if (!ids.length) {
    return (
      <EmptyState
        title="No saved works yet"
        description="Tap the heart on a painting. Saved works stay in this browser until you create an account."
      />
    );
  }
  if (!paintings) return <EmptyState title="Loading saved works…" />;
  if (!paintings.length) {
    return (
      <EmptyState
        title="No saved works yet"
        description="Tap the heart on a painting. Saved works stay in this browser until you create an account."
      />
    );
  }
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <h1 className="mb-10 font-heading text-4xl">Saved works</h1>
      <GalleryGrid paintings={paintings} savedIds={ids} />
    </section>
  );
}
