"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Label text displayed above the textarea */
  label?: string;
  /** Error message displayed below the textarea */
  error?: string;
  /** Hint text displayed below the textarea (hidden when error is present) */
  hint?: string;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, hint, id, disabled, ...props }, ref) => {
    const textareaId = id || React.useId();
    const errorId = error ? `${textareaId}-error` : undefined;
    const hintId = hint && !error ? `${textareaId}-hint` : undefined;

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={textareaId}
            className={cn(
              "text-xs font-medium uppercase tracking-wider text-charcoal-600",
              disabled && "opacity-50"
            )}
          >
            {label}
          </label>
        )}

        <textarea
          ref={ref}
          id={textareaId}
          disabled={disabled}
          aria-invalid={!!error || undefined}
          aria-describedby={errorId || hintId || undefined}
          className={cn(
            "flex min-h-[100px] w-full px-3 py-2",
            "rounded-[var(--radius-md)]",
            "bg-white text-sm text-noir font-body",
            "border border-charcoal-200",
            "placeholder:text-charcoal-400",
            "transition-colors duration-150",
            "resize-y",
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

Textarea.displayName = "Textarea";

export { Textarea };
