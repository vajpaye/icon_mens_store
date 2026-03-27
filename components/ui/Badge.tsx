"use client";
import { cn } from "@/lib/utils";

type BadgeVariant = "new" | "sale" | "bestseller" | "default";

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variants: Record<BadgeVariant, string> = {
  new: "bg-ink text-cream",
  sale: "bg-rust text-white",
  bestseller: "bg-warm text-ink",
  default: "bg-muted text-white",
};

export function Badge({ variant = "default", children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-block text-[10px] font-semibold tracking-[2px] uppercase px-2.5 py-1 rounded-sm",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
