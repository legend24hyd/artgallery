import Link from "next/link";
import type { GallerySettings } from "@/types/database";

export function SiteFooter({ settings }: { settings: GallerySettings }) {
  return (
    <footer className="mt-auto border-t border-border/70">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-heading text-2xl">{settings.gallery_name}</p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
            {settings.footer_text}
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Visit</p>
          <p className="mt-3 text-sm leading-relaxed">{settings.address}</p>
          <p className="mt-2 text-sm">{settings.business_hours}</p>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Studio</p>
          <Link href="/gallery">Gallery</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/account">Account</Link>
          <a href={`mailto:${settings.contact_email}`}>{settings.contact_email}</a>
        </div>
      </div>
    </footer>
  );
}
