"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Label text displayed above the input */
  label?: string;
  /** Error message displayed below the input */
  error?: string;
  /** Hint text displayed below the input (hidden when error is present) */
  hint?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", label, error, hint, id, disabled, ...props }, ref) => {
    const inputId = id || React.useId();
    const errorId = error ? `${inputId}-error` : undefined;
    const hintId = hint && !error ? `${inputId}-hint` : undefined;

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className={cn(
              "text-xs font-medium uppercase tracking-wider text-charcoal-600",
              disabled && "opacity-50"
            )}
          >
            {label}
          </label>
        )}

        <input
          ref={ref}
          id={inputId}
          type={type}
          disabled={disabled}
          aria-invalid={!!error || undefined}
          aria-describedby={errorId || hintId || undefined}
          className={cn(
            "flex h-10 w-full px-3 py-2",
            "rounded-[var(--radius-md)]",
            "bg-white text-sm text-noir font-body",
            "border border-charcoal-200",
            "placeholder:text-charcoal-400",
            "transition-colors duration-150",
            "focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500",
            "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-pearl",
            error && "border-error focus:border-error focus:ring-error",
            className
          )}
          {...props}
        />

        {error && (
          <p id={errorId} className="text-xs text-error" role="alert">
            {error}
          </p>
        )}
        {hint && !error && (
          <p id={hintId} className="text-xs text-charcoal-400">
            {hint}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export { Input };
