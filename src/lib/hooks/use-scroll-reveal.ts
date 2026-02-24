"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface UseScrollRevealOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
}

const observerMap = new Map<string, IntersectionObserver>();
const callbackMap = new WeakMap<Element, (entry: IntersectionObserverEntry) => void>();

function getObserver(options: Required<Omit<UseScrollRevealOptions, "triggerOnce">>): IntersectionObserver {
  const key = `${options.threshold}_${options.rootMargin}`;
  if (observerMap.has(key)) return observerMap.get(key)!;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const cb = callbackMap.get(entry.target);
        if (cb) cb(entry);
      });
    },
    { threshold: options.threshold, rootMargin: options.rootMargin }
  );

  observerMap.set(key, observer);
  return observer;
}

export function useScrollReveal({
  threshold = 0.15,
  rootMargin = "0px",
  triggerOnce = true,
}: UseScrollRevealOptions = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const hasTriggered = useRef(false);

  const handleIntersection = useCallback(
    (entry: IntersectionObserverEntry) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        if (triggerOnce) hasTriggered.current = true;
      } else if (!triggerOnce) {
        setIsVisible(false);
      }
    },
    [triggerOnce]
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || hasTriggered.current) return;

    const observer = getObserver({ threshold, rootMargin });
    callbackMap.set(el, handleIntersection);
    observer.observe(el);

    return () => {
      observer.unobserve(el);
      callbackMap.delete(el);
    };
  }, [threshold, rootMargin, handleIntersection]);

  return { ref, isVisible };
}
