"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { StatCard } from "@/components/cards/stat-card";
import { ChartWrapper, CHART_THEME } from "@/components/data/chart-wrapper";
import { Timeline } from "@/components/data/timeline";
import { Button } from "@/components/ui/button";
import {
  Users,
  Activity,
  Eye,
  Building2,
  Download,
  Shield,
  UserCheck,
  Calendar,
  DollarSign,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

/* ─── Types ─── */

interface StatsData {
  totalUsers: number;
  totalUnits: number;
  unitsAvailable: number;
  totalViewings: number;
  totalEvents: number;
  totalReferrals: number;
  recentUsers: {
    id: string;
    fullName: string;
    role: string;
    status: string;
    createdAt: string;
  }[];
}

/* ─── Chart placeholder data (will be replaced with real analytics) ─── */

const mockWeeklyData = [
  { week: "Feb 03", users: 20, leads: 6, viewings: 8 },
  { week: "Feb 10", users: 22, leads: 7, viewings: 10 },
  { week: "Feb 17", users: 24, leads: 8, viewings: 12 },
];

function formatRecentUserItem(user: StatsData["recentUsers"][number]) {
  const roleIcons: Record<string, React.ReactNode> = {
    BUYER: <UserCheck className="h-3.5 w-3.5" />,
    AGENT: <Shield className="h-3.5 w-3.5" />,
  };

  return {
    title: `${user.fullName} joined`,
    description: `Role: ${user.role}`,
    date: new Date(user.createdAt).toLocaleDateString(),
    icon: roleIcons[user.role] || <UserCheck className="h-3.5 w-3.5" />,
  };
}

export default function DashboardPage() {
  const t = useTranslations("admin.dashboard");
  const [stats, setStats] = useState<StatsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/stats")
      .then((res) => res.json())
      .then((data) => {
        setStats(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const timelineItems = stats
    ? stats.recentUsers.map(formatRecentUserItem)
    : [];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-noir">
            {t("title")}
          </h1>
          <p className="mt-1 font-body text-sm text-charcoal-500">
            Overview of platform activity and key metrics
          </p>
        </div>
        <Button variant="primary" size="md">
          <Download className="h-4 w-4" />
          Generate Weekly Report
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label={t("totalUsers")}
          value={loading ? "..." : (stats?.totalUsers ?? 0)}
          icon={Users}
        />
        <StatCard
          label={t("activeLeads")}
          value={loading ? "..." : (stats?.totalReferrals ?? 0)}
          icon={Activity}
        />
        <StatCard
          label={t("viewingRequests")}
          value={loading ? "..." : (stats?.totalViewings ?? 0)}
          icon={Eye}
        />
        <StatCard
          label={`${t("unitsAvailable")}`}
          value={loading ? "..." : `${stats?.unitsAvailable ?? 0}/${stats?.totalUnits ?? 0}`}
          icon={Building2}
        />
      </div>

      {/* Charts & Activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Weekly Trends Chart */}
        <div className="lg:col-span-2">
          <ChartWrapper title="Weekly Trends">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={mockWeeklyData}>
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
                <Bar
                  dataKey="users"
                  fill={CHART_THEME.primary}
                  name="Users"
                  radius={[2, 2, 0, 0]}
                />
                <Bar
                  dataKey="leads"
                  fill={CHART_THEME.secondary}
                  name="Leads"
                  radius={[2, 2, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </ChartWrapper>
        </div>

        {/* Viewing Requests Trend */}
        <ChartWrapper title="Viewing Requests">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={mockWeeklyData}>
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
              <Line
                type="monotone"
                dataKey="viewings"
                stroke={CHART_THEME.primary}
                strokeWidth={2}
                dot={{ fill: CHART_THEME.primary, r: 4 }}
                name="Viewings"
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartWrapper>
      </div>

      {/* Recent Activity */}
      <div className="rounded-sm border border-charcoal-200 bg-ivory p-6">
        <h2 className="mb-4 font-heading text-lg font-semibold text-noir">
          {t("recentActivity")}
        </h2>
        <Timeline items={timelineItems} />
      </div>
    </div>
  );
}
