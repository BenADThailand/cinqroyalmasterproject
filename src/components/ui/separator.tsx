"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

export interface SeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Orientation of the separator */
  orientation?: "horizontal" | "vertical";
  /** Use the gold gradient variant */
  gold?: boolean;
  /** Decorative (default) or semantic separator */
  decorative?: boolean;
}

const Separator = React.forwardRef<HTMLDivElement, SeparatorProps>(
  (
    {
      className,
      orientation = "horizontal",
      gold = false,
      decorative = true,
      ...props
    },
    ref
  ) => (
    <div
      ref={ref}
      role={decorative ? "none" : "separator"}
      aria-orientation={decorative ? undefined : orientation}
      className={cn(
        "shrink-0",
        orientation === "horizontal"
          ? "h-px w-full"
          : "h-full w-px",
        gold
          ? "bg-gradient-to-r from-transparent via-gold-500 to-transparent"
          : "bg-charcoal-200",
        /* Vertical gold should gradient top-to-bottom */
        gold && orientation === "vertical" &&
          "bg-gradient-to-b from-transparent via-gold-500 to-transparent",
        className
      )}
      {...props}
    />
  )
);

Separator.displayName = "Separator";

export { Separator };
