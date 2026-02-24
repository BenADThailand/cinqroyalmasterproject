"use client";

import { useState, useEffect, use } from "react";
import { Link } from "@/i18n/routing";
import {
  CalendarDays,
  MapPin,
  Clock,
  Users,
  ChevronRight,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/cn";

interface EventData {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  location: string;
  startDate: string;
  endDate: string;
  maxCapacity: number;
  registeredCount: number;
  timeSlots: { id: string; label: string; available: number }[];
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function formatTime(dateStr: string): string {
  return new Date(dateStr).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export default function EventDetailPage({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  const { eventId } = use(params);
  const [event, setEvent] = useState<EventData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSlot, setSelectedSlot] = useState<string>("");
  const [guestCount, setGuestCount] = useState(1);
  const [registering, setRegistering] = useState(false);
  const [registered, setRegistered] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const t = useTranslations("portal.events");

  function getLabel(key: string, fallback: string): string {
    try {
      return t(key);
    } catch {
      return fallback;
    }
  }

  // Fetch event data from API
  useEffect(() => {
    async function fetchEvent() {
      try {
        const res = await fetch(`/api/events/${eventId}`);
        if (res.ok) {
          const data = await res.json();
          setEvent({
            id: data.id,
            title: data.titleEn,
            description: data.descriptionEn,
            longDescription: data.descriptionEn || "",
            location: data.location,
            startDate: data.startDate,
            endDate: data.endDate,
            maxCapacity: data.maxCapacity,
            registeredCount: data.registrations?.length ?? 0,
            timeSlots: (data.timeSlots || []).map(
              (slot: {
                id: string;
                startTime: string;
                endTime: string;
                maxCapacity: number;
                currentCount: number;
              }) => ({
                id: slot.id,
                label: `${formatTime(slot.startTime)} - ${formatTime(slot.endTime)}`,
                available: slot.maxCapacity - slot.currentCount,
              })
            ),
          });
        }
      } catch {
        // Event not found
      } finally {
        setLoading(false);
      }
    }
    fetchEvent();
  }, [eventId]);

  async function handleRegister() {
    if (!selectedSlot) {
      setError("Please select a time slot");
      return;
    }

    setRegistering(true);
    setError(null);

    try {
      const res = await fetch(`/api/events/${eventId}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          timeSlotId: selectedSlot,
          guestCount: guestCount - 1, // guestCount is additional guests, we subtract self
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to register for event");
      }

      setRegistered(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unexpected error occurred"
      );
    } finally {
      setRegistering(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="size-8 animate-spin text-gold-500" />
      </div>
    );
  }

  if (!event) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <h1 className="font-heading text-2xl font-bold text-noir">
          Event Not Found
        </h1>
        <p className="mt-2 font-body text-charcoal-500">
          The event you are looking for does not exist.
        </p>
        <Link
          href="/portal/events"
          className="mt-6 font-body text-sm font-medium uppercase tracking-wider text-gold-600 hover:text-gold-700"
        >
          Back to Events
        </Link>
      </div>
    );
  }

  const spotsLeft = event.maxCapacity - event.registeredCount;

  if (registered) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <div className="rounded-sm bg-pearl p-4 mb-6">
          <CheckCircle2 className="size-12 text-gold-600" />
        </div>
        <h1 className="font-heading text-3xl font-bold text-noir text-center">
          Registration Confirmed
        </h1>
        <p className="mt-3 max-w-md text-center font-body text-base text-charcoal-500">
          You have been registered for{" "}
          <span className="font-medium text-noir">{event.title}</span>. You
          will receive a confirmation via email and SMS.
        </p>
        <div className="mt-8 flex gap-4">
          <Button variant="primary" asChild>
            <Link href="/portal/events">Back to Events</Link>
          </Button>
          <Button variant="secondary" asChild>
            <Link href="/portal/dashboard">Dashboard</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-8 lg:px-16 py-16 space-y-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 font-body text-sm text-charcoal-400">
        <Link
          href="/portal/events"
          className="hover:text-gold-600 transition-colors"
        >
          Events
        </Link>
        <ChevronRight className="size-3.5" aria-hidden="true" />
        <span className="text-noir font-medium">{event.title}</span>
      </nav>

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="font-heading text-3xl font-bold text-noir md:text-4xl">
            {event.title}
          </h1>
          <p className="mt-2 font-body text-base text-charcoal-500">
            {event.description}
          </p>
        </div>
        <Badge variant={spotsLeft > 0 ? "gold" : "default"} className="shrink-0">
          {spotsLeft > 0 ? `${spotsLeft} spots left` : "Full"}
        </Badge>
      </div>

      <Separator gold />

      {/* Event details */}
      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-8">
          {/* About */}
          <section>
            <h2 className="font-heading text-2xl font-semibold text-noir mb-4">
              About This Event
            </h2>
            <p className="font-body text-base leading-relaxed text-charcoal-600">
              {event.longDescription}
            </p>
          </section>

          {/* Meta information */}
          <section className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-sm border border-charcoal-200 bg-white p-4 shadow-card">
              <CalendarDays className="size-5 text-gold-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-body text-xs uppercase tracking-wider text-charcoal-400">
                  Date
                </p>
                <p className="mt-1 font-body text-sm font-medium text-noir">
                  {formatDate(event.startDate)}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-sm border border-charcoal-200 bg-white p-4 shadow-card">
              <Clock className="size-5 text-gold-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-body text-xs uppercase tracking-wider text-charcoal-400">
                  Time
                </p>
                <p className="mt-1 font-body text-sm font-medium text-noir">
                  {formatTime(event.startDate)} — {formatTime(event.endDate)}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-sm border border-charcoal-200 bg-white p-4 shadow-card">
              <MapPin className="size-5 text-gold-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-body text-xs uppercase tracking-wider text-charcoal-400">
                  Location
                </p>
                <p className="mt-1 font-body text-sm font-medium text-noir">
                  {event.location}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-sm border border-charcoal-200 bg-white p-4 shadow-card">
              <Users className="size-5 text-gold-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-body text-xs uppercase tracking-wider text-charcoal-400">
                  Capacity
                </p>
                <p className="mt-1 font-body text-sm font-medium text-noir">
                  {event.registeredCount} / {event.maxCapacity} registered
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Sidebar — Registration */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-sm border border-charcoal-200 bg-white p-6 shadow-card space-y-6">
            <h3 className="font-heading text-lg font-semibold text-noir">
              {getLabel("selectSlot", "Select Time Slot")}
            </h3>

            {/* Time slot selection */}
            <div className="space-y-3">
              {event.timeSlots.map((slot) => (
                <label
                  key={slot.id}
                  className={cn(
                    "flex items-center justify-between rounded-sm border p-3 cursor-pointer transition-colors",
                    selectedSlot === slot.id
                      ? "border-gold-500 bg-gold-200/10"
                      : "border-charcoal-200 hover:border-gold-400"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="timeSlot"
                      value={slot.id}
                      checked={selectedSlot === slot.id}
                      onChange={(e) => setSelectedSlot(e.target.value)}
                      className="accent-gold-500"
                    />
                    <span className="font-body text-sm text-noir">
                      {slot.label}
                    </span>
                  </div>
                  <span className="font-body text-xs text-charcoal-400">
                    {slot.available} spots
                  </span>
                </label>
              ))}
            </div>

            {/* Guest count */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium uppercase tracking-wider text-charcoal-600">
                {getLabel("guests", "Number of Guests")}
              </label>
              <select
                value={guestCount}
                onChange={(e) => setGuestCount(Number(e.target.value))}
                className="flex h-10 w-full items-center justify-between rounded-sm border border-charcoal-200 bg-white px-3 py-2 font-body text-sm text-noir transition-colors focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500"
              >
                <option value={1}>1 Guest</option>
                <option value={2}>2 Guests</option>
                <option value={3}>3 Guests</option>
                <option value={4}>4 Guests</option>
              </select>
            </div>

            <Separator />

            {/* Error */}
            {error && (
              <div className="rounded-sm border border-error/20 bg-error/5 px-4 py-3">
                <p className="text-xs text-error">{error}</p>
              </div>
            )}

            <Button
              variant="primary"
              size="lg"
              className="w-full"
              onClick={handleRegister}
              disabled={registering || spotsLeft <= 0}
            >
              {registering ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Registering...
                </>
              ) : spotsLeft <= 0 ? (
                "Event Full"
              ) : (
                getLabel("confirmRegistration", "Confirm Registration")
              )}
            </Button>

            <p className="font-body text-xs text-charcoal-400 text-center">
              You will receive a confirmation via email and SMS
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
