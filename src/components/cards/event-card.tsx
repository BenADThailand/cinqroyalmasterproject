import Image from "next/image";
import { CalendarDays, MapPin, Users } from "lucide-react";
import { cn } from "@/lib/cn";

export interface EventCardProps {
  /** Event title */
  title: string;
  /** Event description */
  description: string;
  /** Event start date (ISO string or Date) */
  startDate: string;
  /** Event end date (ISO string or Date) */
  endDate: string;
  /** Event location */
  location: string;
  /** Optional image URL */
  imageUrl?: string;
  /** Number of spots remaining (omit to hide capacity indicator) */
  spotsLeft?: number;
  /** Callback when the Register button is clicked */
  onRegister?: () => void;
  /** Additional class names */
  className?: string;
}

function formatDateRange(start: string, end: string): string {
  const startDate = new Date(start);
  const endDate = new Date(end);

  const dateOpts: Intl.DateTimeFormatOptions = {
    month: "short",
    day: "numeric",
  };
  const yearOpts: Intl.DateTimeFormatOptions = {
    ...dateOpts,
    year: "numeric",
  };

  const sameDay =
    startDate.toDateString() === endDate.toDateString();

  if (sameDay) {
    return startDate.toLocaleDateString("en-US", yearOpts);
  }

  const sameYear =
    startDate.getFullYear() === endDate.getFullYear();

  if (sameYear) {
    return `${startDate.toLocaleDateString("en-US", dateOpts)} - ${endDate.toLocaleDateString("en-US", yearOpts)}`;
  }

  return `${startDate.toLocaleDateString("en-US", yearOpts)} - ${endDate.toLocaleDateString("en-US", yearOpts)}`;
}

export function EventCard({
  title,
  description,
  startDate,
  endDate,
  location,
  imageUrl,
  spotsLeft,
  onRegister,
  className,
}: EventCardProps) {
  return (
    <article
      className={cn(
        "flex flex-col rounded-sm border border-charcoal-200 bg-ivory",
        "shadow-card",
        "luxury-card",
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
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <CalendarDays className="size-8 text-charcoal-300" aria-hidden="true" />
          </div>
        )}

        {spotsLeft !== undefined && (
          <div
            className={cn(
              "absolute top-3 right-3",
              "flex items-center gap-1.5 rounded-sm border px-2.5 py-1",
              "font-body text-xs font-medium tracking-wide",
              spotsLeft > 0
                ? "border-gold-400 bg-gold-500/15 text-gold-600"
                : "border-charcoal-200 bg-charcoal-100 text-charcoal-600"
            )}
          >
            <Users className="size-3.5" aria-hidden="true" />
            {spotsLeft > 0 ? `${spotsLeft} spots left` : "Full"}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-heading text-lg font-bold leading-tight text-noir">
          {title}
        </h3>

        {/* Meta row */}
        <div className="mt-3 flex flex-col gap-2">
          <div className="flex items-center gap-1.5 text-charcoal-500">
            <CalendarDays className="size-4 shrink-0" aria-hidden="true" />
            <span className="font-body text-sm">
              {formatDateRange(startDate, endDate)}
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-charcoal-500">
            <MapPin className="size-4 shrink-0" aria-hidden="true" />
            <span className="font-body text-sm">{location}</span>
          </div>
        </div>

        <p className="mt-3 font-body text-sm leading-relaxed text-charcoal-500 line-clamp-2">
          {description}
        </p>

        {/* CTA */}
        <div className="mt-auto pt-5">
          <button
            type="button"
            onClick={onRegister}
            disabled={spotsLeft === 0}
            className={cn(
              "inline-flex w-full items-center justify-center",
              "h-10 rounded-[var(--radius-md)] px-5",
              "font-body text-sm font-medium tracking-wide uppercase",
              "transition-all duration-200 ease-out",
              "bg-gold-500 text-noir border border-gold-600",
              "shadow-card hover:bg-gold-600 hover:shadow-elevated",
              "active:bg-gold-600 active:shadow-none",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500",
              "disabled:pointer-events-none disabled:opacity-50",
              "cursor-pointer"
            )}
          >
            Register
          </button>
        </div>
      </div>
    </article>
  );
}
