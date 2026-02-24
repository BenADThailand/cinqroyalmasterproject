"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { use } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  viewingRequestSchema,
  type ViewingRequestInput,
} from "@/lib/validations/portal";
import { Link } from "@/i18n/routing";
import { ChevronRight, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

export default function ViewingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const [submitted, setSubmitted] = useState(false);
  const [unitId, setUnitId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const t = useTranslations("portal.residences");

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ViewingRequestInput>({
    resolver: zodResolver(viewingRequestSchema),
    defaultValues: {
      preferredDate: "",
      preferredTime: "",
      notes: "",
    },
  });

  function getLabel(key: string, fallback: string): string {
    try {
      return t(key);
    } catch {
      return fallback;
    }
  }

  const unitTitle = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  // Fetch the unit by slug to get the unitId
  useEffect(() => {
    async function fetchUnit() {
      try {
        const res = await fetch(`/api/units?slug=${slug}`);
        if (res.ok) {
          const data = await res.json();
          // Handle both array response and single object
          const unit = Array.isArray(data)
            ? data.find((u: { slug: string }) => u.slug === slug)
            : data;
          if (unit?.id) {
            setUnitId(unit.id);
          }
        }
      } catch {
        // silently fail - unit lookup is best-effort for slug->id resolution
      }
    }
    fetchUnit();
  }, [slug]);

  async function onSubmit(data: ViewingRequestInput) {
    if (!unitId) {
      setError("Unable to resolve residence. Please try again.");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/viewing-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          unitId,
          preferredDate: data.preferredDate,
          preferredTime: data.preferredTime,
          notes: data.notes || null,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to submit viewing request");
      }

      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unexpected error occurred"
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <div className="rounded-sm bg-pearl p-4 mb-6">
          <CheckCircle2 className="size-12 text-gold-600" />
        </div>
        <h1 className="font-heading text-3xl font-bold text-noir text-center">
          Viewing Request Submitted
        </h1>
        <p className="mt-3 max-w-md text-center font-body text-base text-charcoal-500">
          Your private viewing request has been received. Our concierge team
          will confirm your appointment within 24 hours.
        </p>
        <div className="mt-8 flex gap-4">
          <Button variant="primary" asChild>
            <Link href={`/portal/residences/${slug}`}>Back to Residence</Link>
          </Button>
          <Button variant="secondary" asChild>
            <Link href="/portal/residences">View All Residences</Link>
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
          href="/portal/residences"
          className="hover:text-gold-600 transition-colors"
        >
          The Collection
        </Link>
        <ChevronRight className="size-3.5" aria-hidden="true" />
        <Link
          href={`/portal/residences/${slug}`}
          className="hover:text-gold-600 transition-colors"
        >
          {unitTitle}
        </Link>
        <ChevronRight className="size-3.5" aria-hidden="true" />
        <span className="text-noir font-medium">Request Viewing</span>
      </nav>

      {/* Header */}
      <div>
        <h1 className="font-heading text-3xl font-bold text-noir md:text-4xl">
          {getLabel("viewing.title", "Request Private Viewing")}
        </h1>
        <p className="mt-2 font-body text-base text-charcoal-500">
          Schedule an exclusive viewing of{" "}
          <span className="font-medium text-noir">{unitTitle}</span>
        </p>
      </div>

      <Separator gold />

      {/* Form */}
      <div className="max-w-lg">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <Input
            label="Preferred Date"
            type="date"
            {...register("preferredDate")}
            error={errors.preferredDate?.message}
            hint="Select your preferred viewing date"
          />

          <Select
            onValueChange={(value) => setValue("preferredTime", value)}
          >
            <SelectTrigger label="Preferred Time">
              <SelectValue placeholder="Select a time slot" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="morning">
                Morning (9:00 AM - 12:00 PM)
              </SelectItem>
              <SelectItem value="afternoon">
                Afternoon (12:00 PM - 4:00 PM)
              </SelectItem>
              <SelectItem value="evening">
                Evening (4:00 PM - 7:00 PM)
              </SelectItem>
            </SelectContent>
          </Select>
          {errors.preferredTime && (
            <p className="text-xs text-error" role="alert">
              {errors.preferredTime.message}
            </p>
          )}

          <Textarea
            label="Additional Notes"
            placeholder="Any special requirements or questions..."
            hint="Let us know how we can make your viewing exceptional"
            rows={4}
            {...register("notes")}
            error={errors.notes?.message}
          />

          {error && (
            <div className="rounded-sm border border-error/20 bg-error/5 px-4 py-3">
              <p className="text-sm text-error">{error}</p>
            </div>
          )}

          <div className="flex items-center gap-4 pt-4">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={submitting || !unitId}
            >
              {submitting ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Submit Request"
              )}
            </Button>
            <Button variant="ghost" size="lg" asChild>
              <Link href={`/portal/residences/${slug}`}>Cancel</Link>
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
