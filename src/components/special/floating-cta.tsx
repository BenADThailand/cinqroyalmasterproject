"use client";

import { useEffect, useState } from "react";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/cn";

interface FloatingCtaProps {
  title: string;
  slug: string;
}

export function FloatingCta({ title, slug }: FloatingCtaProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > window.innerHeight * 0.8);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed bottom-0 inset-x-0 z-40",
        "bg-noir/95 backdrop-blur-md border-t border-charcoal-800",
        "transition-transform duration-400 ease-[var(--ease-cinq,cubic-bezier(0.16,1,0.3,1))]",
        visible ? "translate-y-0" : "translate-y-full"
      )}
    >
      <div className="mx-auto max-w-5xl flex items-center justify-between px-6 py-3 lg:px-16">
        <p className="font-heading text-sm text-ivory truncate mr-4 hidden sm:block">
          {title}
        </p>
        <div className="flex items-center gap-3 ml-auto">
          <Link
            href={`/portal/residences/${slug}/viewing`}
            className="inline-flex items-center justify-center h-9 px-5 bg-gold-500 text-noir text-xs tracking-widest uppercase font-medium rounded-sm hover:bg-gold-400 transition-colors btn-shimmer"
          >
            Request Viewing
          </Link>
          <Link
            href={`/portal/residences/${slug}/customize`}
            className="inline-flex items-center justify-center h-9 px-5 border border-charcoal-600 text-charcoal-300 text-xs tracking-widest uppercase font-medium rounded-sm hover:border-gold-500 hover:text-gold-500 transition-colors"
          >
            Customize
          </Link>
        </div>
      </div>
    </div>
  );
}
