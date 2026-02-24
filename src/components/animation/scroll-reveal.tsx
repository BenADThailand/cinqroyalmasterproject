"use client";

import { useScrollReveal } from "@/lib/hooks/use-scroll-reveal";
import { cn } from "@/lib/cn";

type Animation = "fade-up" | "fade-in" | "slide-left" | "slide-right" | "scale-in" | "blur-in";

interface ScrollRevealProps {
  animation?: Animation;
  delay?: number;
  threshold?: number;
  className?: string;
  children: React.ReactNode;
}

export function ScrollReveal({
  animation = "fade-up",
  delay = 0,
  threshold = 0.15,
  className,
  children,
}: ScrollRevealProps) {
  const { ref, isVisible } = useScrollReveal({ threshold });

  return (
    <div
      ref={ref}
      data-scroll-reveal={animation}
      data-visible={isVisible}
      className={cn(className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
