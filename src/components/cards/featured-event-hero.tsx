"use client";

import { Link } from "@/i18n/routing";
import { EventCountdown } from "@/components/special/event-countdown";
import { ScrollReveal } from "@/components/animation/scroll-reveal";
import { StaggerChildren } from "@/components/animation/stagger-children";

interface FeaturedEventHeroProps {
  id: string;
  title: string;
  description: string;
  startDate: string;
  location: string;
}

export function FeaturedEventHero({
  id,
  title,
  description,
  startDate,
  location,
}: FeaturedEventHeroProps) {
  return (
    <section className="relative min-h-[60vh] flex items-center overflow-hidden rounded-sm">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-noir via-charcoal-900 to-charcoal-800" aria-hidden="true" />
      <div className="absolute inset-0 bg-noir/40" aria-hidden="true" />

      <div className="relative z-10 px-8 py-16 lg:px-16 lg:py-20 w-full">
        <StaggerChildren interval={150} animation="fade-up" className="space-y-6 max-w-2xl">
          <p className="text-gold-500 tracking-[0.3em] uppercase text-xs font-body">
            Next Exclusive Event
          </p>

          <h2 className="font-heading text-3xl md:text-5xl font-bold text-ivory leading-tight">
            {title}
          </h2>

          <p className="text-charcoal-300 leading-relaxed max-w-lg">
            {description}
          </p>

          <p className="text-charcoal-400 text-sm">
            {location}
          </p>

          <div className="pt-2">
            <EventCountdown targetDate={startDate} />
          </div>

          <div className="pt-4">
            <Link
              href={`/portal/events/${id}`}
              className="inline-flex items-center justify-center h-11 px-8 bg-gold-500 text-noir text-sm tracking-widest uppercase font-medium rounded-sm hover:bg-gold-400 transition-colors btn-shimmer"
            >
              Register Now
            </Link>
          </div>
        </StaggerChildren>
      </div>
    </section>
  );
}
