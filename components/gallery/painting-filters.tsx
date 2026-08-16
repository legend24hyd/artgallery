"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import type { Category } from "@/types/database";

export function PaintingFilters({
  categories,
  media,
}: {
  categories: Category[];
  media: string[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [pending, start] = useTransition();

  function update(next: Record<string, string | undefined>) {
    const search = new URLSearchParams(params.toString());
    Object.entries(next).forEach(([key, value]) => {
      if (!value) search.delete(key);
      else search.set(key, value);
    });
    search.delete("page");
    start(() => router.push(`${pathname}?${search.toString()}`));
  }

  return (
    <form
      className="grid gap-4 md:grid-cols-2 xl:grid-cols-6"
      onSubmit={(e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        update({
          search: String(form.get("search") || "") || undefined,
          minPrice: String(form.get("minPrice") || "") || undefined,
          maxPrice: String(form.get("maxPrice") || "") || undefined,
        });
      }}
    >
      <div className="grid gap-2 xl:col-span-2">
        <Label htmlFor="search">Search</Label>
        <div className="flex gap-2">
          <Input
            id="search"
            name="search"
            defaultValue={params.get("search") ?? ""}
            placeholder="Name, medium, artist…"
          />
          {(params.get("search") || params.get("category")) && (
            <Button type="button" variant="outline" onClick={() => router.push(pathname)}>
              Clear
            </Button>
          )}
        </div>
      </div>
      <FilterSelect
        label="Collection"
        value={params.get("category") ?? ""}
        onChange={(v) => update({ category: v })}
        options={[{ value: "", label: "All" }, ...categories.map((c) => ({ value: c.slug, label: c.name }))]}
      />
      <FilterSelect
        label="Medium"
        value={params.get("medium") ?? ""}
        onChange={(v) => update({ medium: v })}
        options={[{ value: "", label: "All" }, ...media.map((m) => ({ value: m, label: m }))]}
      />
      <FilterSelect
        label="Availability"
        value={params.get("availability") ?? "all"}
        onChange={(v) => update({ availability: v === "all" ? undefined : v })}
        options={[
          { value: "all", label: "All" },
          { value: "available", label: "Available" },
          { value: "sold", label: "Sold" },
        ]}
      />
      <FilterSelect
        label="Orientation"
        value={params.get("orientation") ?? ""}
        onChange={(v) => update({ orientation: v })}
        options={[
          { value: "", label: "All" },
          { value: "portrait", label: "Portrait" },
          { value: "landscape", label: "Landscape" },
          { value: "square", label: "Square" },
        ]}
      />
      <div className="grid grid-cols-2 gap-2">
        <div className="grid gap-2">
          <Label htmlFor="minPrice">Min price</Label>
          <Input id="minPrice" name="minPrice" type="number" min={0} defaultValue={params.get("minPrice") ?? ""} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="maxPrice">Max price</Label>
          <Input id="maxPrice" name="maxPrice" type="number" min={0} defaultValue={params.get("maxPrice") ?? ""} />
        </div>
      </div>
      <FilterSelect
        label="Sort"
        value={params.get("sort") ?? "featured"}
        onChange={(v) => update({ sort: v })}
        options={[
          { value: "featured", label: "Featured" },
          { value: "newest", label: "Newest" },
          { value: "price_asc", label: "Price: Low to High" },
          { value: "price_desc", label: "Price: High to Low" },
          { value: "name_asc", label: "Name A–Z" },
        ]}
      />
      <div className="flex items-end">
        <Button type="submit" variant="secondary" disabled={pending}>
          Apply
        </Button>
      </div>
    </form>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="grid gap-2">
      <Label>{label}</Label>
      <Select value={value || "all"} onValueChange={(v) => onChange(!v || v === "all" ? "" : v)}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder={label} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value || "all"} value={option.value || "all"}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
