import * as React from "react";
import { cn } from "@/lib/cn";

/* ─── Types ─── */

export interface TimelineItem {
  /** Title of the event */
  title: string;
  /** Optional description */
  description?: string;
  /** Date string or formatted date */
  date: string;
  /** Optional Lucide icon element */
  icon?: React.ReactNode;
}

export interface TimelineProps {
  /** List of timeline items, rendered newest first (top to bottom) */
  items: TimelineItem[];
  /** Additional className for the wrapper */
  className?: string;
}

/* ─── Timeline ─── */

export function Timeline({ items, className }: TimelineProps) {
  if (items.length === 0) {
    return (
      <p className={cn("text-sm text-charcoal-400 py-4", className)}>
        No activity to display.
      </p>
    );
  }

  return (
    <div className={cn("relative", className)}>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <div key={index} className="relative flex gap-4">
            {/* ─── Vertical Line + Dot ─── */}
            <div className="flex flex-col items-center">
              {/* Dot */}
              <div
                className={cn(
                  "relative z-10 flex size-7 shrink-0 items-center justify-center",
                  "rounded-full border-2 border-gold-500 bg-white"
                )}
              >
                {item.icon ? (
                  <span className="text-gold-600 [&_svg]:size-3.5">
                    {item.icon}
                  </span>
                ) : (
                  <span className="size-2 rounded-full bg-gold-500" />
                )}
              </div>

              {/* Connecting Line */}
              {!isLast && (
                <div className="w-px flex-1 bg-gold-300" />
              )}
            </div>

            {/* ─── Content ─── */}
            <div className={cn("pb-8", isLast && "pb-0")}>
              <div className="flex flex-col gap-0.5 pt-0.5">
                <p className="text-sm font-medium text-noir leading-snug">
                  {item.title}
                </p>
                {item.description && (
                  <p className="text-xs text-charcoal-500 leading-relaxed">
                    {item.description}
                  </p>
                )}
                <time className="mt-1 text-[11px] font-medium uppercase tracking-wider text-charcoal-400">
                  {item.date}
                </time>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
