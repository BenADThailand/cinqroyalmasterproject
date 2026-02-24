"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import { Sidebar } from "@/components/layout/sidebar";
import {
  LayoutDashboard,
  Users,
  Building2,
  Grid3x3,
  Calendar,
  GitBranch,
  DollarSign,
  UserCheck,
  FileText,
  BarChart3,
  Shield,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/cn";

const NAV_ITEMS = [
  { key: "dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { key: "users", href: "/admin/users", icon: Users },
  { key: "units", href: "/admin/units", icon: Building2 },
  { key: "availability", href: "/admin/availability", icon: Grid3x3 },
  { key: "events", href: "/admin/events", icon: Calendar },
  { key: "referrals", href: "/admin/referrals", icon: GitBranch },
  { key: "commissions", href: "/admin/commissions", icon: DollarSign },
  { key: "agents", href: "/admin/agents", icon: UserCheck },
  { key: "content", href: "/admin/content", icon: FileText },
  { key: "reports", href: "/admin/reports", icon: BarChart3 },
  { key: "audit", href: "/admin/audit", icon: Shield },
  { key: "settings", href: "/admin/settings", icon: Settings },
] as const;

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = useTranslations("admin.nav");
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const sidebarItems = NAV_ITEMS.map((item) => ({
    icon: <item.icon />,
    label: t(item.key),
    href: item.href,
    active: pathname === item.href || pathname.startsWith(item.href + "/"),
    collapsed,
  }));

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        items={sidebarItems}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((prev) => !prev)}
        header={
          !collapsed ? (
            <span className="font-heading text-sm tracking-[0.15em] text-gold-500">
              Cinq Royal
            </span>
          ) : undefined
        }
        className="flex-shrink-0"
      />

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top Header Bar */}
        <header className="flex h-16 flex-shrink-0 items-center justify-between border-b border-charcoal-200 bg-white px-6">
          <h1 className="font-heading text-lg tracking-wide text-gold-500">
            Cinq Royal Admin
          </h1>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-medium text-noir">AD Burmese Desk</p>
              <p className="text-xs text-charcoal-400">Administrator</p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-500 text-noir">
              <span className="text-xs font-bold">AD</span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-ivory p-6 animate-fade-in">
          {children}
        </main>
      </div>
    </div>
  );
}
