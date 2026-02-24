"use client";

import * as React from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

/* ─── Types ─── */

interface LightboxImage {
  src: string;
  alt: string;
}

interface LightboxProps {
  /** Array of images to display */
  images: LightboxImage[];
  /** Starting image index */
  initialIndex?: number;
  /** Controlled open state */
  open: boolean;
  /** Called when the lightbox should close */
  onClose: () => void;
}

/* ─── Component ─── */

function Lightbox({ images, initialIndex = 0, open, onClose }: LightboxProps) {
  const [index, setIndex] = React.useState(initialIndex);

  /* Reset index when lightbox opens or initialIndex changes */
  React.useEffect(() => {
    if (open) {
      setIndex(initialIndex);
    }
  }, [open, initialIndex]);

  /* Keyboard navigation */
  React.useEffect(() => {
    if (!open) return;

    function handleKeyDown(e: KeyboardEvent) {
      switch (e.key) {
        case "Escape":
          onClose();
          break;
        case "ArrowLeft":
          setIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
          break;
        case "ArrowRight":
          setIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
          break;
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, images.length, onClose]);

  /* Lock body scroll when open */
  React.useEffect(() => {
    if (open) {
      const original = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = original;
      };
    }
  }, [open]);

  if (!open || images.length === 0) return null;

  const current = images[index];
  const hasMultiple = images.length > 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image lightbox"
      className={cn(
        "fixed inset-0 z-[100]",
        "flex items-center justify-center",
        "bg-noir/90",
        "animate-in fade-in-0 duration-200"
      )}
    >
      {/* Backdrop click to close */}
      <div
        className="absolute inset-0"
        onClick={onClose}
        aria-hidden
      />

      {/* Close button */}
      <button
        onClick={onClose}
        className={cn(
          "absolute top-4 right-4 z-10",
          "inline-flex items-center justify-center",
          "size-10 rounded-[var(--radius-sm)]",
          "bg-white/10 text-white/80 backdrop-blur-sm",
          "hover:bg-white/20 hover:text-white",
          "transition-colors duration-150",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
        )}
        aria-label="Close lightbox"
      >
        <X className="size-5" />
      </button>

      {/* Previous button */}
      {hasMultiple && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
          }}
          className={cn(
            "absolute left-4 top-1/2 -translate-y-1/2 z-10",
            "inline-flex items-center justify-center",
            "size-10 rounded-[var(--radius-sm)]",
            "bg-white/10 text-white/80 backdrop-blur-sm",
            "hover:bg-white/20 hover:text-white",
            "transition-colors duration-150",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
          )}
          aria-label="Previous image"
        >
          <ChevronLeft className="size-5" />
        </button>
      )}

      {/* Image */}
      <div className="relative z-10 flex max-h-[85vh] max-w-[90vw] items-center justify-center">
        <img
          src={current.src}
          alt={current.alt}
          className={cn(
            "max-h-[85vh] max-w-[90vw] object-contain",
            "rounded-[var(--radius-sm)]",
            "select-none"
          )}
          draggable={false}
        />
      </div>

      {/* Next button */}
      {hasMultiple && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
          }}
          className={cn(
            "absolute right-4 top-1/2 -translate-y-1/2 z-10",
            "inline-flex items-center justify-center",
            "size-10 rounded-[var(--radius-sm)]",
            "bg-white/10 text-white/80 backdrop-blur-sm",
            "hover:bg-white/20 hover:text-white",
            "transition-colors duration-150",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
          )}
          aria-label="Next image"
        >
          <ChevronRight className="size-5" />
        </button>
      )}

      {/* Counter */}
      {hasMultiple && (
        <div
          className={cn(
            "absolute bottom-4 left-1/2 -translate-x-1/2 z-10",
            "px-3 py-1.5 rounded-[var(--radius-md)]",
            "bg-white/10 backdrop-blur-sm",
            "text-xs text-white/70 font-body tracking-wide"
          )}
        >
          {index + 1} / {images.length}
        </div>
      )}
    </div>
  );
}

Lightbox.displayName = "Lightbox";

export { Lightbox };
export type { LightboxProps, LightboxImage };
