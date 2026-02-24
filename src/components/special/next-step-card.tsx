"use client";

import { Link } from "@/i18n/routing";
import { Building2, Calendar, Eye } from "lucide-react";
import { cn } from "@/lib/cn";

interface NextStepCardProps {
  hasViewings?: boolean;
  hasUpcomingEvent?: boolean;
  className?: string;
}

export function NextStepCard({
  hasViewings = false,
  hasUpcomingEvent = false,
  className,
}: NextStepCardProps) {
  let icon = Building2;
  let overline = "Your Next Step";
  let heading = "Discover Your Residence";
  let description = "Explore the 18 extraordinary residences of Cinq Royal and find the story that speaks to you.";
  let cta = "View The Collection";
  let href = "/portal/residences";

  if (hasViewings) {
    icon = Eye;
    overline = "Upcoming";
    heading = "Your Private Viewing";
    description = "Your private viewing has been arranged. Our team will be in touch with the details.";
    cta = "View Details";
    href = "/portal/residences";
  } else if (hasUpcomingEvent) {
    icon = Calendar;
    overline = "Coming Soon";
    heading = "Your Next Event";
    description = "An exclusive gathering awaits. Join the Cinq Royal community for an evening to remember.";
    cta = "View Events";
    href = "/portal/events";
  }

  const Icon = icon;

  return (
    <div className={cn(
      "rounded-sm bg-noir border border-charcoal-800 p-8 lg:p-12",
      "shadow-elevated",
      className
    )}>
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
        <div className="flex-1 space-y-4">
          <div className="flex items-center gap-3">
            <div className="rounded-sm bg-charcoal-800 p-2.5">
              <Icon className="size-5 text-gold-500" aria-hidden="true" />
            </div>
            <p className="text-gold-500 tracking-[0.2em] uppercase text-xs font-body">
              {overline}
            </p>
          </div>
          <h3 className="font-heading text-2xl lg:text-3xl text-ivory">
            {heading}
          </h3>
          <p className="text-charcoal-400 leading-relaxed max-w-lg">
            {description}
          </p>
        </div>
        <div className="shrink-0">
          <Link
            href={href}
            className="inline-flex items-center justify-center h-11 px-8 bg-gold-500 text-noir text-sm tracking-widest uppercase font-medium rounded-sm hover:bg-gold-400 transition-colors btn-shimmer"
          >
            {cta}
          </Link>
        </div>
      </div>
    </div>
  );
}
