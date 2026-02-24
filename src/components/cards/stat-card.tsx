import { type LucideIcon, TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/cn";

export interface StatCardProps {
  /** Descriptive label for the statistic */
  label: string;
  /** The primary display value (number, currency, etc.) */
  value: string | number;
  /** Optional Lucide icon component */
  icon?: LucideIcon;
  /** Trend direction */
  trend?: "up" | "down";
  /** Trend percentage or descriptive value (e.g. "12%" or "+5") */
  trendValue?: string;
  /** Additional class names */
  className?: string;
}

export function StatCard({
  label,
  value,
  icon: Icon,
  trend,
  trendValue,
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "rounded-sm border border-charcoal-200 bg-ivory p-5",
        "shadow-card",
        className
      )}
    >
      <div className="flex items-start justify-between">
        {/* Value & label */}
        <div>
          <p className="font-heading text-[2.25rem] font-bold leading-tight text-gold-500">
            {value}
          </p>
          <p className="mt-1 font-body text-sm font-medium text-charcoal-500">
            {label}
          </p>
        </div>

        {/* Icon */}
        {Icon && (
          <div className="rounded-sm bg-pearl p-2.5">
            <Icon className="size-5 text-charcoal-400" aria-hidden="true" />
          </div>
        )}
      </div>

      {/* Trend indicator */}
      {trend && trendValue && (
        <div className="mt-4 flex items-center gap-1.5 border-t border-charcoal-100 pt-3">
          {trend === "up" ? (
            <TrendingUp
              className="size-4 text-success"
              aria-hidden="true"
            />
          ) : (
            <TrendingDown
              className="size-4 text-error"
              aria-hidden="true"
            />
          )}
          <span
            className={cn(
              "font-body text-sm font-medium",
              trend === "up" ? "text-success" : "text-error"
            )}
          >
            {trendValue}
          </span>
        </div>
      )}
    </div>
  );
}
