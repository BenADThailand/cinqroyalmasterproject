"use client";

import { useScrollReveal } from "@/lib/hooks/use-scroll-reveal";
import { useCounterAnimation } from "@/lib/hooks/use-counter-animation";
import { cn } from "@/lib/cn";

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}

export function AnimatedCounter({
  target,
  suffix = "",
  prefix = "",
  duration = 2000,
  className,
}: AnimatedCounterProps) {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.3 });
  const value = useCounterAnimation({ target, duration, isVisible });

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}
