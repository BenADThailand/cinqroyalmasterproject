"use client";

import { useState, useEffect, useMemo } from "react";
import { Link } from "@/i18n/routing";
import { DataTable } from "@/components/data/data-table";
import { StatusBadge } from "@/components/data/status-badge";
import { Button } from "@/components/ui/button";
import { createColumnHelper } from "@tanstack/react-table";
import { Pencil, Eye } from "lucide-react";
import { cn } from "@/lib/cn";

/* ─── Types ─── */

interface AdminUnit {
  id: string;
  unitNumber: number;
  titleEn: string;
  status: string;
  viewingRequests: { id: string }[];
}

/* ─── Columns ─── */

const columnHelper = createColumnHelper<AdminUnit>();

const columns = [
  columnHelper.accessor("unitNumber", {
    header: "#",
    cell: (info) => (
      <span className="font-heading font-bold text-gold-500">
        {info.getValue()}
      </span>
    ),
    size: 60,
  }),
  columnHelper.accessor("titleEn", {
    header: "Title",
    cell: (info) => (
      <span className="font-medium text-noir">{info.getValue()}</span>
    ),
  }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: (info) => <StatusBadge status={info.getValue()} />,
  }),
  columnHelper.display({
    id: "pendingViewings",
    header: "Pending Viewings",
    size: 130,
    cell: (info) => (
      <span>{info.row.original.viewingRequests.length}</span>
    ),
  }),
  columnHelper.display({
    id: "actions",
    header: "Actions",
    cell: (info) => (
      <div className="flex items-center gap-1">
        <Link href={`/admin/units/${info.row.original.id}/edit`}>
          <Button variant="ghost" size="sm">
            <Pencil className="h-3.5 w-3.5" />
            Edit
          </Button>
        </Link>
        <Link href={`/admin/units/${info.row.original.id}/edit`}>
          <Button variant="ghost" size="sm">
            <Eye className="h-3.5 w-3.5" />
          </Button>
        </Link>
      </div>
    ),
  }),
];

/* ─── Status Tabs ─── */

const STATUS_TABS = ["All", "AVAILABLE", "RESERVED", "SOLD"] as const;

export default function UnitsPage() {
  const [units, setUnits] = useState<AdminUnit[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<string>("All");

  useEffect(() => {
    fetch("/api/admin/units")
      .then((res) => res.json())
      .then((data) => {
        setUnits(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filteredUnits = useMemo(() => {
    if (activeTab === "All") return units;
    return units.filter((u) => u.status === activeTab);
  }, [units, activeTab]);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="font-heading text-2xl font-bold text-noir">
          Unit Management
        </h1>
        <p className="mt-1 font-body text-sm text-charcoal-500">
          Manage all 18 residences across the Cinq Royal estate
        </p>
      </div>

      {/* Status Tabs */}
      <div className="flex items-center gap-1 rounded-sm border border-charcoal-200 bg-white p-1">
        {STATUS_TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={cn(
              "rounded-sm px-4 py-2 text-sm font-medium transition-colors",
              activeTab === tab
                ? "bg-noir text-ivory"
                : "text-charcoal-500 hover:bg-pearl hover:text-noir"
            )}
          >
            {tab === "All" ? "All" : tab.charAt(0) + tab.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      {/* Data Table */}
      <DataTable columns={columns} data={filteredUnits} />
    </div>
  );
}
