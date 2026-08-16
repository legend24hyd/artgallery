import type { PaintingWithRelations } from "@/types/database";

export function primaryImage(painting: PaintingWithRelations) {
  const images = [...(painting.images ?? [])].sort(
    (a, b) => Number(b.is_primary) - Number(a.is_primary) || a.display_order - b.display_order,
  );
  return images[0] ?? null;
}
