"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

export interface StepIndicatorProps {
  /** Labels for each step (1-indexed display) */
  steps: string[];
  /** Current step index (0-based) */
  currentStep: number;
  /** Additional class names for the outer container */
  className?: string;
}

/**
 * Registration wizard step indicator.
 * Shows numbered steps with labels. Current step is highlighted in gold,
 * completed steps display a checkmark, and future steps are dimmed.
 */
export function StepIndicator({ steps, currentStep, className }: StepIndicatorProps) {
  return (
    <nav className={cn("w-full", className)} aria-label="Registration progress">
      <ol className="flex items-center" role="list">
        {steps.map((label, index) => {
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;
          const isFuture = index > currentStep;

          return (
            <li
              key={index}
              className={cn(
                "flex flex-1 items-center",
                index < steps.length - 1 && "after:flex-1",
              )}
            >
              <div className="flex flex-col items-center gap-2 relative w-full">
                {/* Connector line (before the circle, except for the first step) */}
                {index > 0 && (
                  <span
                    className={cn(
                      "absolute top-4 right-1/2 -translate-y-1/2 h-px w-full",
                      isCompleted || isCurrent
                        ? "bg-gold-500"
                        : "bg-charcoal-200",
                    )}
                    aria-hidden="true"
                  />
                )}

                {/* Connector line (after the circle, except for the last step) */}
                {index < steps.length - 1 && (
                  <span
                    className={cn(
                      "absolute top-4 left-1/2 -translate-y-1/2 h-px w-full",
                      isCompleted
                        ? "bg-gold-500"
                        : "bg-charcoal-200",
                    )}
                    aria-hidden="true"
                  />
                )}

                {/* Step circle */}
                <div
                  className={cn(
                    "relative z-10 flex items-center justify-center",
                    "size-8 rounded-full border-2 text-xs font-body font-semibold",
                    "transition-colors duration-200",
                    isCompleted && "bg-gold-500 border-gold-500 text-noir",
                    isCurrent && "bg-ivory border-gold-500 text-gold-600",
                    isFuture && "bg-ivory border-charcoal-200 text-charcoal-400",
                  )}
                  aria-current={isCurrent ? "step" : undefined}
                >
                  {isCompleted ? (
                    <Check size={14} strokeWidth={3} aria-hidden="true" />
                  ) : (
                    <span>{index + 1}</span>
                  )}
                </div>

                {/* Step label */}
                <span
                  className={cn(
                    "text-xs font-body font-medium tracking-wide text-center leading-tight",
                    "max-w-[100px]",
                    isCompleted && "text-charcoal-700",
                    isCurrent && "text-gold-600 font-semibold",
                    isFuture && "text-charcoal-400",
                  )}
                >
                  {label}
                </span>
              </div>
            </li>
          );
        })}
      </ol>

      {/* Accessible status */}
      <div className="sr-only" aria-live="polite">
        Step {currentStep + 1} of {steps.length}: {steps[currentStep]}
      </div>
    </nav>
  );
}
