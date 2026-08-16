"use client";

import Link from "next/link";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({
  galleryName,
  cartCount,
}: {
  galleryName: string;
  cartCount: number;
}) {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="font-heading text-xl tracking-wide sm:text-2xl">
          {galleryName}
        </Link>
        <nav className="hidden items-center gap-8 text-sm tracking-wide md:flex" aria-label="Primary">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-muted-foreground hover:text-foreground">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <Button
            size="icon"
            variant="ghost"
            aria-expanded={searchOpen}
            aria-label="Search paintings"
            onClick={() => setSearchOpen((v) => !v)}
          >
            <Search className="size-4" />
          </Button>
          <Link href="/cart" className="relative inline-flex size-8 items-center justify-center" aria-label={`Cart, ${cartCount} items`}>
            <ShoppingBag className="size-4" />
            {cartCount > 0 ? (
              <span className="absolute -top-0.5 -right-0.5 min-w-4 rounded-full bg-foreground px-1 text-[10px] leading-4 text-background">
                {cartCount}
              </span>
            ) : null}
          </Link>
          <Link href="/admin/login" className="hidden text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground sm:inline">
            Admin Login
          </Link>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger render={<Button size="icon" variant="ghost" className="md:hidden" aria-label="Open menu" />}>
              <Menu className="size-4" />
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <nav className="mt-10 flex flex-col gap-5" aria-label="Mobile">
                {links.map((link) => (
                  <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="text-lg">
                    {link.label}
                  </Link>
                ))}
                <Link href="/wishlist" onClick={() => setOpen(false)}>
                  Saved works
                </Link>
                <Link href="/admin/login" onClick={() => setOpen(false)}>
                  Admin Login
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <div className={cn("border-t border-border/60", !searchOpen && "hidden")}>
        <form action="/gallery" className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3 sm:px-6">
          <LabelledSearch />
          <Button type="submit" variant="secondary">
            Search
          </Button>
          <Button type="button" variant="ghost" size="icon" aria-label="Close search" onClick={() => setSearchOpen(false)}>
            <X className="size-4" />
          </Button>
        </form>
      </div>
    </header>
  );
}

function LabelledSearch() {
  return (
    <div className="flex-1">
      <label htmlFor="header-search" className="sr-only">
        Search paintings
      </label>
      <Input id="header-search" name="search" placeholder="Search the collection" autoFocus />
    </div>
  );
}
