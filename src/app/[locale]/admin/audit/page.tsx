"use client";

import { useState, useEffect, useMemo } from "react";
import { DataTable } from "@/components/data/data-table";
import { FilterBar } from "@/components/data/filter-bar";
import { Badge } from "@/components/ui/badge";
import { createColumnHelper } from "@tanstack/react-table";

/* ─── Types ─── */

interface AuditEntry {
  id: string;
  action: string;
  entityType: string;
  entityId: string | null;
  adminUser: { fullName: string } | null;
  user: { fullName: string } | null;
  metadata: string;
  createdAt: string;
}

/* ─── Action Labels ─── */

const ACTION_LABELS: Record<string, string> = {
  USER_REGISTERED: "User Registered",
  UNIT_STATUS_UPDATED: "Unit Status Updated",
  VIEWING_CONFIRMED: "Viewing Confirmed",
  COMMISSION_APPROVED: "Commission Approved",
  EVENT_CREATED: "Event Created",
};

const ACTION_VARIANTS: Record<string, "default" | "gold" | "success" | "warning" | "error"> = {
  USER_REGISTERED: "success",
  UNIT_STATUS_UPDATED: "warning",
  VIEWING_CONFIRMED: "gold",
  COMMISSION_APPROVED: "success",
  EVENT_CREATED: "default",
};

/* ─── Columns ─── */

const columnHelper = createColumnHelper<AuditEntry>();

const columns = [
  columnHelper.accessor("createdAt", {
    header: "Timestamp",
    cell: (info) => (
      <span className="font-mono text-xs text-charcoal-600">
        {new Date(info.getValue()).toLocaleString()}
      </span>
    ),
  }),
  columnHelper.accessor("action", {
    header: "Action",
    cell: (info) => (
      <Badge variant={ACTION_VARIANTS[info.getValue()] || "default"}>
        {ACTION_LABELS[info.getValue()] || info.getValue()}
      </Badge>
    ),
  }),
  columnHelper.accessor("entityType", {
    header: "Entity Type",
    cell: (info) => (
      <span className="text-charcoal-600">{info.getValue()}</span>
    ),
  }),
  columnHelper.accessor("entityId", {
    header: "Entity ID",
    cell: (info) => (
      <span className="font-mono text-sm text-charcoal-500">
        #{info.getValue()}
      </span>
    ),
  }),
  columnHelper.display({
    id: "actor",
    header: "Admin / User",
    cell: (info) => {
      const row = info.row.original;
      return (
        <div className="flex flex-col">
          {row.adminUser && (
            <span className="text-sm font-medium text-noir">
              {row.adminUser.fullName}
            </span>
          )}
          {row.user && (
            <span className="text-sm text-charcoal-500">{row.user.fullName}</span>
          )}
          {!row.adminUser && !row.user && (
            <span className="text-xs text-charcoal-400">System</span>
          )}
        </div>
      );
    },
  }),
  columnHelper.accessor("metadata", {
    header: "Details",
    cell: (info) => {
      const value = info.getValue();
      if (value === "{}") {
        return <span className="text-xs text-charcoal-400">\u2014</span>;
      }
      try {
        const parsed = JSON.parse(value);
        return (
          <span className="max-w-xs truncate font-mono text-xs text-charcoal-500">
            {Object.entries(parsed)
              .map(([k, v]) => `${k}: ${v}`)
              .join(", ")}
          </span>
        );
      } catch {
        return (
          <span className="text-xs text-charcoal-400">{value}</span>
        );
      }
    },
  }),
];

/* ─── Filters ─── */

const actionFilter = {
  label: "Action Type",
  options: [
    { label: "User Registered", value: "USER_REGISTERED" },
    { label: "Unit Status Updated", value: "UNIT_STATUS_UPDATED" },
    { label: "Viewing Confirmed", value: "VIEWING_CONFIRMED" },
    { label: "Commission Approved", value: "COMMISSION_APPROVED" },
    { label: "Event Created", value: "EVENT_CREATED" },
  ],
};

const entityFilter = {
  label: "Entity Type",
  options: [
    { label: "User", value: "User" },
    { label: "Unit", value: "Unit" },
    { label: "ViewingRequest", value: "ViewingRequest" },
    { label: "Commission", value: "Commission" },
    { label: "Event", value: "Event" },
  ],
};

export default function AuditPage() {
  const [auditLog, setAuditLog] = useState<AuditEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [actionValue, setActionValue] = useState("");
  const [entityValue, setEntityValue] = useState("");

  useEffect(() => {
    fetch("/api/admin/audit")
      .then((res) => res.json())
      .then((data) => {
        setAuditLog(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filteredLog = useMemo(() => {
    return auditLog
      .filter((entry) => {
        const userName = entry.user?.fullName || "";
        const adminName = entry.adminUser?.fullName || "";
        const matchesSearch =
          !searchQuery ||
          userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          adminName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          entry.action.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesAction = !actionValue || entry.action === actionValue;
        const matchesEntity =
          !entityValue || entry.entityType === entityValue;
        return matchesSearch && matchesAction && matchesEntity;
      })
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
  }, [auditLog, searchQuery, actionValue, entityValue]);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="font-heading text-2xl font-bold text-noir">
          Audit Log
        </h1>
        <p className="mt-1 font-body text-sm text-charcoal-500">
          Complete trail of all administrative and user actions on the platform
        </p>
      </div>

      {/* Filter Bar */}
      <FilterBar
        searchPlaceholder="Search by action, user, or admin..."
        filters={[actionFilter, entityFilter]}
        onSearchChange={setSearchQuery}
        onFilterChange={(filterIndex, value) => {
          if (filterIndex === 0) setActionValue(value);
          if (filterIndex === 1) setEntityValue(value);
        }}
        onReset={() => {
          setSearchQuery("");
          setActionValue("");
          setEntityValue("");
        }}
      />

      {/* Data Table */}
      <DataTable columns={columns} data={filteredLog} />
    </div>
  );
}
