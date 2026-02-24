"use client";

import * as React from "react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table";
import { ArrowUp, ArrowDown, ArrowUpDown } from "lucide-react";
import { cn } from "@/lib/cn";

/* ─── Types ─── */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export interface DataTableProps<TData> {
  /** Column definitions for TanStack Table */
  columns: ColumnDef<TData, any>[];
  /** Data array to render */
  data: TData[];
  /** Optional click handler for rows */
  onRowClick?: (row: TData) => void;
  /** Additional className for the wrapper */
  className?: string;
}

/* ─── Sort Icon ─── */

function SortIcon({ direction }: { direction: false | "asc" | "desc" }) {
  if (direction === "asc") {
    return <ArrowUp className="size-3.5 text-gold-500" />;
  }
  if (direction === "desc") {
    return <ArrowDown className="size-3.5 text-gold-500" />;
  }
  return <ArrowUpDown className="size-3.5 text-charcoal-400 opacity-0 group-hover:opacity-100 transition-opacity" />;
}

/* ─── DataTable ─── */

export function DataTable<TData>({
  columns,
  data,
  onRowClick,
  className,
}: DataTableProps<TData>) {
  const [sorting, setSorting] = React.useState<SortingState>([]);

  const table = useReactTable({
    data,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div
      className={cn(
        "w-full overflow-x-auto",
        "rounded-[var(--radius-md)]",
        "border border-charcoal-200",
        "bg-white",
        className
      )}
    >
      <table className="w-full border-collapse text-sm">
        {/* ─── Header ─── */}
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id} className="bg-charcoal-900">
              {headerGroup.headers.map((header) => {
                const canSort = header.column.getCanSort();

                return (
                  <th
                    key={header.id}
                    className={cn(
                      "px-4 py-3 text-left",
                      "text-xs font-medium uppercase tracking-wider text-ivory",
                      "border-b border-charcoal-700",
                      canSort && "cursor-pointer select-none group"
                    )}
                    onClick={canSort ? header.column.getToggleSortingHandler() : undefined}
                    style={{ width: header.getSize() !== 150 ? header.getSize() : undefined }}
                  >
                    {header.isPlaceholder ? null : (
                      <div className="flex items-center gap-1.5">
                        {flexRender(header.column.columnDef.header, header.getContext())}
                        {canSort && <SortIcon direction={header.column.getIsSorted()} />}
                      </div>
                    )}
                  </th>
                );
              })}
            </tr>
          ))}
        </thead>

        {/* ─── Body ─── */}
        <tbody>
          {table.getRowModel().rows.length > 0 ? (
            table.getRowModel().rows.map((row) => (
              <tr
                key={row.id}
                className={cn(
                  "border-b border-charcoal-100 last:border-b-0",
                  "transition-colors duration-100",
                  "hover:bg-pearl",
                  onRowClick && "cursor-pointer"
                )}
                onClick={() => onRowClick?.(row.original)}
              >
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    className="px-4 py-3 text-sm text-charcoal-800"
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={columns.length}
                className="px-4 py-12 text-center text-sm text-charcoal-400"
              >
                No results found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
