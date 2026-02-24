"use client";

import { useState, useEffect, useMemo } from "react";
import { Link } from "@/i18n/routing";
import { DataTable } from "@/components/data/data-table";
import { StatusBadge } from "@/components/data/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FilterBar } from "@/components/data/filter-bar";
import { createColumnHelper } from "@tanstack/react-table";
import { Eye, Loader2 } from "lucide-react";

/* ─── Types ─── */

interface Agent {
  id: string;
  fullName: string;
  tier: string;
  referrals: number;
  earnings: number;
  commissionRate: string;
  status: string;
}

/* ─── Columns ─── */

const columnHelper = createColumnHelper<Agent>();

const tierVariant = (tier: string) => {
  switch (tier.toLowerCase()) {
    case "platinum":
      return "gold" as const;
    case "gold":
      return "gold" as const;
    case "silver":
      return "default" as const;
    default:
      return "default" as const;
  }
};

const columns = [
  columnHelper.accessor("fullName", {
    header: "Name",
    cell: (info) => (
      <span className="font-medium text-noir">{info.getValue()}</span>
    ),
  }),
  columnHelper.accessor("tier", {
    header: "Tier",
    cell: (info) => (
      <Badge variant={tierVariant(info.getValue())}>{info.getValue()}</Badge>
    ),
  }),
  columnHelper.accessor("referrals", {
    header: "Referrals",
    cell: (info) => (
      <span className="font-heading font-semibold text-noir">
        {info.getValue()}
      </span>
    ),
  }),
  columnHelper.accessor("earnings", {
    header: "Earnings",
    cell: (info) => (
      <span className="font-heading font-semibold text-noir">
        ${info.getValue().toLocaleString()}
      </span>
    ),
  }),
  columnHelper.accessor("commissionRate", {
    header: "Commission Rate",
    cell: (info) => (
      <span className="text-gold-600 font-medium">{info.getValue()}</span>
    ),
  }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: (info) => <StatusBadge status={info.getValue()} />,
  }),
  columnHelper.display({
    id: "actions",
    header: "Actions",
    cell: (info) => (
      <Link href={`/users/${info.row.original.id}`}>
        <Button variant="ghost" size="sm">
          <Eye className="h-3.5 w-3.5" />
          View
        </Button>
      </Link>
    ),
  }),
];

/* ─── Filter ─── */

const tierFilter = {
  label: "Tier",
  options: [
    { label: "Bronze", value: "Bronze" },
    { label: "Silver", value: "Silver" },
    { label: "Gold", value: "Gold" },
    { label: "Platinum", value: "Platinum" },
  ],
};

function formatTier(tier: string): string {
  return tier.charAt(0).toUpperCase() + tier.slice(1).toLowerCase();
}

export default function AgentsPage() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [tierValue, setTierValue] = useState("");

  useEffect(() => {
    fetch("/api/admin/agents")
      .then((res) => res.json())
      .then(
        (
          data: {
            id: string;
            userId: string;
            tierLevel: string;
            commissionRate: number;
            totalReferrals: number;
            totalEarnings: number;
            user: { fullName: string; status: string };
            referrals: unknown[];
            commissions: unknown[];
          }[]
        ) => {
          setAgents(
            data.map((p) => ({
              id: p.userId,
              fullName: p.user.fullName,
              tier: formatTier(p.tierLevel),
              referrals: p.totalReferrals,
              earnings: p.totalEarnings,
              commissionRate: `${(p.commissionRate * 100).toFixed(0)}%`,
              status: p.user.status,
            }))
          );
          setLoading(false);
        }
      )
      .catch(() => setLoading(false));
  }, []);

  const filteredAgents = useMemo(() => {
    return agents.filter((a) => {
      const matchesSearch =
        !searchQuery ||
        a.fullName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTier = !tierValue || a.tier === tierValue;
      return matchesSearch && matchesTier;
    });
  }, [agents, searchQuery, tierValue]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="size-8 animate-spin text-gold-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="font-heading text-2xl font-bold text-noir">
          Agent Management
        </h1>
        <p className="mt-1 font-body text-sm text-charcoal-500">
          Manage the agent network and tier progression
        </p>
      </div>

      {/* Filter Bar */}
      <FilterBar
        searchPlaceholder="Search by name..."
        filters={[tierFilter]}
        onSearchChange={setSearchQuery}
        onFilterChange={(filterIndex, value) => {
          if (filterIndex === 0) setTierValue(value);
        }}
        onReset={() => {
          setSearchQuery("");
          setTierValue("");
        }}
      />

      {/* Data Table */}
      <DataTable columns={columns} data={filteredAgents} />
    </div>
  );
}
