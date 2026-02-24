"use client";

import Image from "next/image";
import { Link } from "@/i18n/routing";
import { Maximize } from "lucide-react";
import { ScrollReveal } from "@/components/animation/scroll-reveal";
import { StaggerChildren } from "@/components/animation/stagger-children";
import { cn } from "@/lib/cn";

interface ResidenceSectionProps {
  title: string;
  description: string;
  story: string;
  slug: string;
  status: string;
  imageUrl?: string;
  themeEn?: string;
  headlineEn?: string;
  index: number;
}

export function ResidenceSection({
  title,
  description,
  story,
  slug,
  status,
  imageUrl,
  themeEn,
  headlineEn,
  index,
}: ResidenceSectionProps) {
  const isEven = index % 2 === 1;

  return (
    <section className="min-h-screen flex items-center snap-start snap-always">
      <div className={cn(
        "w-full grid lg:grid-cols-2 gap-0",
        isEven && "lg:[direction:rtl]"
      )}>
        {/* Image side — 55% on desktop */}
        <div className="relative h-[50vh] lg:h-screen overflow-hidden bg-charcoal-100">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-charcoal-100 to-charcoal-200">
              <Maximize className="size-12 text-charcoal-300" aria-hidden="true" />
            </div>
          )}
          {/* Dark gradient for text readability on mobile */}
          <div className="absolute inset-0 bg-gradient-to-t from-noir/30 to-transparent lg:hidden" aria-hidden="true" />
        </div>

        {/* Text side — 45% on desktop */}
        <div className={cn(
          "flex items-center",
          "px-6 py-12 lg:px-16 lg:py-20",
          "bg-ivory",
          isEven && "lg:[direction:ltr]"
        )}>
          <StaggerChildren interval={100} animation="fade-up" className="max-w-md space-y-5">
            {/* Overline */}
            <p className="text-gold-500 tracking-[0.2em] uppercase text-xs font-body">
              Residence {index + 1} of 18
              {status === "AVAILABLE" && (
                <span className="ml-3 text-gold-600">&middot; Available</span>
              )}
            </p>

            {/* Title */}
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-noir leading-tight">
              {title}
            </h2>

            {/* Theme tagline */}
            {themeEn && (
              <p className="text-gold-600 tracking-[0.15em] uppercase text-[11px] font-body -mt-1">
                {themeEn}
              </p>
            )}

            {/* Gold separator */}
            <div className="h-px w-12 bg-gold-500" />

            {/* Story excerpt */}
            <p className="text-charcoal-500 leading-relaxed line-clamp-4">
              {headlineEn || story || description}
            </p>

            {/* CTA */}
            <div className="pt-4">
              <Link
                href={`/portal/residences/${slug}`}
                className="inline-block border border-gold-500 text-gold-600 px-8 py-3 text-sm tracking-widest uppercase hover:bg-gold-500 hover:text-noir transition-colors rounded-sm"
              >
                Explore Story
              </Link>
            </div>
          </StaggerChildren>
        </div>
      </div>
    </section>
  );
}
