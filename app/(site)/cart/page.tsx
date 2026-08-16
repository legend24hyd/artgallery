import Image from "next/image";
import Link from "next/link";
import { PriceDisplay } from "@/components/paintings/price-display";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui-custom/empty-state";
import { getCartSummary } from "@/lib/data/cart";
import { primaryImage } from "@/lib/paintings/images";
import { CartRemoveButton } from "@/components/cart/cart-remove-button";

export const dynamic = "force-dynamic";
export const metadata = { title: "Cart" };

export default async function CartPage() {
  const cart = await getCartSummary();

  if (!cart.lines.length) {
    return (
      <EmptyState
        title="Your cart is empty"
        description="The wall is waiting. Choose a work and we will keep it aside in your basket."
        action={
          <Button nativeButton={false} render={<Link href="/gallery" />}>
            Explore the collection
          </Button>
        }
      />
    );
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <h1 className="font-heading text-4xl">Cart</h1>
      <ul className="mt-10 divide-y">
        {cart.lines.map((line) => {
          const image = primaryImage(line.painting);
          return (
            <li key={line.itemId} className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center">
              {image ? (
                <Image src={image.image_url} alt={image.alt_text || line.painting.title} width={160} height={200} className="h-28 w-24 object-cover" />
              ) : null}
              <div className="flex-1">
                <Link href={`/paintings/${line.painting.slug}`} className="font-heading text-2xl">
                  {line.painting.title}
                </Link>
                <p className="text-sm text-muted-foreground">Quantity {line.quantity} · Original</p>
              </div>
              <PriceDisplay amount={Number(line.painting.price)} currency={line.painting.currency} />
              <CartRemoveButton itemId={line.itemId} />
            </li>
          );
        })}
      </ul>
      <div className="mt-10 ml-auto max-w-sm space-y-2 text-sm">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <PriceDisplay amount={cart.subtotal} currency={cart.currency} />
        </div>
        <div className="flex justify-between">
          <span>Shipping</span>
          <PriceDisplay amount={cart.shipping} currency={cart.currency} />
        </div>
        <div className="flex justify-between text-base">
          <span>Total</span>
          <PriceDisplay amount={cart.total} currency={cart.currency} />
        </div>
        <Button className="mt-4 w-full" nativeButton={false} render={<Link href="/checkout" />}>
          Checkout
        </Button>
      </div>
    </section>
  );
}
