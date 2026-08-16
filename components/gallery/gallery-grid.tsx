import Image from "next/image";
import Link from "next/link";
import { AddToCartButton } from "@/components/cart/add-to-cart-button";
import { EnquiryDialog } from "@/components/paintings/enquiry-dialog";
import { PriceDisplay } from "@/components/paintings/price-display";
import { WishlistButton } from "@/components/paintings/wishlist-button";
import { StatusBadge } from "@/components/ui-custom/status-badge";
import { primaryImage } from "@/lib/paintings/images";
import { availabilityLabel, paintingPath } from "@/lib/utils/format";
import { isPaintingAvailable } from "@/lib/gallery/query";
import type { PaintingWithRelations } from "@/types/database";

export function GalleryGrid({
  paintings,
  authenticated = false,
  savedIds = [],
}: {
  paintings: PaintingWithRelations[];
  authenticated?: boolean;
  savedIds?: string[];
}) {
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {paintings.map((painting) => (
        <PaintingCard
          key={painting.id}
          painting={painting}
          authenticated={authenticated}
          saved={savedIds.includes(painting.id)}
        />
      ))}
    </div>
  );
}

export function PaintingCard({
  painting,
  authenticated = false,
  saved = false,
}: {
  painting: PaintingWithRelations;
  authenticated?: boolean;
  saved?: boolean;
}) {
  const image = primaryImage(painting);
  const available = isPaintingAvailable(painting);

  return (
    <article className="group flex h-full flex-col">
      <Link href={paintingPath(painting.slug)} className="relative block overflow-hidden bg-muted">
        <div className="aspect-[4/5] overflow-hidden">
          {image ? (
            <Image
              src={image.image_url}
              alt={image.alt_text || painting.title}
              width={800}
              height={1000}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-xs uppercase tracking-widest text-muted-foreground">
              No image
            </div>
          )}
        </div>
        <span className="absolute top-3 left-3">
          <StatusBadge label={availabilityLabel(painting)} tone={available ? "success" : "danger"} />
        </span>
      </Link>
      <div className="flex flex-1 flex-col gap-3 pt-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-heading text-xl leading-tight">
              <Link href={paintingPath(painting.slug)} className="hover:underline underline-offset-4">
                {painting.title}
              </Link>
            </h3>
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
              {painting.short_description}
            </p>
          </div>
          <WishlistButton paintingId={painting.id} authenticated={authenticated} initialSaved={saved} />
        </div>
        <PriceDisplay amount={Number(painting.price)} currency={painting.currency} />
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          <AddToCartButton paintingId={painting.id} painting={painting} />
          <EnquiryDialog paintingId={painting.id} paintingTitle={painting.title} />
          <Link
            href={paintingPath(painting.slug)}
            className="inline-flex h-8 items-center text-sm underline-offset-4 hover:underline"
          >
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}
