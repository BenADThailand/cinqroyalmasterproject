"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";

interface ParallaxImageProps {
  /** Image source URL */
  src: string;
  /** Alt text for accessibility */
  alt: string;
  /** Additional class names for the outer container */
  className?: string;
  /** Container height (CSS value). Defaults to "400px" */
  height?: string;
}

export function ParallaxImage({
  src,
  alt,
  className,
  height = "400px",
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let ticking = false;

    function onScroll() {
      if (ticking) return;
      ticking = true;

      requestAnimationFrame(() => {
        if (!container) {
          ticking = false;
          return;
        }

        const rect = container.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        // Only compute when the element is within the viewport
        if (rect.bottom > 0 && rect.top < windowHeight) {
          // Normalised progress: 0 when element enters bottom, 1 when it exits top
          const progress = 1 - (rect.bottom / (windowHeight + rect.height));
          // Subtle parallax — shift image by up to 60px
          setOffset(progress * 60);
        }

        ticking = false;
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    // Run once on mount to set initial position
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative overflow-hidden rounded-[var(--radius-md)]",
        "border border-charcoal-200",
        className
      )}
      style={{ height }}
    >
      <div
        className="absolute inset-0 will-change-transform"
        style={{
          transform: `translateY(${offset - 30}px)`,
          /* Slightly taller than container to allow parallax travel */
          top: "-30px",
          bottom: "-30px",
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 60vw"
        />
      </div>
    </div>
  );
}
