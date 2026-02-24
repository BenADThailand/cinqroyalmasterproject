"use client";

import { type HTMLAttributes, forwardRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Sidebar, type SidebarNavItemProps } from "./sidebar";

export interface SplitLayoutProps extends HTMLAttributes<HTMLDivElement> {
  /** Sidebar navigation items */
  sidebarItems?: SidebarNavItemProps[];
  /** Content for the sidebar header slot */
  sidebarHeader?: ReactNode;
  /** Content for the sidebar footer slot */
  sidebarFooter?: ReactNode;
  /** Whether sidebar starts collapsed */
  defaultCollapsed?: boolean;
  /** Main content area */
  children: ReactNode;
}

const SplitLayout = forwardRef<HTMLDivElement, SplitLayoutProps>(
  (
    {
      className,
      sidebarItems = [],
      sidebarHeader,
      sidebarFooter,
      defaultCollapsed = false,
      children,
      ...props
    },
    ref
  ) => {
    const [collapsed, setCollapsed] = useState(defaultCollapsed);

    return (
      <div ref={ref} className={cn("flex h-full min-h-0", className)} {...props}>
        {/* Sidebar - hidden on mobile, shown on md+ */}
        <div className="hidden flex-shrink-0 md:block">
          <Sidebar
            items={sidebarItems}
            collapsed={collapsed}
            onToggleCollapse={() => setCollapsed(!collapsed)}
            header={sidebarHeader}
            footer={sidebarFooter}
          />
        </div>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    );
  }
);

SplitLayout.displayName = "SplitLayout";

export { SplitLayout };
