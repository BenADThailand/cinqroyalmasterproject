"use client";

import { cn } from "@/lib/cn";

export type UnitStatus = "available" | "reserved" | "sold";

export interface LedgerUnit {
  /** Display number for the unit cell */
  unitNumber: string;
  /** Availability status */
  status: UnitStatus;
  /** Optional unit title shown as tooltip */
  title?: string;
}

export interface AvailabilityLedgerProps {
  /** Array of units to display in the grid */
  units: LedgerUnit[];
  /** Called when a unit cell is clicked (e.g. for admin actions) */
  onUnitClick?: (unit: LedgerUnit) => void;
  /** Additional class names */
  className?: string;
}

const statusStyles: Record<UnitStatus, string> = {
  available: "bg-gold-500 text-noir border-gold-600",
  reserved: "bg-charcoal-400 text-ivory border-charcoal-500",
  sold: "bg-charcoal-700 text-charcoal-300 border-charcoal-800",
};

const statusLabel: Record<UnitStatus, string> = {
  available: "Available",
  reserved: "Reserved",
  sold: "Sold",
};

/**
 * Grid of 18 units showing availability at a glance.
 * Colour-coded cells: gold = available, mid-grey = reserved, dark = sold.
 */
export function AvailabilityLedger({
  units,
  onUnitClick,
  className,
}: AvailabilityLedgerProps) {
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {/* Grid */}
      <div className="grid grid-cols-6 gap-1.5 sm:gap-2">
        {units.map((unit) => {
          const isClickable = !!onUnitClick;

          return (
            <button
              key={unit.unitNumber}
              type="button"
              disabled={!isClickable}
              onClick={() => onUnitClick?.(unit)}
              title={unit.title ?? `Unit ${unit.unitNumber} — ${statusLabel[unit.status]}`}
              aria-label={`Unit ${unit.unitNumber}, ${statusLabel[unit.status]}${unit.title ? `, ${unit.title}` : ""}`}
              className={cn(
                "flex flex-col items-center justify-center",
                "rounded-[var(--radius-sm)] border",
                "aspect-square min-h-[44px]",
                "font-body text-xs font-medium tabular-nums",
                "transition-all duration-150",
                statusStyles[unit.status],
                isClickable && [
                  "cursor-pointer",
                  "hover:scale-105 hover:shadow-card",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500",
                ],
                !isClickable && "cursor-default",
              )}
            >
              <span className="text-sm font-semibold leading-none">
                {unit.unitNumber}
              </span>
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-5">
        {(["available", "reserved", "sold"] as const).map((status) => (
          <div key={status} className="flex items-center gap-1.5">
            <span
              className={cn(
                "inline-block h-2.5 w-2.5 rounded-[1px] border",
                statusStyles[status],
              )}
              aria-hidden="true"
            />
            <span className="font-body text-xs text-charcoal-600">
              {statusLabel[status]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
