import Image from "next/image";
import Link from "next/link";
import { GalleryView } from "@/components/gallery/gallery-view";
import { Button } from "@/components/ui/button";
import { getFeaturedPaintings } from "@/lib/data/paintings";
import { primaryImage } from "@/lib/paintings/images";
import { getSettings } from "@/lib/data/settings";
import { PriceDisplay } from "@/components/paintings/price-display";

export const dynamic = "force-dynamic";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const [settings, featured] = await Promise.all([getSettings(), getFeaturedPaintings(4)]);
  const hero = featured[0];
  const heroImage = hero ? primaryImage(hero) : null;

  return (
    <>
      <section className="relative overflow-hidden border-b border-border/70">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-muted-foreground">{settings.artist_name}</p>
            <h1 className="mt-5 font-heading text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
              Quiet colour.
              <br />
              Lasting rooms.
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
              Original paintings from a Hyderabad studio — works made slowly, one of one, for collectors who prefer atmosphere to noise.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button nativeButton={false} render={<Link href="/gallery" />}>
                Explore Collection
              </Button>
              <Button variant="outline" nativeButton={false} render={<Link href="/about" />}>
                The studio
              </Button>
            </div>
          </div>
          {heroImage ? (
            <Link href={`/paintings/${hero.slug}`} className="relative block">
              <Image
                src={heroImage.image_url}
                alt={heroImage.alt_text || hero.title}
                width={1200}
                height={1500}
                priority
                className="aspect-[4/5] w-full object-cover"
              />
              <span className="mt-3 block text-sm text-muted-foreground">
                Featured · {hero.title} · <PriceDisplay amount={Number(hero.price)} currency={hero.currency} />
              </span>
            </Link>
          ) : null}
        </div>
      </section>

      {featured.length > 0 ? (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">Selected</p>
              <h2 className="mt-2 font-heading text-4xl">Featured collection</h2>
            </div>
            <Link href="/gallery" className="text-sm underline-offset-4 hover:underline">
              View all
            </Link>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((painting) => {
              const image = primaryImage(painting);
              return (
                <Link key={painting.id} href={`/paintings/${painting.slug}`} className="group">
                  {image ? (
                    <Image
                      src={image.image_url}
                      alt={image.alt_text || painting.title}
                      width={700}
                      height={900}
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:opacity-90"
                    />
                  ) : null}
                  <h3 className="mt-3 font-heading text-xl">{painting.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    <PriceDisplay amount={Number(painting.price)} currency={painting.currency} />
                  </p>
                </Link>
              );
            })}
          </div>
        </section>
      ) : null}

      <GalleryView searchParams={params} basePath="/" />
    </>
  );
}
