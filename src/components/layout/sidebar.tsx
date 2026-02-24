"use client";

import { type HTMLAttributes, forwardRef, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

/* ─── Sidebar Nav Item ─── */

export interface SidebarNavItemProps {
  /** Lucide icon component or any React element */
  icon: ReactNode;
  /** Navigation label text */
  label: string;
  /** Whether this item is currently active */
  active?: boolean;
  /** Click handler */
  onClick?: () => void;
  /** Link href (renders as an anchor if provided) */
  href?: string;
  /** Whether the sidebar is collapsed (icon-only mode) */
  collapsed?: boolean;
}

function SidebarNavItem({
  icon,
  label,
  active = false,
  onClick,
  href,
  collapsed = false,
}: SidebarNavItemProps) {
  const classes = cn(
    "group flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm font-medium transition-colors",
    "hover:bg-charcoal-800 hover:text-ivory",
    active
      ? "bg-charcoal-800 text-gold-500 border-r-2 border-gold-500"
      : "text-charcoal-300",
    collapsed && "justify-center px-2"
  );

  const content = (
    <>
      <span className="flex-shrink-0 [&>svg]:h-5 [&>svg]:w-5">{icon}</span>
      {!collapsed && <span className="truncate">{label}</span>}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} title={collapsed ? label : undefined}>
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(classes, "w-full text-left")}
      title={collapsed ? label : undefined}
    >
      {content}
    </button>
  );
}

/* ─── Sidebar ─── */

export interface SidebarProps extends HTMLAttributes<HTMLElement> {
  /** Array of navigation items */
  items?: SidebarNavItemProps[];
  /** Whether the sidebar is collapsed */
  collapsed?: boolean;
  /** Callback to toggle collapsed state */
  onToggleCollapse?: () => void;
  /** Header slot (e.g., logo or user info) */
  header?: ReactNode;
  /** Footer slot (e.g., logout, settings) */
  footer?: ReactNode;
}

const Sidebar = forwardRef<HTMLElement, SidebarProps>(
  (
    {
      className,
      items = [],
      collapsed = false,
      onToggleCollapse,
      header,
      footer,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <aside
        ref={ref}
        className={cn(
          "flex h-full flex-col bg-noir text-ivory transition-all duration-300",
          collapsed ? "w-16" : "w-64",
          className
        )}
        {...props}
      >
        {/* Sidebar Header */}
        <div
          className={cn(
            "flex h-16 items-center border-b border-charcoal-800 px-4",
            collapsed ? "justify-center" : "justify-between"
          )}
        >
          {header ?? (
            !collapsed && (
              <span className="font-heading text-sm tracking-[0.15em] text-gold-500">
                Cinq Royal
              </span>
            )
          )}
          {onToggleCollapse && (
            <button
              type="button"
              onClick={onToggleCollapse}
              className="rounded-sm p-1 text-charcoal-400 transition-colors hover:text-ivory"
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {collapsed ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <ChevronLeft className="h-4 w-4" />
              )}
            </button>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-2 py-4" aria-label="Sidebar navigation">
          {items.map((item) => (
            <SidebarNavItem
              key={item.label}
              {...item}
              collapsed={collapsed}
            />
          ))}
          {children}
        </nav>

        {/* Sidebar Footer */}
        {footer && (
          <div className="border-t border-charcoal-800 px-2 py-3">
            {footer}
          </div>
        )}
      </aside>
    );
  }
);

Sidebar.displayName = "Sidebar";

export { Sidebar, SidebarNavItem };
