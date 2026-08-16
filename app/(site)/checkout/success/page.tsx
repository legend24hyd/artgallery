import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Order received" };

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const { order } = await searchParams;
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">Thank you</p>
      <h1 className="mt-4 font-heading text-5xl">The work is yours.</h1>
      <p className="mt-4 text-muted-foreground">
        Order {order ?? ""} has been recorded. A confirmation will be sent when email is configured. The painting is now reserved as sold.
      </p>
      <Button className="mt-8" nativeButton={false} render={<Link href="/gallery" />}>
        Return to the gallery
      </Button>
    </section>
  );
}
