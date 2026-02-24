"use client";

import { useState, useEffect, useCallback } from "react";
import { cn } from "@/lib/cn";

interface CollectionNavProps {
  totalUnits: number;
  containerRef: React.RefObject<HTMLDivElement | null>;
}

export function CollectionNav({ totalUnits, containerRef }: CollectionNavProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Track current section via IntersectionObserver
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const sections = container.querySelectorAll("[data-residence-index]");
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.residenceIndex);
            if (!isNaN(idx)) setCurrentIndex(idx);
          }
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [containerRef, totalUnits]);

  const scrollTo = useCallback(
    (index: number) => {
      const container = containerRef.current;
      if (!container) return;
      const section = container.querySelector(`[data-residence-index="${index}"]`);
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    [containerRef]
  );

  return (
    <nav
      className="fixed right-4 top-1/2 z-40 -translate-y-1/2 hidden lg:flex flex-col gap-2"
      aria-label="Residence navigation"
    >
      {Array.from({ length: totalUnits }).map((_, i) => (
        <button
          key={i}
          type="button"
          onClick={() => scrollTo(i)}
          className={cn(
            "h-1.5 w-1.5 rounded-full transition-all duration-300 cursor-pointer",
            i === currentIndex
              ? "bg-gold-500 scale-150"
              : "bg-charcoal-400 hover:bg-charcoal-300"
          )}
          aria-label={`Go to residence ${i + 1}`}
          aria-current={i === currentIndex ? "true" : undefined}
        />
      ))}
    </nav>
  );
}
