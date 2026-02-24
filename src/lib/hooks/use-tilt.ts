"use client";

import { useRef, useCallback, useState, type CSSProperties } from "react";

interface UseTiltOptions {
  maxDeg?: number;
  perspective?: number;
}

export function useTilt({ maxDeg = 4, perspective = 1000 }: UseTiltOptions = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<CSSProperties>({
    transition: "transform 300ms var(--ease-cinq, cubic-bezier(0.16, 1, 0.3, 1))",
  });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = ref.current;
      if (!el) return;

      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotateX = (0.5 - y) * maxDeg * 2;
      const rotateY = (x - 0.5) * maxDeg * 2;

      setStyle({
        transform: `perspective(${perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transition: "transform 100ms ease-out",
      });
    },
    [maxDeg, perspective]
  );

  const handleMouseLeave = useCallback(() => {
    setStyle({
      transform: `perspective(${perspective}px) rotateX(0deg) rotateY(0deg)`,
      transition: "transform 300ms var(--ease-cinq, cubic-bezier(0.16, 1, 0.3, 1))",
    });
  }, [perspective]);

  return {
    ref,
    style,
    handlers: {
      onMouseMove: handleMouseMove,
      onMouseLeave: handleMouseLeave,
    },
  };
}
