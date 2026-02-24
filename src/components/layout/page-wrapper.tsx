"use client";

import { type HTMLAttributes, forwardRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Header, type HeaderProps } from "./header";
import { Sidebar, type SidebarNavItemProps } from "./sidebar";

export interface PageWrapperProps extends HTMLAttributes<HTMLDivElement> {
  /** Whether to show the sidebar */
  showSidebar?: boolean;
  /** Sidebar navigation items */
  sidebarItems?: SidebarNavItemProps[];
  /** Sidebar header slot */
  sidebarHeader?: ReactNode;
  /** Sidebar footer slot */
  sidebarFooter?: ReactNode;
  /** Whether sidebar starts collapsed */
  sidebarDefaultCollapsed?: boolean;
  /** Header navigation slot */
  headerNavigation?: HeaderProps["navigation"];
  /** Header language toggle slot */
  headerLanguageToggle?: HeaderProps["languageToggle"];
  /** Header actions slot */
  headerActions?: HeaderProps["actions"];
  /** Custom header props */
  headerProps?: Omit<HeaderProps, "navigation" | "languageToggle" | "actions">;
  /** Override the header entirely */
  header?: ReactNode;
  /** Main content */
  children: ReactNode;
}

const PageWrapper = forwardRef<HTMLDivElement, PageWrapperProps>(
  (
    {
      className,
      showSidebar = false,
      sidebarItems = [],
      sidebarHeader,
      sidebarFooter,
      sidebarDefaultCollapsed = false,
      headerNavigation,
      headerLanguageToggle,
      headerActions,
      headerProps,
      header,
      children,
      ...props
    },
    ref
  ) => {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(
      sidebarDefaultCollapsed
    );

    return (
      <div
        ref={ref}
        className={cn("flex h-screen flex-col overflow-hidden", className)}
        {...props}
      >
        {/* Header */}
        {header ?? (
          <Header
            navigation={headerNavigation}
            languageToggle={headerLanguageToggle}
            actions={headerActions}
            {...headerProps}
          />
        )}

        {/* Body: optional sidebar + content */}
        <div className="flex flex-1 overflow-hidden">
          {showSidebar && (
            <div className="hidden flex-shrink-0 md:block">
              <Sidebar
                items={sidebarItems}
                collapsed={sidebarCollapsed}
                onToggleCollapse={() =>
                  setSidebarCollapsed(!sidebarCollapsed)
                }
                header={sidebarHeader}
                footer={sidebarFooter}
              />
            </div>
          )}

          <main className="flex-1 overflow-y-auto bg-ivory">
            {children}
          </main>
        </div>
      </div>
    );
  }
);

PageWrapper.displayName = "PageWrapper";

export { PageWrapper };
