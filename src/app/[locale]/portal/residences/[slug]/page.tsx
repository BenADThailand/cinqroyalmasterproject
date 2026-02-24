import { Link } from "@/i18n/routing";
import { Maximize, Play } from "lucide-react";
import { ImageGallery } from "@/components/media/image-gallery";
import { db } from "@/lib/db";
import { UnitDetailClient } from "./unit-detail-client";

export default async function UnitDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const unit = await db.unit.findUnique({ where: { slug } });

  const sellingPoint = unit
    ? await db.sellingPoint.findUnique({ where: { order: unit.unitNumber } })
    : null;

  if (!unit) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <h1 className="font-heading text-2xl font-bold text-noir">
          Residence Not Found
        </h1>
        <p className="mt-2 font-body text-charcoal-500">
          The residence you are looking for does not exist.
        </p>
        <Link
          href="/portal/residences"
          className="mt-6 font-body text-sm font-medium uppercase tracking-wider text-gold-600 hover:text-gold-700"
        >
          Back to The Collection
        </Link>
      </div>
    );
  }

  return (
    <UnitDetailClient
      unit={{
        id: unit.id,
        slug: unit.slug,
        titleEn: unit.titleEn,
        descriptionEn: unit.descriptionEn,
        storyEn: unit.storyEn,
        status: unit.status,
        unitNumber: unit.unitNumber,
        videoPlaybackId: unit.videoPlaybackId,
        posterImage: unit.posterImage,
      }}
      sellingPoint={
        sellingPoint
          ? { themeEn: sellingPoint.themeEn, headlineEn: sellingPoint.headlineEn }
          : null
      }
    />
  );
}
