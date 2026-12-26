import { CAPABILITY_LABELS, type CapabilityStatus } from "@/types/dhritam";
import { cn } from "@/lib/cn";

interface StatusBadgeProps {
  status: CapabilityStatus;
  className?: string;
}

/**
 * badge-promo per DESIGN-nike.md:
 * canvas background (#ffffff), 1px hairline (#cacacb), ink text (#111111),
 * caption-sm (12px weight 500), pill shape (rounded-full), 4px 12px padding.
 * Semantic indicator dot uses #007d48 (success) for prototype-available items.
 */
export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "type-caption-sm inline-flex items-center gap-1.5 rounded-full border border-[#cacacb] bg-[#ffffff] px-[12px] py-[4px] text-[#111111]",
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "h-2 w-2 rounded-full",
          status === "available" ? "bg-[#007d48]" : "bg-[#9e9ea0]"
        )}
      />
      <span>{CAPABILITY_LABELS[status]}</span>
    </span>
  );
}
