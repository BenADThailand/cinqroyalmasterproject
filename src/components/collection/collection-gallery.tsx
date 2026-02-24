"use client";

import { useRef } from "react";
import { ResidenceSection } from "./residence-section";
import { CollectionNav } from "./collection-nav";

interface Unit {
  slug: string;
  titleEn: string;
  descriptionEn: string;
  storyEn: string | null;
  status: string;
  imageUrl?: string | null;
  themeEn?: string | null;
  headlineEn?: string | null;
}

interface CollectionGalleryProps {
  units: Unit[];
}

export function CollectionGallery({ units }: CollectionGalleryProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div className="relative">
      <div
        ref={containerRef}
        className="snap-y snap-mandatory overflow-y-auto h-screen"
        style={{ scrollBehavior: "smooth" }}
      >
        {units.map((unit, index) => (
          <div key={unit.slug} data-residence-index={index}>
            <ResidenceSection
              title={unit.titleEn}
              description={unit.descriptionEn}
              story={unit.storyEn || unit.descriptionEn}
              slug={unit.slug}
              status={unit.status}
              imageUrl={unit.imageUrl ?? undefined}
              themeEn={unit.themeEn ?? undefined}
              headlineEn={unit.headlineEn ?? undefined}
              index={index}
            />
          </div>
        ))}
      </div>

      <CollectionNav
        totalUnits={units.length}
        containerRef={containerRef}
      />
    </div>
  );
}
