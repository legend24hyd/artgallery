import { cn } from "@/lib/utils";

export function StatusBadge({
  label,
  tone = "neutral",
}: {
  label: string;
  tone?: "neutral" | "success" | "warning" | "danger";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] uppercase tracking-[0.18em]",
        tone === "success" && "border-emerald-800/20 bg-emerald-50 text-emerald-900",
        tone === "warning" && "border-amber-800/20 bg-amber-50 text-amber-950",
        tone === "danger" && "border-stone-400 bg-stone-100 text-stone-700",
        tone === "neutral" && "border-border bg-muted text-muted-foreground",
      )}
    >
      <span
        aria-hidden
        className={cn(
          "size-1.5 rounded-full",
          tone === "success" && "bg-emerald-700",
          tone === "warning" && "bg-amber-700",
          tone === "danger" && "bg-stone-500",
          tone === "neutral" && "bg-stone-400",
        )}
      />
      {label}
    </span>
  );
}
