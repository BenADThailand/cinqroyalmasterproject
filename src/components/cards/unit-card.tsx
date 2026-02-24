import Link from "next/link";
import Image from "next/image";
import { Maximize } from "lucide-react";
import { cn } from "@/lib/cn";

type UnitStatus = "Available" | "Reserved";

export interface UnitCardProps {
  /** Unit display title */
  title: string;
  /** Short description of the unit */
  description: string;
  /** URL slug for linking to the unit detail page */
  slug: string;
  /** Availability status */
  status: UnitStatus;
  /** Optional image URL for the unit */
  imageUrl?: string;
  /** Additional class names */
  className?: string;
}

const statusStyles: Record<UnitStatus, string> = {
  Available: "bg-gold-500/15 text-gold-600 border-gold-400",
  Reserved: "bg-charcoal-100 text-charcoal-600 border-charcoal-200",
};

export function UnitCard({
  title,
  description,
  slug,
  status,
  imageUrl,
  className,
}: UnitCardProps) {
  return (
    <Link
      href={`/portal/residences/${slug}`}
      className={cn(
        "group block rounded-sm border border-charcoal-200 bg-ivory",
        "shadow-card",
        "luxury-card",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500",
        className
      )}
    >
      {/* Image area */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-t-sm bg-charcoal-100">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <Maximize className="size-8 text-charcoal-300" aria-hidden="true" />
          </div>
        )}

        {/* Status badge */}
        <span
          className={cn(
            "absolute top-3 right-3",
            "rounded-sm border px-2.5 py-1",
            "font-body text-xs font-medium tracking-wide uppercase",
            statusStyles[status]
          )}
        >
          {status}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-heading text-lg font-bold leading-tight text-noir">
          {title}
        </h3>

        <p className="mt-1.5 font-body text-sm leading-relaxed text-charcoal-500 line-clamp-2">
          {description}
        </p>
      </div>
    </Link>
  );
}
