"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAdmin } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/paintings", label: "All Paintings" },
  { href: "/admin/paintings/new", label: "Add Painting" },
  { href: "/admin/paintings/reorder", label: "Reorder" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/enquiries", label: "Enquiries" },
  { href: "/admin/customers", label: "Customers" },
  { href: "/admin/settings", label: "Settings" },
];

export function AdminSidebar() {
  const pathname = usePathname();
  return (
    <aside className="flex w-full flex-col bg-sidebar text-sidebar-foreground md:min-h-screen md:w-64">
      <div className="border-b border-sidebar-border px-5 py-6">
        <p className="text-xs uppercase tracking-[0.24em] text-sidebar-primary">Studio</p>
        <p className="mt-1 font-heading text-2xl">Atelier</p>
      </div>
      <nav className="flex flex-1 flex-col gap-1 p-3" aria-label="Admin">
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "rounded-md px-3 py-2 text-sm hover:bg-sidebar-accent",
              pathname === item.href && "bg-sidebar-accent",
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <form action={logoutAdmin} className="p-4">
        <Button type="submit" variant="secondary" className="w-full">
          Sign out
        </Button>
      </form>
    </aside>
  );
}
