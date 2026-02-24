"use client";

import { use, useState, useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import { ChevronRight } from "lucide-react";

/* ─── Types ─── */

interface UnitData {
  id: string;
  unitNumber: number;
  titleEn: string;
  titleMy: string;
  descriptionEn: string;
  descriptionMy: string;
  storyEn: string;
  storyMy: string;
  videoPlaybackId: string | null;
  galleryImages: string;
  status: string;
  priceUsd: number | null;
}

export default function EditUnitPage({
  params,
}: {
  params: Promise<{ unitId: string }>;
}) {
  const { unitId } = use(params);
  const t = useTranslations("common");
  const [unit, setUnit] = useState<UnitData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusValue, setStatusValue] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    fetch(`/api/admin/units/${unitId}`)
      .then((res) => res.json())
      .then((data) => {
        setUnit(data);
        setStatusValue(data.status);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [unitId]);

  const handleSave = async () => {
    if (!formRef.current || !unit) return;
    setSaving(true);

    const formData = new FormData(formRef.current);
    const galleryRaw = formData.get("galleryImages") as string;
    let galleryImages: string[];
    try {
      galleryImages = galleryRaw
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);
    } catch {
      galleryImages = [];
    }

    const body = {
      titleEn: formData.get("titleEn") as string,
      titleMy: formData.get("titleMy") as string,
      descriptionEn: formData.get("descriptionEn") as string,
      descriptionMy: formData.get("descriptionMy") as string,
      storyEn: formData.get("storyEn") as string,
      storyMy: formData.get("storyMy") as string,
      videoPlaybackId: (formData.get("videoPlaybackId") as string) || null,
      galleryImages: JSON.stringify(galleryImages),
      status: statusValue,
      priceUsd: parseFloat(formData.get("priceUsd") as string) || null,
    };

    try {
      const res = await fetch(`/api/admin/units/${unitId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (res.ok) {
        const updated = await res.json();
        setUnit(updated);
      }
    } finally {
      setSaving(false);
    }
  };

  if (loading || !unit) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-charcoal-500">{loading ? "Loading unit..." : "Unit not found"}</p>
      </div>
    );
  }

  let galleryUrls: string[] = [];
  try {
    galleryUrls = JSON.parse(unit.galleryImages);
  } catch {
    galleryUrls = [];
  }

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-charcoal-400">
        <Link href="/admin/units" className="transition-colors hover:text-gold-500">
          Units
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-noir">Edit Unit #{unit.unitNumber}</span>
      </div>

      {/* Page Header */}
      <div>
        <h1 className="font-heading text-2xl font-bold text-noir">
          Edit Unit
        </h1>
        <p className="mt-1 font-body text-sm text-charcoal-500">
          {unit.titleEn} — Unit #{unit.unitNumber}
        </p>
      </div>

      {/* Form */}
      <form ref={formRef} onSubmit={(e) => e.preventDefault()} className="space-y-8">
        {/* Basic Info */}
        <section className="rounded-sm border border-charcoal-200 bg-white p-6">
          <h2 className="mb-4 font-heading text-lg font-semibold text-noir">
            Basic Information
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Input
              label="Title (English)"
              name="titleEn"
              defaultValue={unit.titleEn}
              placeholder="Enter unit title in English"
            />
            <Input
              label="Title (Myanmar)"
              name="titleMy"
              defaultValue={unit.titleMy}
              placeholder="Enter unit title in Myanmar"
            />
            <div className="md:col-span-2">
              <Textarea
                label="Description (English)"
                name="descriptionEn"
                defaultValue={unit.descriptionEn}
                placeholder="Enter description in English"
              />
            </div>
            <div className="md:col-span-2">
              <Textarea
                label="Description (Myanmar)"
                name="descriptionMy"
                defaultValue={unit.descriptionMy}
                placeholder="Enter description in Myanmar"
              />
            </div>
          </div>
        </section>

        <Separator />

        {/* Story */}
        <section className="rounded-sm border border-charcoal-200 bg-white p-6">
          <h2 className="mb-4 font-heading text-lg font-semibold text-noir">
            Story
          </h2>
          <div className="space-y-4">
            <Textarea
              label="Story (English)"
              name="storyEn"
              defaultValue={unit.storyEn}
              placeholder="Enter the unit's narrative story in English"
            />
            <Textarea
              label="Story (Myanmar)"
              name="storyMy"
              defaultValue={unit.storyMy}
              placeholder="Enter the unit's narrative story in Myanmar"
            />
          </div>
        </section>

        <Separator />

        {/* Media */}
        <section className="rounded-sm border border-charcoal-200 bg-white p-6">
          <h2 className="mb-4 font-heading text-lg font-semibold text-noir">
            Media
          </h2>
          <div className="space-y-4">
            <Input
              label="Video Playback ID"
              name="videoPlaybackId"
              defaultValue={unit.videoPlaybackId || ""}
              placeholder="Enter video playback ID"
            />
            <Textarea
              label="Gallery Image URLs"
              name="galleryImages"
              defaultValue={galleryUrls.join("\n")}
              placeholder="Enter image URLs, one per line"
              hint="One URL per line"
            />
          </div>
        </section>

        <Separator />

        {/* Status & Price */}
        <section className="rounded-sm border border-charcoal-200 bg-white p-6">
          <h2 className="mb-4 font-heading text-lg font-semibold text-noir">
            Status & Pricing
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Select value={statusValue} onValueChange={setStatusValue}>
              <SelectTrigger label="Status">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="AVAILABLE">Available</SelectItem>
                <SelectItem value="RESERVED">Reserved</SelectItem>
                <SelectItem value="SOLD">Sold</SelectItem>
                <SelectItem value="HIDDEN">Hidden</SelectItem>
              </SelectContent>
            </Select>
            <Input
              label="Price (USD)"
              name="priceUsd"
              type="number"
              defaultValue={String(unit.priceUsd || "")}
              placeholder="Enter price in USD"
              hint="Only visible to administrators"
            />
          </div>
        </section>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3">
          <Link href="/admin/units">
            <Button variant="secondary" size="md">
              {t("cancel")}
            </Button>
          </Link>
          <Button
            variant="primary"
            size="md"
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? "Saving..." : t("save")}
          </Button>
        </div>
      </form>
    </div>
  );
}
