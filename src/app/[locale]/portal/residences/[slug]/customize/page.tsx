"use client";

import { useState, useEffect } from "react";
import { use } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { ChevronRight, Check, Palette, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/cn";

const layoutOptions = [
  {
    id: "standard",
    title: "Standard Layout",
    description:
      "The architect's original vision. Balanced proportions with distinct rooms for formal and informal living.",
  },
  {
    id: "open-plan",
    title: "Open Plan",
    description:
      "Flowing spaces with minimal partitions. Kitchen, dining, and living areas merge into one grand entertaining space.",
  },
  {
    id: "family-suite",
    title: "Family Suite",
    description:
      "Reconfigured for multigenerational living. A private wing with its own entrance and sitting area for extended family.",
  },
];

const lifestyleThemes = [
  {
    id: "modern-minimalist",
    title: "Modern Minimalist",
    description: "Clean lines, neutral palette, curated simplicity.",
  },
  {
    id: "timeless-classic",
    title: "Timeless Classic",
    description: "Rich woods, warm metals, traditional craftsmanship.",
  },
  {
    id: "tropical-luxe",
    title: "Tropical Luxe",
    description: "Natural textures, verdant accents, indoor-outdoor flow.",
  },
  {
    id: "zen-sanctuary",
    title: "Zen Sanctuary",
    description: "Meditative calm, organic materials, balanced proportions.",
  },
];

const materialSwatches = [
  { id: "teak", label: "Myanmar Teak", color: "#8B6914" },
  { id: "marble", label: "Carrara Marble", color: "#E8E4DF" },
  { id: "brass", label: "Aged Brass", color: "#C5A46D" },
  { id: "slate", label: "Natural Slate", color: "#4A4A4A" },
  { id: "jade", label: "Myanmar Jade", color: "#5B8B5A" },
  { id: "ivory", label: "Pearl Ivory", color: "#FAF8F5" },
];

export default function CustomizePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const [selectedLayout, setSelectedLayout] = useState<string | null>(null);
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null);
  const [unitId, setUnitId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const t = useTranslations("portal.residences");

  const unitTitle = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  function getLabel(key: string, fallback: string): string {
    try {
      return t(key);
    } catch {
      return fallback;
    }
  }

  // Fetch the unit by slug to get the unitId
  useEffect(() => {
    async function fetchUnit() {
      try {
        const res = await fetch(`/api/units?slug=${slug}`);
        if (res.ok) {
          const data = await res.json();
          const unit = Array.isArray(data)
            ? data.find((u: { slug: string }) => u.slug === slug)
            : data;
          if (unit?.id) {
            setUnitId(unit.id);
          }
        }
      } catch {
        // silently fail
      }
    }
    fetchUnit();
  }, [slug]);

  async function handleSubmitPreferences() {
    if (!unitId) {
      setError("Unable to resolve residence. Please try again.");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/customizations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          unitId,
          layoutChoice: selectedLayout,
          lifestyleTheme: selectedTheme,
          selections: {},
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to save customizations");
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
          Preferences Saved
        </h1>
        <p className="mt-3 max-w-md text-center font-body text-base text-charcoal-500">
          Your customization preferences have been saved. Our design team will
          incorporate your selections into a personalized proposal.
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
        <span className="text-noir font-medium">Customize</span>
      </nav>

      {/* Header */}
      <div>
        <h1 className="font-heading text-3xl font-bold text-noir md:text-4xl">
          {getLabel("customize.title", "Personalize Your Residence")}
        </h1>
        <p className="mt-2 font-body text-base text-charcoal-500">
          Tailor{" "}
          <span className="font-medium text-noir">{unitTitle}</span> to
          reflect your family&apos;s lifestyle and taste.
        </p>
      </div>

      <Separator gold />

      {/* Layout Options */}
      <section>
        <h2 className="font-heading text-2xl font-semibold text-noir mb-6">
          Layout Options
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {layoutOptions.map((layout) => {
            const isSelected = selectedLayout === layout.id;
            return (
              <button
                key={layout.id}
                type="button"
                onClick={() => setSelectedLayout(layout.id)}
                className={cn(
                  "relative flex flex-col rounded-sm border p-6 text-left transition-all duration-200 cursor-pointer",
                  isSelected
                    ? "border-gold-500 bg-gold-200/10 shadow-elevated"
                    : "border-charcoal-200 bg-white shadow-card hover:border-gold-400 hover:shadow-elevated"
                )}
              >
                {isSelected && (
                  <div className="absolute top-3 right-3 rounded-full bg-gold-500 p-1">
                    <Check className="size-3 text-noir" />
                  </div>
                )}
                <h3 className="font-heading text-base font-semibold text-noir">
                  {layout.title}
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-charcoal-500">
                  {layout.description}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Lifestyle Theme */}
      <section>
        <h2 className="font-heading text-2xl font-semibold text-noir mb-6">
          Lifestyle Theme
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {lifestyleThemes.map((theme) => {
            const isSelected = selectedTheme === theme.id;
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => setSelectedTheme(theme.id)}
                className={cn(
                  "relative flex flex-col rounded-sm border p-5 text-left transition-all duration-200 cursor-pointer",
                  isSelected
                    ? "border-gold-500 bg-gold-200/10 shadow-elevated"
                    : "border-charcoal-200 bg-white shadow-card hover:border-gold-400 hover:shadow-elevated"
                )}
              >
                {isSelected && (
                  <div className="absolute top-3 right-3 rounded-full bg-gold-500 p-1">
                    <Check className="size-3 text-noir" />
                  </div>
                )}
                <div className="mb-3 inline-flex rounded-sm bg-pearl p-2.5">
                  <Palette
                    className="size-5 text-charcoal-600"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-heading text-sm font-semibold text-noir">
                  {theme.title}
                </h3>
                <p className="mt-1 font-body text-xs leading-relaxed text-charcoal-500">
                  {theme.description}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Materials & Finishes */}
      <section>
        <h2 className="font-heading text-2xl font-semibold text-noir mb-6">
          Materials &amp; Finishes
        </h2>
        <p className="mb-4 font-body text-sm text-charcoal-500">
          Preview our curated material palette. Final selections will be made
          during your design consultation.
        </p>
        <div className="grid grid-cols-3 gap-4 sm:grid-cols-6">
          {materialSwatches.map((swatch) => (
            <div key={swatch.id} className="flex flex-col items-center gap-2">
              <div
                className="h-16 w-16 rounded-sm border border-charcoal-200 shadow-card"
                style={{ backgroundColor: swatch.color }}
                title={swatch.label}
              />
              <p className="font-body text-xs text-charcoal-500 text-center">
                {swatch.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <Separator gold />

      {/* Error */}
      {error && (
        <div className="rounded-sm border border-error/20 bg-error/5 px-4 py-3">
          <p className="text-sm text-error">{error}</p>
        </div>
      )}

      {/* Submit */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button
          variant="primary"
          size="lg"
          onClick={handleSubmitPreferences}
          disabled={submitting || !unitId}
        >
          {submitting ? (
            <>
              <Loader2 className="mr-2 size-4 animate-spin" />
              Saving...
            </>
          ) : (
            "Submit Preferences"
          )}
        </Button>
        <Button variant="ghost" size="lg" asChild>
          <Link href={`/portal/residences/${slug}`}>Back to Residence</Link>
        </Button>
      </section>
    </div>
  );
}
