import { GallerySkeleton } from "@/components/ui-custom/empty-state";

export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <GallerySkeleton />
    </div>
  );
}
