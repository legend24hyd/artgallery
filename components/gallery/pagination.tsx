import Link from "next/link";
import { paginationRange } from "@/lib/gallery/query";
import { cn } from "@/lib/utils";

export function GalleryPagination({
  page,
  totalPages,
  basePath,
  search,
}: {
  page: number;
  totalPages: number;
  basePath: string;
  search: URLSearchParams | Record<string, string | string[] | undefined>;
}) {
  if (totalPages <= 1) return null;
  const params = search instanceof URLSearchParams ? new URLSearchParams(search) : new URLSearchParams();
  if (!(search instanceof URLSearchParams)) {
    Object.entries(search).forEach(([key, value]) => {
      if (!value || key === "page") return;
      params.set(key, Array.isArray(value) ? value[0] : value);
    });
  }
  params.delete("page");

  function href(n: number) {
    const next = new URLSearchParams(params);
    if (n > 1) next.set("page", String(n));
    const q = next.toString();
    return q ? `${basePath}?${q}` : basePath;
  }

  const pages = paginationRange(page, totalPages);

  return (
    <nav aria-label="Gallery pagination" className="flex flex-wrap items-center justify-center gap-2 pt-12">
      <Link
        href={href(Math.max(1, page - 1))}
        aria-disabled={page === 1}
        className={cn("px-3 py-1 text-sm", page === 1 && "pointer-events-none opacity-40")}
      >
        Previous
      </Link>
      {pages.map((n, i) => {
        const prev = pages[i - 1];
        return (
          <span key={n} className="flex items-center gap-2">
            {prev && n - prev > 1 ? <span className="px-1 text-muted-foreground">…</span> : null}
            <Link
              href={href(n)}
              aria-current={n === page ? "page" : undefined}
              className={cn(
                "min-w-8 px-2 py-1 text-center text-sm",
                n === page && "bg-foreground text-background",
              )}
            >
              {n}
            </Link>
          </span>
        );
      })}
      <Link
        href={href(Math.min(totalPages, page + 1))}
        aria-disabled={page === totalPages}
        className={cn("px-3 py-1 text-sm", page === totalPages && "pointer-events-none opacity-40")}
      >
        Next
      </Link>
    </nav>
  );
}
