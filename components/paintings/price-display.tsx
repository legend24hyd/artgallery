import { cn } from "@/lib/utils";
import { formatMoney } from "@/lib/utils/format";

export function PriceDisplay({
  amount,
  currency = "INR",
  className,
}: {
  amount: number;
  currency?: string;
  className?: string;
}) {
  return <span className={cn("font-medium tracking-wide", className)}>{formatMoney(Number(amount), currency)}</span>;
}
