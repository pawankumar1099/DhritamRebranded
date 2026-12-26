import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "outline-on-image";
type ButtonSize = "md" | "sm";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "bg-[#111111] text-[#ffffff] hover:bg-[#2a2a2d]",
  secondary: "bg-[#f5f5f5] text-[#111111] hover:bg-[#e8e8e9]",
  "outline-on-image": "bg-[#ffffff] text-[#111111] hover:bg-[#f2f2f2]",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: "h-[48px] px-[32px] py-[12px] text-[16px] leading-[1.5]",
  sm: "h-[40px] px-[20px] py-[8px] text-[14px] leading-[1.5]",
};

/**
 * ButtonLink strictly adhering to DESIGN-nike.md:
 * Pill geometry (rounded-full / 30px), pure #111111 / #f5f5f5 / #ffffff surfaces,
 * zero drop-shadow, and Nike tap collapse active feedback (scale 0.5 + opacity 0.5).
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-full font-medium transition-all duration-200 hover:-translate-y-[1px] active:translate-y-0 active:scale-50 active:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
    >
      {children}
    </Link>
  );
}
