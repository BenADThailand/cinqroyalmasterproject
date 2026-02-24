"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

export interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Current progress value (0-100) */
  value: number;
  /** Maximum value (default 100) */
  max?: number;
  /** Accessible label */
  label?: string;
  /** Show the percentage text */
  showValue?: boolean;
}

const ProgressBar = React.forwardRef<HTMLDivElement, ProgressBarProps>(
  ({ className, value, max = 100, label, showValue = false, ...props }, ref) => {
    const percentage = Math.min(100, Math.max(0, (value / max) * 100));

    return (
      <div className={cn("flex flex-col gap-1.5", className)} ref={ref} {...props}>
        {(label || showValue) && (
          <div className="flex items-center justify-between">
            {label && (
              <span className="text-xs font-medium uppercase tracking-wider text-charcoal-600">
                {label}
              </span>
            )}
            {showValue && (
              <span className="text-xs tabular-nums text-charcoal-500">
                {Math.round(percentage)}%
              </span>
            )}
          </div>
        )}

        <div
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={max}
          aria-label={label || "Progress"}
          className="relative h-1 w-full overflow-hidden rounded-full bg-charcoal-100"
        >
          <div
            className="h-full rounded-full bg-gold-500 transition-[width] duration-500 ease-out"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    );
  }
);

ProgressBar.displayName = "ProgressBar";

export { ProgressBar };
