"use client";

import { DataTable } from "@/components/data/data-table";
import { ChartWrapper, CHART_THEME } from "@/components/data/chart-wrapper";
import { Button } from "@/components/ui/button";
import { createColumnHelper } from "@tanstack/react-table";
import { Download, Plus } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

/* ─── Mock Data ─── */

interface Report {
  id: string;
  weekStarting: string;
  totalUsers: number;
  totalLeads: number;
  totalViewings: number;
  unitsAvailable: number;
}

const mockReports: Report[] = [
  {
    id: "1",
    weekStarting: "2026-02-17",
    totalUsers: 24,
    totalLeads: 8,
    totalViewings: 12,
    unitsAvailable: 14,
  },
  {
    id: "2",
    weekStarting: "2026-02-10",
    totalUsers: 22,
    totalLeads: 7,
    totalViewings: 10,
    unitsAvailable: 15,
  },
  {
    id: "3",
    weekStarting: "2026-02-03",
    totalUsers: 20,
    totalLeads: 6,
    totalViewings: 8,
    unitsAvailable: 16,
  },
];

/* ─── Chart Data (reverse for chronological order) ─── */

const chartData = [...mockReports].reverse().map((r) => ({
  week: r.weekStarting,
  users: r.totalUsers,
  leads: r.totalLeads,
  viewings: r.totalViewings,
}));

/* ─── Columns ─── */

const columnHelper = createColumnHelper<Report>();

const columns = [
  columnHelper.accessor("weekStarting", {
    header: "Week Starting",
    cell: (info) => (
      <span className="font-medium text-noir">{info.getValue()}</span>
    ),
  }),
  columnHelper.accessor("totalUsers", {
    header: "Users",
    cell: (info) => (
      <span className="font-heading font-semibold text-noir">
        {info.getValue()}
      </span>
    ),
  }),
  columnHelper.accessor("totalLeads", {
    header: "Leads",
    cell: (info) => (
      <span className="font-heading font-semibold text-noir">
        {info.getValue()}
      </span>
    ),
  }),
  columnHelper.accessor("totalViewings", {
    header: "Viewings",
    cell: (info) => (
      <span className="font-heading font-semibold text-noir">
        {info.getValue()}
      </span>
    ),
  }),
  columnHelper.accessor("unitsAvailable", {
    header: "Available Units",
    cell: (info) => (
      <span className="font-heading font-semibold text-gold-600">
        {info.getValue()}/18
      </span>
    ),
  }),
  columnHelper.display({
    id: "actions",
    header: "",
    cell: () => (
      <Button variant="ghost" size="sm">
        <Download className="h-3.5 w-3.5" />
      </Button>
    ),
  }),
];

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-noir">
            Intelligence Reports
          </h1>
          <p className="mt-1 font-body text-sm text-charcoal-500">
            Weekly intelligence summaries and trend analysis
          </p>
        </div>
        <Button variant="primary" size="md">
          <Plus className="h-4 w-4" />
          Generate New Report
        </Button>
      </div>

      {/* Trends Chart */}
      <ChartWrapper title="Weekly Trends">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={CHART_THEME.grid}
            />
            <XAxis
              dataKey="week"
              tick={{ fontSize: 12, fill: CHART_THEME.axis }}
            />
            <YAxis tick={{ fontSize: 12, fill: CHART_THEME.axis }} />
            <Tooltip
              contentStyle={{
                backgroundColor: CHART_THEME.tooltipBg,
                color: CHART_THEME.tooltipText,
                border: "none",
                borderRadius: "4px",
                fontSize: "12px",
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="users"
              stroke={CHART_THEME.primary}
              strokeWidth={2}
              dot={{ fill: CHART_THEME.primary, r: 4 }}
              name="Users"
            />
            <Line
              type="monotone"
              dataKey="leads"
              stroke={CHART_THEME.secondary}
              strokeWidth={2}
              dot={{ fill: CHART_THEME.secondary, r: 4 }}
              name="Leads"
            />
            <Line
              type="monotone"
              dataKey="viewings"
              stroke="var(--color-gold-600)"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={{ fill: "var(--color-gold-600)", r: 4 }}
              name="Viewings"
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartWrapper>

      {/* Past Reports Table */}
      <div>
        <h2 className="mb-4 font-heading text-lg font-semibold text-noir">
          Past Reports
        </h2>
        <DataTable columns={columns} data={mockReports} />
      </div>
    </div>
  );
}
