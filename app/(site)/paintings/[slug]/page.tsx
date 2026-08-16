import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/cart/add-to-cart-button";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { EnquiryDialog } from "@/components/paintings/enquiry-dialog";
import { PriceDisplay } from "@/components/paintings/price-display";
import { WishlistButton } from "@/components/paintings/wishlist-button";
import { StatusBadge } from "@/components/ui-custom/status-badge";
import { getWishlistIds } from "@/lib/actions/wishlist";
import { getCurrentUser } from "@/lib/auth/session";
import { getPaintingBySlug, getRelatedPaintings } from "@/lib/data/paintings";
import { primaryImage } from "@/lib/paintings/images";
import { getSettings } from "@/lib/data/settings";
import { availabilityLabel, siteUrl } from "@/lib/utils/format";
import { isPaintingAvailable } from "@/lib/gallery/query";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const painting = await getPaintingBySlug(slug);
  if (!painting) return { title: "Painting" };
  const image = primaryImage(painting);
  const url = `${siteUrl()}/paintings/${painting.slug}`;
  return {
    title: painting.seo_title || painting.title,
    description: painting.seo_description || painting.short_description,
    alternates: { canonical: url },
    openGraph: {
      title: painting.seo_title || painting.title,
      description: painting.seo_description || painting.short_description,
      url,
      images: image ? [{ url: image.image_url, alt: image.alt_text || painting.title }] : undefined,
    },
  };
}

export default async function PaintingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const painting = await getPaintingBySlug(slug);
  if (!painting) notFound();
  const [{ user }, related, savedIds, settings] = await Promise.all([
    getCurrentUser(),
    getRelatedPaintings(painting),
    getWishlistIds(),
    getSettings(),
  ]);
  const image = primaryImage(painting);
  const available = isPaintingAvailable(painting);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VisualArtwork",
    name: painting.title,
    creator: { "@type": "Person", name: painting.artist_name },
    artMedium: painting.medium,
    dateCreated: painting.year_created ? String(painting.year_created) : undefined,
    image: image?.image_url,
    offers: {
      "@type": "Offer",
      priceCurrency: painting.currency,
      price: Number(painting.price),
      availability: available ? "https://schema.org/InStock" : "https://schema.org/SoldOut",
    },
  };

  return (
    <article className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {image ? (
            <Image
              src={image.image_url}
              alt={image.alt_text || painting.title}
              width={1600}
              height={2000}
              priority
              className="w-full object-cover"
            />
          ) : null}
          {painting.images.length > 1 ? (
            <div className="mt-4 grid grid-cols-4 gap-3">
              {painting.images.map((img) => (
                <Image
                  key={img.id}
                  src={img.image_url}
                  alt={img.alt_text || painting.title}
                  width={400}
                  height={400}
                  className="aspect-square object-cover"
                />
              ))}
            </div>
          ) : null}
        </div>
        <div className="lg:col-span-5">
          <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">{painting.category?.name}</p>
          <h1 className="mt-3 font-heading text-5xl">{painting.title}</h1>
          <div className="mt-4 flex items-center gap-3">
            <StatusBadge label={availabilityLabel(painting)} tone={available ? "success" : "danger"} />
            <WishlistButton paintingId={painting.id} authenticated={Boolean(user)} initialSaved={savedIds.includes(painting.id)} />
          </div>
          <p className="mt-6 text-2xl">
            <PriceDisplay amount={Number(painting.price)} currency={painting.currency} />
          </p>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">{painting.description}</p>
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 text-sm">
            <div>
              <dt className="text-muted-foreground">Artist</dt>
              <dd>{painting.artist_name}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Medium</dt>
              <dd>{painting.medium}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Dimensions</dt>
              <dd>{painting.dimensions}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Year</dt>
              <dd>{painting.year_created ?? "—"}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Frame</dt>
              <dd>{painting.framed ? painting.frame_details || "Framed" : "Unframed"}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Studio</dt>
              <dd>{settings.gallery_name}</dd>
            </div>
          </dl>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{painting.shipping_info}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <AddToCartButton paintingId={painting.id} painting={painting} />
            <EnquiryDialog paintingId={painting.id} paintingTitle={painting.title} />
          </div>
        </div>
      </div>
      {related.length ? (
        <section className="mt-24">
          <h2 className="mb-8 font-heading text-3xl">More from this collection</h2>
          <GalleryGrid paintings={related} authenticated={Boolean(user)} savedIds={savedIds} />
        </section>
      ) : null}
    </article>
  );
}
