"use client";

import { useState, useEffect, useMemo } from "react";
import { StatCard } from "@/components/cards/stat-card";
import { DataTable } from "@/components/data/data-table";
import { StatusBadge } from "@/components/data/status-badge";
import { Button } from "@/components/ui/button";
import { createColumnHelper } from "@tanstack/react-table";
import { GitBranch, TrendingUp, Users, Eye } from "lucide-react";

/* ─── Types ─── */

interface AdminReferral {
  id: string;
  referralCode: string;
  status: string;
  createdAt: string;
  agent: {
    user: { fullName: string };
  };
  referredUser: {
    fullName: string;
    status: string;
  } | null;
}

/* ─── Columns ─── */

const columnHelper = createColumnHelper<AdminReferral>();

const columns = [
  columnHelper.accessor("referralCode", {
    header: "Code",
    cell: (info) => (
      <span className="font-mono text-sm font-medium text-noir">
        {info.getValue()}
      </span>
    ),
  }),
  columnHelper.display({
    id: "agent",
    header: "Agent",
    cell: (info) => (
      <span className="font-medium text-noir">
        {info.row.original.agent.user.fullName}
      </span>
    ),
  }),
  columnHelper.display({
    id: "referred",
    header: "Referred",
    cell: (info) => (
      <span>{info.row.original.referredUser?.fullName || "\u2014"}</span>
    ),
  }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: (info) => <StatusBadge status={info.getValue()} />,
  }),
  columnHelper.accessor("createdAt", {
    header: "Date",
    cell: (info) => (
      <span className="text-charcoal-500">
        {new Date(info.getValue()).toLocaleDateString()}
      </span>
    ),
  }),
  columnHelper.display({
    id: "actions",
    header: "Actions",
    cell: () => (
      <Button variant="ghost" size="sm">
        <Eye className="h-3.5 w-3.5" />
        View
      </Button>
    ),
  }),
];

export default function ReferralsPage() {
  const [referrals, setReferrals] = useState<AdminReferral[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/referrals")
      .then((res) => res.json())
      .then((data) => {
        setReferrals(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const totalReferrals = referrals.length;
  const converted = referrals.filter((r) => r.status === "CONVERTED").length;
  const conversionRate = totalReferrals > 0 ? Math.round((converted / totalReferrals) * 100) : 0;
  const pending = referrals.filter((r) => r.status === "PENDING").length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="font-heading text-2xl font-bold text-noir">
          Referral Network
        </h1>
        <p className="mt-1 font-body text-sm text-charcoal-500">
          Track and manage all referral introductions across the platform
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Total Referrals"
          value={loading ? "..." : totalReferrals}
          icon={GitBranch}
        />
        <StatCard
          label="Conversion Rate"
          value={loading ? "..." : `${conversionRate}%`}
          icon={TrendingUp}
        />
        <StatCard
          label="Pending"
          value={loading ? "..." : pending}
          icon={Users}
        />
      </div>

      {/* Data Table */}
      <DataTable columns={columns} data={referrals} />
    </div>
  );
}
