import { Link } from "@/i18n/routing";
import { Maximize, Play } from "lucide-react";
import { ImageGallery } from "@/components/media/image-gallery";
import { col, docToObj, queryToArray, query, where, limit, getDocs } from "@/lib/db";
import { UnitDetailClient } from "./unit-detail-client";

export default async function UnitDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const unitSnap = await getDocs(
    query(col("units"), where("slug", "==", slug), limit(1))
  );
  const unit = unitSnap.empty ? null : docToObj(unitSnap.docs[0]);

  let sellingPoint = null;
  if (unit) {
    const spSnap = await getDocs(
      query(col("sellingPoints"), where("order", "==", unit.unitNumber), limit(1))
    );
    sellingPoint = spSnap.empty ? null : docToObj(spSnap.docs[0]);
  }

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
        slug: unit.slug as string,
        titleEn: unit.titleEn as string,
        descriptionEn: unit.descriptionEn as string,
        storyEn: unit.storyEn as string,
        status: unit.status as string,
        unitNumber: unit.unitNumber as number,
        videoPlaybackId: unit.videoPlaybackId as string | null,
        posterImage: unit.posterImage as string | null,
      }}
      sellingPoint={
        sellingPoint
          ? { themeEn: sellingPoint.themeEn as string, headlineEn: sellingPoint.headlineEn as string }
          : null
      }
    />
  );
}
