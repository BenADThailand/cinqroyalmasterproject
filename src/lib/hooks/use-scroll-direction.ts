"use client";

import { useEffect, useState, useRef } from "react";

type ScrollDirection = "up" | "down" | null;

export function useScrollDirection(threshold = 10) {
  const [direction, setDirection] = useState<ScrollDirection>(null);
  const [isAtTop, setIsAtTop] = useState(true);
  const lastY = useRef(0);

  useEffect(() => {
    let rafId = 0;

    function onScroll() {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const y = window.scrollY;
        setIsAtTop(y < 10);
        const diff = y - lastY.current;
        if (Math.abs(diff) > threshold) {
          setDirection(diff > 0 ? "down" : "up");
          lastY.current = y;
        }
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [threshold]);

  return { direction, isAtTop };
}
