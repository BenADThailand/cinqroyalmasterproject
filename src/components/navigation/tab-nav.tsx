"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

export interface Tab {
  /** Display label */
  label: string;
  /** Unique value identifier */
  value: string;
}

export interface TabNavProps {
  /** Available tabs */
  tabs: Tab[];
  /** Currently active tab value */
  activeTab: string;
  /** Callback when a tab is selected */
  onChange: (value: string) => void;
  /** Additional class names for the outer container */
  className?: string;
}

/**
 * Horizontal tab navigation with gold bottom-border on the active tab.
 * Renders a semantic tablist with keyboard navigation support.
 */
export function TabNav({ tabs, activeTab, onChange, className }: TabNavProps) {
  const handleKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLButtonElement>) => {
      const currentIndex = tabs.findIndex((t) => t.value === activeTab);
      let nextIndex: number | null = null;

      if (event.key === "ArrowRight") {
        nextIndex = (currentIndex + 1) % tabs.length;
      } else if (event.key === "ArrowLeft") {
        nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = tabs.length - 1;
      }

      if (nextIndex !== null) {
        event.preventDefault();
        onChange(tabs[nextIndex].value);
      }
    },
    [tabs, activeTab, onChange],
  );

  return (
    <div
      className={cn(
        "flex items-center gap-0 border-b border-charcoal-200",
        className,
      )}
      role="tablist"
      aria-orientation="horizontal"
    >
      {tabs.map((tab) => {
        const isActive = tab.value === activeTab;

        return (
          <button
            key={tab.value}
            role="tab"
            id={`tab-${tab.value}`}
            aria-selected={isActive}
            aria-controls={`tabpanel-${tab.value}`}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(tab.value)}
            onKeyDown={handleKeyDown}
            className={cn(
              "relative px-5 py-3 text-sm font-body font-medium tracking-wide",
              "transition-colors duration-200 cursor-pointer",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500",
              isActive
                ? "text-noir"
                : "text-charcoal-500 hover:text-charcoal-700",
            )}
          >
            {tab.label}

            {/* Gold bottom border for active tab */}
            {isActive && (
              <span
                className="absolute inset-x-0 -bottom-px h-0.5 bg-gold-500"
                aria-hidden="true"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
