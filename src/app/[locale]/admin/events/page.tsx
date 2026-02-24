"use client";

import { useState, useEffect } from "react";
import { Link } from "@/i18n/routing";
import { DataTable } from "@/components/data/data-table";
import { StatusBadge } from "@/components/data/status-badge";
import { Button } from "@/components/ui/button";
import { createColumnHelper } from "@tanstack/react-table";
import { Plus, Pencil, Eye } from "lucide-react";

/* ─── Types ─── */

interface AdminEvent {
  id: string;
  titleEn: string;
  startDate: string;
  location: string;
  registrations: { id: string }[];
  maxCapacity: number;
  isPublished: boolean;
}

/* ─── Columns ─── */

const columnHelper = createColumnHelper<AdminEvent>();

const columns = [
  columnHelper.accessor("titleEn", {
    header: "Title",
    cell: (info) => (
      <span className="font-medium text-noir">{info.getValue()}</span>
    ),
  }),
  columnHelper.accessor("startDate", {
    header: "Date",
    cell: (info) => (
      <span className="text-charcoal-600">
        {new Date(info.getValue()).toLocaleDateString()}
      </span>
    ),
  }),
  columnHelper.accessor("location", {
    header: "Location",
  }),
  columnHelper.display({
    id: "capacity",
    header: "Registrations",
    cell: (info) => {
      const row = info.row.original;
      const regCount = row.registrations.length;
      const percentage = Math.round(
        (regCount / row.maxCapacity) * 100
      );
      return (
        <div className="flex items-center gap-2">
          <span className="text-sm">
            {regCount}/{row.maxCapacity}
          </span>
          <div className="h-1.5 w-16 rounded-full bg-charcoal-200">
            <div
              className="h-full rounded-full bg-gold-500"
              style={{ width: `${Math.min(percentage, 100)}%` }}
            />
          </div>
        </div>
      );
    },
  }),
  columnHelper.accessor("isPublished", {
    header: "Status",
    cell: (info) => (
      <StatusBadge
        status={info.getValue() ? "ACTIVE" : "PENDING"}
      />
    ),
  }),
  columnHelper.display({
    id: "actions",
    header: "Actions",
    cell: () => (
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="sm">
          <Pencil className="h-3.5 w-3.5" />
          Edit
        </Button>
        <Button variant="ghost" size="sm">
          <Eye className="h-3.5 w-3.5" />
        </Button>
      </div>
    ),
  }),
];

export default function EventsPage() {
  const [events, setEvents] = useState<AdminEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/events")
      .then((res) => res.json())
      .then((data) => {
        setEvents(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-noir">
            Event Management
          </h1>
          <p className="mt-1 font-body text-sm text-charcoal-500">
            Create and manage exclusive events for the Cinq Royal community
          </p>
        </div>
        <Button variant="primary" size="md">
          <Plus className="h-4 w-4" />
          Create Event
        </Button>
      </div>

      {/* Data Table */}
      <DataTable columns={columns} data={events} />
    </div>
  );
}
