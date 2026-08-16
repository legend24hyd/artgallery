import { CheckoutForm } from "@/components/checkout/checkout-form";
import { PriceDisplay } from "@/components/paintings/price-display";
import { EmptyState } from "@/components/ui-custom/empty-state";
import { Button } from "@/components/ui/button";
import { getCartSummary } from "@/lib/data/cart";
import Link from "next/link";

export const dynamic = "force-dynamic";
export const metadata = { title: "Checkout" };

export default async function CheckoutPage() {
  const cart = await getCartSummary();
  if (!cart.lines.length) {
    return (
      <EmptyState
        title="Nothing to check out"
        description="Add an original work before continuing."
        action={
          <Button nativeButton={false} render={<Link href="/gallery" />}>
            Return to gallery
          </Button>
        }
      />
    );
  }

  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2">
      <div>
        <h1 className="font-heading text-4xl">Checkout</h1>
        <p className="mt-2 text-sm text-muted-foreground">Guest checkout is welcome. Create an account later to follow the work.</p>
        <div className="mt-8">
          <CheckoutForm />
        </div>
      </div>
      <aside className="h-fit border border-border/70 bg-card p-6">
        <h2 className="font-heading text-2xl">Order summary</h2>
        <ul className="mt-6 space-y-4 text-sm">
          {cart.lines.map((line) => (
            <li key={line.itemId} className="flex justify-between gap-4">
              <span>
                {line.painting.title}
                <span className="block text-muted-foreground">Qty {line.quantity}</span>
              </span>
              <PriceDisplay amount={Number(line.painting.price)} currency={cart.currency} />
            </li>
          ))}
        </ul>
        <div className="mt-6 space-y-2 border-t pt-4 text-sm">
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
        </div>
      </aside>
    </section>
  );
}
