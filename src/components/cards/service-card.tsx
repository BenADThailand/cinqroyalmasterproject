import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

export interface ServiceCardProps {
  /** Service title */
  title: string;
  /** Service description */
  description: string;
  /** Lucide icon component to display at the top */
  icon: LucideIcon;
  /** Additional class names */
  className?: string;
}

export function ServiceCard({
  title,
  description,
  icon: Icon,
  className,
}: ServiceCardProps) {
  return (
    <div
      className={cn(
        "group rounded-sm border border-charcoal-200 bg-ivory p-6",
        "shadow-card transition-all duration-200 ease-out",
        "hover:border-gold-400 hover:shadow-elevated",
        className
      )}
    >
      {/* Icon */}
      <div className="mb-4 inline-flex rounded-sm bg-pearl p-3 transition-colors duration-200 group-hover:bg-gold-200/50">
        <Icon
          className="size-6 text-charcoal-600 transition-colors duration-200 group-hover:text-gold-600"
          aria-hidden="true"
        />
      </div>

      {/* Title */}
      <h3 className="font-heading text-lg font-bold leading-tight text-noir">
        {title}
      </h3>

      {/* Description */}
      <p className="mt-2 font-body text-sm leading-relaxed text-charcoal-500">
        {description}
      </p>
    </div>
  );
}
