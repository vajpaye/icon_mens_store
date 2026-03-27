"use client";
import { cn } from "@/lib/utils";
import { SelectHTMLAttributes, forwardRef } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { label: string; value: string }[];
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, className, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label className="text-xs font-semibold tracking-widest uppercase text-muted">
            {label}
          </label>
        )}
        <select
          ref={ref}
          className={cn(
            "w-full px-3.5 py-2.5 rounded border border-[#e2d9c8] bg-white text-ink text-sm focus:outline-none focus:border-warm transition-colors",
            error && "border-rust",
            className
          )}
          {...props}
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        {error && <p className="text-xs text-rust">{error}</p>}
      </div>
    );
  }
);
Select.displayName = "Select";
