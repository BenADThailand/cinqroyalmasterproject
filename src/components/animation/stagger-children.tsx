"use client";

import React from "react";
import { useScrollReveal } from "@/lib/hooks/use-scroll-reveal";
import { cn } from "@/lib/cn";

interface StaggerChildrenProps {
  interval?: number;
  animation?: string;
  threshold?: number;
  className?: string;
  children: React.ReactNode;
}

export function StaggerChildren({
  interval = 80,
  animation = "fade-up",
  threshold = 0.1,
  className,
  children,
}: StaggerChildrenProps) {
  const { ref, isVisible } = useScrollReveal({ threshold });

  return (
    <div ref={ref} className={cn(className)}>
      {React.Children.map(children, (child, i) => (
        <div
          data-scroll-reveal={animation}
          data-visible={isVisible}
          style={{ transitionDelay: `${i * interval}ms` }}
        >
          {child}
        </div>
      ))}
    </div>
  );
}
