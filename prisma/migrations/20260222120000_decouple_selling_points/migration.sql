-- CreateTable
CREATE TABLE "SellingPoint" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "order" INTEGER NOT NULL,
    "sellingPoint" TEXT NOT NULL,
    "themeEn" TEXT NOT NULL,
    "headlineEn" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "SellingPoint_order_key" ON "SellingPoint"("order");

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Unit" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "unitNumber" INTEGER NOT NULL,
    "slug" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'AVAILABLE',
    "titleEn" TEXT NOT NULL,
    "titleMy" TEXT NOT NULL DEFAULT '',
    "descriptionEn" TEXT NOT NULL,
    "descriptionMy" TEXT NOT NULL DEFAULT '',
    "storyEn" TEXT NOT NULL DEFAULT '',
    "storyMy" TEXT NOT NULL DEFAULT '',
    "videoPlaybackId" TEXT,
    "posterImage" TEXT,
    "galleryImages" TEXT NOT NULL DEFAULT '[]',
    "priceUsd" REAL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Unit" ("id", "unitNumber", "slug", "status", "titleEn", "titleMy", "descriptionEn", "descriptionMy", "storyEn", "storyMy", "videoPlaybackId", "posterImage", "galleryImages", "priceUsd", "sortOrder", "createdAt", "updatedAt")
SELECT "id", "unitNumber", "slug", "status", "titleEn", "titleMy", "descriptionEn", "descriptionMy", "storyEn", "storyMy", "videoPlaybackId", "posterImage", "galleryImages", "priceUsd", "sortOrder", "createdAt", "updatedAt" FROM "Unit";
DROP TABLE "Unit";
ALTER TABLE "new_Unit" RENAME TO "Unit";
CREATE UNIQUE INDEX "Unit_unitNumber_key" ON "Unit"("unitNumber");
CREATE UNIQUE INDEX "Unit_slug_key" ON "Unit"("slug");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
