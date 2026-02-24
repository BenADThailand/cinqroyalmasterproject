import { db } from "@/lib/db";
import { CollectionGallery } from "@/components/collection/collection-gallery";

export default async function ResidencesPage() {
  const [units, sellingPoints] = await Promise.all([
    db.unit.findMany({
      where: { status: { not: "HIDDEN" } },
      orderBy: { sortOrder: "asc" },
    }),
    db.sellingPoint.findMany(),
  ]);

  const spByUnit = new Map(
    sellingPoints.map((sp) => [sp.order, sp])
  );

  const unitsWithTheme = units.map((unit) => {
    const sp = spByUnit.get(unit.unitNumber);
    return {
      ...unit,
      imageUrl: unit.posterImage,
      themeEn: sp?.themeEn ?? null,
      headlineEn: sp?.headlineEn ?? null,
    };
  });

  return <CollectionGallery units={unitsWithTheme} />;
}
