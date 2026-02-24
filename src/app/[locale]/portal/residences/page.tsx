import { col, queryToArray, query, where, orderBy, getDocs } from "@/lib/db";
import { CollectionGallery } from "@/components/collection/collection-gallery";

export default async function ResidencesPage() {
  const [unitsSnap, spSnap] = await Promise.all([
    getDocs(query(col("units"), where("status", "in", ["AVAILABLE", "RESERVED", "SOLD"]), orderBy("sortOrder", "asc"))),
    getDocs(col("sellingPoints")),
  ]);

  const units = queryToArray(unitsSnap);
  const sellingPoints = queryToArray(spSnap);

  const spByUnit = new Map(
    sellingPoints.map((sp) => [sp.order as number, sp])
  );

  const unitsWithTheme = units.map((unit) => {
    const sp = spByUnit.get(unit.unitNumber as number);
    return {
      slug: unit.slug as string,
      titleEn: unit.titleEn as string,
      descriptionEn: unit.descriptionEn as string,
      storyEn: (unit.storyEn as string) ?? null,
      status: unit.status as string,
      imageUrl: unit.posterImage as string | null,
      themeEn: (sp?.themeEn as string) ?? null,
      headlineEn: (sp?.headlineEn as string) ?? null,
    };
  });

  return <CollectionGallery units={unitsWithTheme} />;
}
