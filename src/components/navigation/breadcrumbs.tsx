import { ChevronRight } from "lucide-react";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/cn";

export interface BreadcrumbItem {
  /** Display label */
  label: string;
  /** Route path — omit for the current (last) item */
  href?: string;
}

export interface BreadcrumbsProps {
  /** Ordered breadcrumb items (first = root, last = current page) */
  items: BreadcrumbItem[];
  /** Additional class names for the outer <nav> */
  className?: string;
}

/**
 * Breadcrumb trail with chevron separators.
 * The last item is rendered as the current page in gold with no link.
 */
export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  if (items.length === 0) return null;

  return (
    <nav className={cn("py-3", className)} aria-label="Breadcrumb">
      <ol className="flex items-center gap-1.5 text-sm font-body" role="list">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={index} className="flex items-center gap-1.5">
              {/* Chevron separator (skip for first item) */}
              {index > 0 && (
                <ChevronRight
                  size={14}
                  className="shrink-0 text-charcoal-300"
                  aria-hidden="true"
                />
              )}

              {isLast || !item.href ? (
                <span
                  className="text-gold-500 font-medium"
                  aria-current="page"
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={cn(
                    "text-charcoal-500 transition-colors duration-200",
                    "hover:text-noir",
                    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 rounded-[var(--radius-sm)]",
                  )}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
