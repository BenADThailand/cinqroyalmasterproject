"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

interface UseParallaxOptions {
  speed?: number;
  disabled?: boolean;
}

export function useParallax({ speed = 0.3, disabled = false }: UseParallaxOptions = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const rafId = useRef<number>(0);

  useEffect(() => {
    if (disabled) return;
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    function onScroll() {
      if (rafId.current) cancelAnimationFrame(rafId.current);
      rafId.current = requestAnimationFrame(() => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const windowH = window.innerHeight;
        if (rect.bottom < 0 || rect.top > windowH) return;
        const center = rect.top + rect.height / 2;
        const fromCenter = center - windowH / 2;
        setOffset(fromCenter * speed);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [speed, disabled]);

  const style: CSSProperties = disabled
    ? {}
    : { transform: `translateY(${offset}px)`, willChange: "transform" };

  return { ref, style };
}
