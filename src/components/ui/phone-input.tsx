"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

export interface PhoneInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "onChange" | "value"> {
  /** Label text displayed above the input */
  label?: string;
  /** Error message displayed below the input */
  error?: string;
  /** Hint text displayed below the input */
  hint?: string;
  /** Country code prefix (default "+95") */
  countryCode?: string;
  /** Controlled value (phone number without country code) */
  value?: string;
  /** Called with the phone number (without country code) */
  onChange?: (value: string) => void;
}

const PhoneInput = React.forwardRef<HTMLInputElement, PhoneInputProps>(
  (
    {
      className,
      label,
      error,
      hint,
      countryCode = "+95",
      value,
      onChange,
      id,
      disabled,
      placeholder = "9 XXX XXX XXX",
      ...props
    },
    ref
  ) => {
    const inputId = id || React.useId();
    const errorId = error ? `${inputId}-error` : undefined;
    const hintId = hint && !error ? `${inputId}-hint` : undefined;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      /* Strip non-digits and spaces, allow formatting spaces */
      const raw = e.target.value.replace(/[^\d\s]/g, "");
      onChange?.(raw);
    };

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

        <div
          className={cn(
            "flex h-10 w-full overflow-hidden",
            "rounded-[var(--radius-md)]",
            "border border-charcoal-200",
            "bg-white",
            "transition-colors duration-150",
            "focus-within:border-gold-500 focus-within:ring-1 focus-within:ring-gold-500",
            disabled && "cursor-not-allowed opacity-50 bg-pearl",
            error && "border-error focus-within:border-error focus-within:ring-error"
          )}
        >
          {/* Country code prefix */}
          <div
            className={cn(
              "flex items-center justify-center shrink-0",
              "px-3 border-r border-charcoal-200",
              "bg-pearl",
              "text-sm font-medium text-charcoal-700 tabular-nums",
              "select-none"
            )}
            aria-hidden="true"
          >
            {countryCode}
          </div>

          {/* Phone number input */}
          <input
            ref={ref}
            id={inputId}
            type="tel"
            disabled={disabled}
            aria-invalid={!!error || undefined}
            aria-describedby={errorId || hintId || undefined}
            placeholder={placeholder}
            value={value}
            onChange={handleChange}
            className={cn(
              "flex-1 h-full px-3",
              "bg-transparent text-sm text-noir font-body tabular-nums",
              "placeholder:text-charcoal-400",
              "focus:outline-none",
              "disabled:cursor-not-allowed",
              className
            )}
            {...props}
          />
        </div>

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

PhoneInput.displayName = "PhoneInput";

export { PhoneInput };
