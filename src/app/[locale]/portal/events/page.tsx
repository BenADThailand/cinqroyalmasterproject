"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { TabNav } from "@/components/navigation/tab-nav";
import { EventCard } from "@/components/cards/event-card";
import { FeaturedEventHero } from "@/components/cards/featured-event-hero";
import { ScrollReveal } from "@/components/animation/scroll-reveal";
import { StaggerChildren } from "@/components/animation/stagger-children";
import { cn } from "@/lib/cn";

interface EventData {
  id: string;
  titleEn: string;
  descriptionEn: string;
  location: string;
  startDate: string;
  endDate: string;
  maxCapacity: number;
  imageUrl: string | null;
  registrations: { id: string }[];
  timeSlots: { id: string }[];
}

const tabs = [
  { label: "Upcoming", value: "upcoming" },
  { label: "Past Events", value: "past" },
];

export default function EventsPage() {
  const [activeTab, setActiveTab] = useState("upcoming");
  const [events, setEvents] = useState<{
    upcoming: EventData[];
    past: EventData[];
  }>({ upcoming: [], past: [] });
  const [loading, setLoading] = useState(true);
  const t = useTranslations("portal.events");

  useEffect(() => {
    fetch("/api/events")
      .then((res) => (res.ok ? res.json() : { upcoming: [], past: [] }))
      .then((data) => setEvents(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  function getLabel(key: string, fallback: string): string {
    try {
      return t(key);
    } catch {
      return fallback;
    }
  }

  const currentEvents =
    activeTab === "upcoming" ? events.upcoming : events.past;
  const featuredEvent = events.upcoming[0];
  const remainingEvents = activeTab === "upcoming" ? events.upcoming.slice(1) : events.past;

  return (
    <div className="mx-auto max-w-5xl px-8 lg:px-16">
      {/* Header */}
      <div className="py-16">
        <ScrollReveal animation="fade-up">
          <p className="text-gold-500 tracking-[0.2em] uppercase text-xs font-body mb-4">
            Cinq Royal
          </p>
          <h1 className="font-heading text-3xl font-bold text-noir md:text-4xl">
            {getLabel("title", "Exclusive Events")}
          </h1>
          <p className="mt-2 font-body text-base text-charcoal-500">
            {getLabel("subtitle", "Curated gatherings for the Cinq Royal community")}
          </p>
        </ScrollReveal>
        <ScrollReveal animation="fade-in" delay={300}>
          <div className="h-px w-16 bg-gold-500 mt-8" />
        </ScrollReveal>
      </div>

      <div className="space-y-10 pb-16">
        {/* Featured Event Hero */}
        {!loading && featuredEvent && activeTab === "upcoming" && (
          <ScrollReveal animation="scale-in">
            <FeaturedEventHero
              id={featuredEvent.id}
              title={featuredEvent.titleEn}
              description={featuredEvent.descriptionEn}
              startDate={featuredEvent.startDate}
              location={featuredEvent.location}
            />
          </ScrollReveal>
        )}

        {/* Tabs */}
        <TabNav tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

        {/* Events Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-16">
            <p className="font-body text-charcoal-400">Loading events...</p>
          </div>
        ) : (
          <StaggerChildren
            interval={100}
            animation="fade-up"
            className="grid gap-6 sm:grid-cols-2"
          >
            {(activeTab === "upcoming" ? remainingEvents : currentEvents).map((event) => (
              <Link
                key={event.id}
                href={`/portal/events/${event.id}`}
                className={cn(
                  "block luxury-card rounded-sm",
                  "hover:translate-y-[-4px] hover:shadow-modal"
                )}
              >
                <EventCard
                  title={event.titleEn}
                  description={event.descriptionEn}
                  location={event.location}
                  startDate={event.startDate}
                  endDate={event.endDate}
                  spotsLeft={event.maxCapacity - event.registrations.length}
                />
              </Link>
            ))}
          </StaggerChildren>
        )}

        {!loading && (activeTab === "upcoming" ? remainingEvents : currentEvents).length === 0 && (
          <div className="flex flex-col items-center justify-center py-16">
            <p className="font-body text-charcoal-400">
              No events to display in this category.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
