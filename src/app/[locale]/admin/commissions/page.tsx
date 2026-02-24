"use client";

import { useState, useEffect } from "react";
import { StatCard } from "@/components/cards/stat-card";
import { DataTable } from "@/components/data/data-table";
import { StatusBadge } from "@/components/data/status-badge";
import { Button } from "@/components/ui/button";
import { createColumnHelper } from "@tanstack/react-table";
import { DollarSign, Clock, CheckCircle } from "lucide-react";

/* ─── Types ─── */

interface AdminCommission {
  id: string;
  amount: number;
  status: string;
  paidAt: string | null;
  createdAt: string;
  agentProfile: {
    user: { fullName: string };
  };
  referral: {
    referredUser: { fullName: string } | null;
  };
}

/* ─── Columns (defined outside component, uses onAction callback) ─── */

const columnHelper = createColumnHelper<AdminCommission>();

function getColumns(onAction: (id: string, status: string) => void) {
  return [
    columnHelper.display({
      id: "agent",
      header: "Agent",
      cell: (info) => (
        <span className="font-medium text-noir">
          {info.row.original.agentProfile.user.fullName}
        </span>
      ),
    }),
    columnHelper.display({
      id: "referredUser",
      header: "Referred",
      cell: (info) => (
        <span className="font-mono text-sm">
          {info.row.original.referral.referredUser?.fullName || "\u2014"}
        </span>
      ),
    }),
    columnHelper.accessor("amount", {
      header: "Amount",
      cell: (info) => (
        <span className="font-heading font-semibold text-noir">
          ${info.getValue().toLocaleString()}
        </span>
      ),
    }),
    columnHelper.accessor("status", {
      header: "Status",
      cell: (info) => <StatusBadge status={info.getValue()} />,
    }),
    columnHelper.accessor("paidAt", {
      header: "Paid At",
      cell: (info) => (
        <span className="text-charcoal-500">
          {info.getValue()
            ? new Date(info.getValue()!).toLocaleDateString()
            : "\u2014"}
        </span>
      ),
    }),
    columnHelper.display({
      id: "actions",
      header: "Actions",
      cell: (info) => {
        const row = info.row.original;
        if (row.status === "PENDING") {
          return (
            <Button
              variant="primary"
              size="sm"
              onClick={() => onAction(row.id, "APPROVED")}
            >
              Approve
            </Button>
          );
        }
        if (row.status === "APPROVED") {
          return (
            <Button
              variant="primary"
              size="sm"
              onClick={() => onAction(row.id, "PAID")}
            >
              Mark as Paid
            </Button>
          );
        }
        return (
          <span className="text-xs text-charcoal-400">Completed</span>
        );
      },
    }),
  ];
}

export default function CommissionsPage() {
  const [commissions, setCommissions] = useState<AdminCommission[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCommissions = () => {
    fetch("/api/admin/commissions")
      .then((res) => res.json())
      .then((data) => {
        setCommissions(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchCommissions();
  }, []);

  const handleAction = async (id: string, status: string) => {
    await fetch("/api/admin/commissions", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    fetchCommissions();
  };

  const totalPending = commissions
    .filter((c) => c.status === "PENDING")
    .reduce((sum, c) => sum + c.amount, 0);

  const totalApproved = commissions
    .filter((c) => c.status === "APPROVED")
    .reduce((sum, c) => sum + c.amount, 0);

  const totalPaid = commissions
    .filter((c) => c.status === "PAID")
    .reduce((sum, c) => sum + c.amount, 0);

  const columns = getColumns(handleAction);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="font-heading text-2xl font-bold text-noir">
          Commission Management
        </h1>
        <p className="mt-1 font-body text-sm text-charcoal-500">
          Manage agent commissions and payment tracking
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Total Pending"
          value={loading ? "..." : `$${totalPending.toLocaleString()}`}
          icon={Clock}
        />
        <StatCard
          label="Total Approved"
          value={loading ? "..." : `$${totalApproved.toLocaleString()}`}
          icon={CheckCircle}
        />
        <StatCard
          label="Total Paid"
          value={loading ? "..." : `$${totalPaid.toLocaleString()}`}
          icon={DollarSign}
        />
      </div>

      {/* Data Table */}
      <DataTable columns={columns} data={commissions} />
    </div>
  );
}
