"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/cn";

interface EventCountdownProps {
  targetDate: string;
  className?: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calcTimeLeft(target: string): TimeLeft {
  const diff = Math.max(0, new Date(target).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function EventCountdown({ targetDate, className }: EventCountdownProps) {
  const [time, setTime] = useState<TimeLeft>(calcTimeLeft(targetDate));

  useEffect(() => {
    const id = setInterval(() => {
      setTime(calcTimeLeft(targetDate));
    }, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  const units = [
    { label: "Days", value: time.days },
    { label: "Hours", value: time.hours },
    { label: "Minutes", value: time.minutes },
    { label: "Seconds", value: time.seconds },
  ];

  return (
    <div className={cn("flex items-center gap-3", className)}>
      {units.map((u) => (
        <div
          key={u.label}
          className="flex flex-col items-center rounded-sm border border-gold-500/30 bg-noir/50 backdrop-blur-sm px-4 py-3 min-w-[70px]"
        >
          <span className="font-heading text-2xl md:text-3xl text-gold-500 tabular-nums leading-none">
            {String(u.value).padStart(2, "0")}
          </span>
          <span className="font-body text-[10px] uppercase tracking-wider text-charcoal-400 mt-1">
            {u.label}
          </span>
        </div>
      ))}
    </div>
  );
}
