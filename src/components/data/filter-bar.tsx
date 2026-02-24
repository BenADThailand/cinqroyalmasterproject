"use client";

import * as React from "react";
import { Search, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

/* ─── Types ─── */

export interface FilterOption {
  label: string;
  value: string;
}

export interface FilterDefinition {
  /** Display label for the filter dropdown */
  label: string;
  /** Available options */
  options: FilterOption[];
}

export interface FilterBarProps {
  /** Placeholder text for the search input */
  searchPlaceholder?: string;
  /** Filter dropdown definitions */
  filters?: FilterDefinition[];
  /** Callback when search text changes */
  onSearchChange?: (value: string) => void;
  /** Callback when a filter value changes: (filterIndex, selectedValue) */
  onFilterChange?: (filterIndex: number, value: string) => void;
  /** Callback to reset all filters and search */
  onReset?: () => void;
  /** Additional className for the wrapper */
  className?: string;
}

/* ─── FilterBar ─── */

export function FilterBar({
  searchPlaceholder = "Search...",
  filters = [],
  onSearchChange,
  onFilterChange,
  onReset,
  className,
}: FilterBarProps) {
  const [search, setSearch] = React.useState("");
  const [selectedFilters, setSelectedFilters] = React.useState<Record<number, string>>({});

  const hasActiveFilters =
    search.length > 0 || Object.values(selectedFilters).some((v) => v !== "");

  function handleSearchChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    setSearch(value);
    onSearchChange?.(value);
  }

  function handleFilterChange(index: number, value: string) {
    setSelectedFilters((prev) => ({ ...prev, [index]: value }));
    onFilterChange?.(index, value);
  }

  function handleReset() {
    setSearch("");
    setSelectedFilters({});
    onSearchChange?.("");
    filters.forEach((_, i) => onFilterChange?.(i, ""));
    onReset?.();
  }

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-3",
        "rounded-[var(--radius-md)]",
        "border border-charcoal-200",
        "bg-white",
        "px-4 py-3",
        className
      )}
    >
      {/* ─── Search Input ─── */}
      <div className="relative flex-1 min-w-[200px]">
        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-charcoal-400 pointer-events-none" />
        <input
          type="text"
          value={search}
          onChange={handleSearchChange}
          placeholder={searchPlaceholder}
          className={cn(
            "w-full h-9 pl-9 pr-3",
            "rounded-[var(--radius-sm)]",
            "bg-ivory text-sm text-noir font-body",
            "border border-charcoal-200",
            "placeholder:text-charcoal-400",
            "transition-colors duration-150",
            "focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500"
          )}
        />
      </div>

      {/* ─── Filter Dropdowns ─── */}
      {filters.map((filter, index) => (
        <div key={index} className="relative">
          <select
            value={selectedFilters[index] ?? ""}
            onChange={(e) => handleFilterChange(index, e.target.value)}
            className={cn(
              "h-9 appearance-none pl-3 pr-8",
              "rounded-[var(--radius-sm)]",
              "bg-ivory text-sm text-noir font-body",
              "border border-charcoal-200",
              "transition-colors duration-150",
              "focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500",
              "cursor-pointer",
              /* Muted label when no value selected */
              !selectedFilters[index] && "text-charcoal-500"
            )}
          >
            <option value="">{filter.label}</option>
            {filter.options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 size-3.5 text-charcoal-400 pointer-events-none" />
        </div>
      ))}

      {/* ─── Reset Button ─── */}
      {hasActiveFilters && (
        <button
          type="button"
          onClick={handleReset}
          className={cn(
            "inline-flex items-center gap-1.5",
            "h-9 px-3",
            "rounded-[var(--radius-sm)]",
            "text-xs font-medium uppercase tracking-wider",
            "text-charcoal-600",
            "border border-charcoal-200",
            "bg-transparent",
            "transition-colors duration-150",
            "hover:bg-pearl hover:text-noir",
            "focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500",
            "cursor-pointer"
          )}
        >
          <X className="size-3.5" />
          Reset
        </button>
      )}
    </div>
  );
}
