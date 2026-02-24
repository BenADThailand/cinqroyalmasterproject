import * as React from "react";
import { cn } from "@/lib/cn";

/* ─── Status → Variant Mapping ─── */

type StatusVariant = "neutral" | "success" | "error" | "warning" | "gold";

const STATUS_MAP: Record<string, StatusVariant> = {
  /* Warning */
  PENDING: "warning",
  RESERVED: "warning",
  /* Success */
  ACTIVE: "success",
  CONFIRMED: "success",
  CONVERTED: "success",
  PAID: "success",
  /* Error */
  CANCELLED: "error",
  EXPIRED: "error",
  /* Gold */
  AVAILABLE: "gold",
  QUALIFIED: "gold",
  APPROVED: "gold",
};

const VARIANT_STYLES: Record<StatusVariant, { dot: string; text: string }> = {
  neutral: {
    dot: "bg-charcoal-400",
    text: "text-charcoal-500",
  },
  success: {
    dot: "bg-success",
    text: "text-success",
  },
  error: {
    dot: "bg-error",
    text: "text-error",
  },
  warning: {
    dot: "bg-warning",
    text: "text-warning",
  },
  gold: {
    dot: "bg-gold-500",
    text: "text-gold-600",
  },
};

/* ─── Types ─── */

export interface StatusBadgeProps {
  /** Status string — mapped to a variant color automatically */
  status: string;
  /** Additional className for the wrapper */
  className?: string;
}

/* ─── StatusBadge ─── */

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const normalized = status.toUpperCase().replace(/\s+/g, "_");
  const variant = STATUS_MAP[normalized] ?? "neutral";
  const styles = VARIANT_STYLES[variant];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5",
        "text-xs font-medium tracking-wide",
        styles.text,
        className
      )}
    >
      <span
        className={cn(
          "size-1.5 shrink-0 rounded-full",
          styles.dot
        )}
        aria-hidden="true"
      />
      {status}
    </span>
  );
}
