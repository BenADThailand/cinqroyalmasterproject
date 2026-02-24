"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const badgeVariants = cva(
  [
    "inline-flex items-center gap-1",
    "rounded-[var(--radius-sm)]",
    "px-2 py-0.5",
    "text-[11px] font-medium uppercase tracking-wider leading-tight",
    "border",
    "whitespace-nowrap",
    "transition-colors duration-150",
  ],
  {
    variants: {
      variant: {
        default: [
          "bg-pearl text-charcoal-700",
          "border-charcoal-200",
        ],
        success: [
          "bg-success/10 text-success",
          "border-success/20",
        ],
        warning: [
          "bg-warning/10 text-warning",
          "border-warning/20",
        ],
        error: [
          "bg-error/10 text-error",
          "border-error/20",
        ],
        gold: [
          "bg-gold-200/40 text-gold-600",
          "border-gold-300",
        ],
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, ...props }, ref) => (
    <span
      ref={ref}
      className={cn(badgeVariants({ variant, className }))}
      {...props}
    />
  )
);

Badge.displayName = "Badge";

export { Badge, badgeVariants };
