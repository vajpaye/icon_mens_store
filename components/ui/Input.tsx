"use client";
import { cn } from "@/lib/utils";
import { InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label className="text-xs font-semibold tracking-widest uppercase text-muted">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={cn(
            "w-full px-3.5 py-2.5 rounded border border-[#e2d9c8] bg-white text-ink text-sm placeholder:text-muted/50 focus:outline-none focus:border-warm transition-colors",
            error && "border-rust",
            className
          )}
          {...props}
        />
        {error && <p className="text-xs text-rust">{error}</p>}
      </div>
    );
  }
);
Input.displayName = "Input";
