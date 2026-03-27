"use client";
import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "whatsapp" | "destructive";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
}

const variants = {
  primary: "bg-ink text-cream hover:bg-ink/90",
  secondary: "bg-warm text-ink hover:bg-warm/90",
  ghost: "bg-transparent border border-[#e2d9c8] text-ink hover:bg-ink/5",
  whatsapp: "bg-[#25D366] text-white hover:bg-[#1ebe5b]",
  destructive: "bg-rust text-white hover:bg-rust/90",
};

const sizes = {
  sm: "text-xs px-3 py-1.5 gap-1.5",
  md: "text-sm px-4 py-2.5 gap-2",
  lg: "text-sm px-6 py-3.5 gap-2.5 tracking-wide uppercase font-semibold",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded font-medium transition-all duration-150 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
