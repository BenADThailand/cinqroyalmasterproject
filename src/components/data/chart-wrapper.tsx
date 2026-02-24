"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

/* ─── Chart Theme Tokens ─── */

/**
 * Consistent Recharts theme values for Cinq Royal.
 * Import and spread into Recharts components as needed.
 *
 * Usage:
 *   import { CHART_THEME } from "@/components/data/chart-wrapper";
 *   <Line stroke={CHART_THEME.primary} />
 *   <CartesianGrid stroke={CHART_THEME.grid} />
 */
export const CHART_THEME = {
  /** Primary data color — gold-500 */
  primary: "var(--color-gold-500)",
  /** Secondary data color — charcoal-400 */
  secondary: "var(--color-charcoal-400)",
  /** Grid line color — charcoal-200 */
  grid: "var(--color-charcoal-200)",
  /** Axis tick color */
  axis: "var(--color-charcoal-400)",
  /** Tooltip background */
  tooltipBg: "var(--color-charcoal-900)",
  /** Tooltip text */
  tooltipText: "var(--color-ivory)",
} as const;

/* ─── Types ─── */

export interface ChartWrapperProps {
  /** Optional title displayed above the chart */
  title?: string;
  /** The Recharts component(s) to render inside */
  children: React.ReactNode;
  /** Additional className for the outer container */
  className?: string;
}

/* ─── ChartWrapper ─── */

export function ChartWrapper({ title, children, className }: ChartWrapperProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-md)]",
        "border border-charcoal-200",
        "bg-ivory",
        "p-5",
        className
      )}
    >
      {title && (
        <h3 className="mb-4 text-xs font-medium uppercase tracking-wider text-charcoal-600">
          {title}
        </h3>
      )}

      <div className="w-full">{children}</div>
    </div>
  );
}
