"use client";

import { useState, useEffect, useMemo } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { DataTable } from "@/components/data/data-table";
import { StatusBadge } from "@/components/data/status-badge";
import { FilterBar } from "@/components/data/filter-bar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { createColumnHelper } from "@tanstack/react-table";
import { Plus, Eye } from "lucide-react";

/* ─── Types ─── */

interface User {
  id: string;
  fullName: string;
  email: string | null;
  phone: string;
  role: string;
  status: string;
  createdAt: string;
  passportKey?: { keyCode: string } | null;
}

/* ─── Columns ─── */

const columnHelper = createColumnHelper<User>();

const columns = [
  columnHelper.accessor("fullName", {
    header: "Name",
    cell: (info) => (
      <span className="font-medium text-noir">{info.getValue()}</span>
    ),
  }),
  columnHelper.accessor("email", {
    header: "Email",
  }),
  columnHelper.accessor("phone", {
    header: "Phone",
  }),
  columnHelper.accessor("role", {
    header: "Role",
    cell: (info) => (
      <Badge variant={info.getValue() === "AGENT" ? "gold" : "default"}>
        {info.getValue()}
      </Badge>
    ),
  }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: (info) => <StatusBadge status={info.getValue()} />,
  }),
  columnHelper.accessor("createdAt", {
    header: "Created",
    cell: (info) => (
      <span className="text-charcoal-500">
        {new Date(info.getValue()).toLocaleDateString()}
      </span>
    ),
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

/* ─── Filters ─── */

const roleFilter = {
  label: "Role",
  options: [
    { label: "Buyer", value: "BUYER" },
    { label: "Agent", value: "AGENT" },
  ],
};

const statusFilter = {
  label: "Status",
  options: [
    { label: "Active", value: "ACTIVE" },
    { label: "Pending", value: "PENDING" },
    { label: "Suspended", value: "SUSPENDED" },
  ],
};

export default function UsersPage() {
  const t = useTranslations("common");
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [roleValue, setRoleValue] = useState("");
  const [statusValue, setStatusValue] = useState("");

  useEffect(() => {
    fetch("/api/admin/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        !searchQuery ||
        user.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (user.email || "").toLowerCase().includes(searchQuery.toLowerCase());
      const matchesRole = !roleValue || user.role === roleValue;
      const matchesStatus = !statusValue || user.status === statusValue;
      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, searchQuery, roleValue, statusValue]);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-noir">
            User Management
          </h1>
          <p className="mt-1 font-body text-sm text-charcoal-500">
            Manage all registered users across the platform
          </p>
        </div>
        <Button variant="primary" size="md">
          <Plus className="h-4 w-4" />
          Add User
        </Button>
      </div>

      {/* Filter Bar */}
      <FilterBar
        searchPlaceholder="Search by name or email..."
        filters={[roleFilter, statusFilter]}
        onSearchChange={setSearchQuery}
        onFilterChange={(filterIndex, value) => {
          if (filterIndex === 0) setRoleValue(value);
          if (filterIndex === 1) setStatusValue(value);
        }}
        onReset={() => {
          setSearchQuery("");
          setRoleValue("");
          setStatusValue("");
        }}
      />

      {/* Data Table */}
      <DataTable columns={columns} data={filteredUsers} />
    </div>
  );
}
