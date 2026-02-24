"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, Maximize2 } from "lucide-react";
import { cn } from "@/lib/cn";

interface GalleryImage {
  src: string;
  alt: string;
}

interface ImageGalleryProps {
  /** Array of images to display in the gallery */
  images: GalleryImage[];
  /** Number of grid columns: 2 or 3 */
  columns?: 2 | 3;
  /** Additional class names for the grid wrapper */
  className?: string;
}

/* ── Placeholder thumbnail when no real images are provided ── */
function PlaceholderCard({ index }: { index: number }) {
  return (
    <div
      className={cn(
        "flex items-center justify-center",
        "aspect-[4/3] rounded-[var(--radius-md)]",
        "border border-charcoal-200 bg-charcoal-100",
        "select-none"
      )}
    >
      <span className="font-body text-sm text-charcoal-400 tracking-wide">
        Image {index + 1}
      </span>
    </div>
  );
}

export function ImageGallery({
  images,
  columns = 3,
  className,
}: ImageGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const isLightboxOpen = lightboxIndex !== null;

  /* ── Keyboard navigation ── */
  const handlePrev = useCallback(() => {
    setLightboxIndex((i) => (i !== null ? (i - 1 + images.length) % images.length : null));
  }, [images.length]);

  const handleNext = useCallback(() => {
    setLightboxIndex((i) => (i !== null ? (i + 1) % images.length : null));
  }, [images.length]);

  const handleClose = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  useEffect(() => {
    if (!isLightboxOpen) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    }

    // Prevent body scroll while lightbox is open
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isLightboxOpen, handleClose, handlePrev, handleNext]);

  /* ── If no images are provided, show placeholders ── */
  const showPlaceholders = images.length === 0;
  const placeholderCount = columns === 2 ? 4 : 6;

  return (
    <>
      {/* ── Grid ── */}
      <div
        className={cn(
          "grid gap-3",
          columns === 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
          className
        )}
      >
        {showPlaceholders
          ? Array.from({ length: placeholderCount }).map((_, i) => (
              <PlaceholderCard key={i} index={i} />
            ))
          : images.map((image, index) => (
              <button
                key={`${image.src}-${index}`}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className={cn(
                  "group relative overflow-hidden cursor-pointer",
                  "aspect-[4/3] rounded-[var(--radius-md)]",
                  "border border-charcoal-200 shadow-card",
                  "transition-shadow duration-300",
                  "hover:shadow-elevated",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
                )}
                aria-label={`View ${image.alt}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  sizes={
                    columns === 2
                      ? "(max-width: 640px) 100vw, 50vw"
                      : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  }
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-noir/0 transition-colors duration-300 group-hover:bg-noir/20">
                  <Maximize2 className="h-5 w-5 text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
              </button>
            ))}
      </div>

      {/* ── Lightbox Overlay ── */}
      {isLightboxOpen && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-noir/90 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          {/* Backdrop close */}
          <button
            type="button"
            onClick={handleClose}
            className="absolute inset-0 cursor-default"
            aria-label="Close lightbox"
            tabIndex={-1}
          />

          {/* Close button */}
          <button
            type="button"
            onClick={handleClose}
            className={cn(
              "absolute top-5 right-5 z-10",
              "flex items-center justify-center",
              "h-10 w-10 rounded-[var(--radius-md)]",
              "bg-charcoal-900/80 text-ivory border border-charcoal-700",
              "transition-colors duration-200",
              "hover:bg-charcoal-800 hover:border-charcoal-500",
              "cursor-pointer"
            )}
            aria-label="Close lightbox"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Navigation — Previous */}
          {images.length > 1 && (
            <button
              type="button"
              onClick={handlePrev}
              className={cn(
                "absolute left-4 z-10",
                "flex items-center justify-center",
                "h-10 w-10 rounded-[var(--radius-md)]",
                "bg-charcoal-900/80 text-ivory border border-charcoal-700",
                "transition-colors duration-200",
                "hover:bg-charcoal-800 hover:border-charcoal-500",
                "cursor-pointer"
              )}
              aria-label="Previous image"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}

          {/* Navigation — Next */}
          {images.length > 1 && (
            <button
              type="button"
              onClick={handleNext}
              className={cn(
                "absolute right-4 z-10",
                "flex items-center justify-center",
                "h-10 w-10 rounded-[var(--radius-md)]",
                "bg-charcoal-900/80 text-ivory border border-charcoal-700",
                "transition-colors duration-200",
                "hover:bg-charcoal-800 hover:border-charcoal-500",
                "cursor-pointer"
              )}
              aria-label="Next image"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          )}

          {/* Active image */}
          <div className="relative z-[5] max-h-[85vh] max-w-[90vw]">
            <Image
              src={images[lightboxIndex].src}
              alt={images[lightboxIndex].alt}
              width={1400}
              height={900}
              className="max-h-[85vh] w-auto rounded-[var(--radius-md)] object-contain shadow-modal"
              sizes="90vw"
              priority
            />

            {/* Caption */}
            {images[lightboxIndex].alt && (
              <p className="mt-3 text-center font-body text-sm text-charcoal-300 tracking-wide">
                {images[lightboxIndex].alt}
              </p>
            )}

            {/* Counter */}
            {images.length > 1 && (
              <p className="mt-1 text-center font-body text-xs text-charcoal-500 tabular-nums">
                {lightboxIndex + 1} / {images.length}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
