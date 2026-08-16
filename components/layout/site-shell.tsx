import { getCartSummary } from "@/lib/data/cart";
import { getSettings } from "@/lib/data/settings";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export async function SiteShell({ children }: { children: React.ReactNode }) {
  const [settings, cart] = await Promise.all([getSettings(), getCartSummary().catch(() => ({ itemCount: 0 }))]);
  return (
    <>
      <SiteHeader galleryName={settings.gallery_name} cartCount={cart.itemCount ?? 0} />
      <main className="flex-1">{children}</main>
      <SiteFooter settings={settings} />
    </>
  );
}
