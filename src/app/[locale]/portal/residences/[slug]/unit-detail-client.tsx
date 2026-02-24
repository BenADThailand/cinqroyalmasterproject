"use client";

import { useState } from "react";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { Maximize, Play, X } from "lucide-react";
import { ScrollReveal } from "@/components/animation/scroll-reveal";
import { StaggerChildren } from "@/components/animation/stagger-children";
import { ImageGallery } from "@/components/media/image-gallery";
import { YouTubeTrackedPlayer } from "@/components/media/youtube-tracked-player";
import { FloatingCta } from "@/components/special/floating-cta";
import { HeadlineBand } from "@/components/special/headline-band";

interface UnitData {
  id: string;
  slug: string;
  titleEn: string;
  descriptionEn: string;
  storyEn: string | null;
  status: string;
  unitNumber: number;
  videoPlaybackId?: string | null;
  posterImage?: string | null;
}

interface SellingPointData {
  themeEn: string;
  headlineEn: string;
}

export function UnitDetailClient({
  unit,
  sellingPoint,
}: {
  unit: UnitData;
  sellingPoint: SellingPointData | null;
}) {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <div>
      {/* ── 1. Full-Bleed Hero (100vh) ── */}
      <section className="relative h-screen flex items-end overflow-hidden">
        {isVideoOpen ? (
          <>
            {/* Inline YouTube video with tracking */}
            <div className="absolute inset-0 bg-noir">
              <YouTubeTrackedPlayer
                videoId={unit.videoPlaybackId!}
                unitId={unit.id}
                title={unit.titleEn}
                className="absolute inset-0 h-full w-full"
              />
            </div>
            {/* Close button */}
            <button
              type="button"
              onClick={() => setIsVideoOpen(false)}
              className="absolute top-6 right-6 z-20 flex items-center justify-center h-10 w-10 rounded-full bg-noir/60 border border-ivory/20 text-ivory/80 hover:text-ivory hover:bg-noir/80 backdrop-blur-sm transition-all duration-200 cursor-pointer"
              aria-label="Close video"
            >
              <X className="size-5" />
            </button>
          </>
        ) : (
          <>
            {/* Background photo: prefer posterImage, fallback to YouTube thumbnail */}
            {unit.posterImage ? (
              <Image
                src={unit.posterImage}
                alt={unit.titleEn}
                fill
                className="object-cover animate-slow-zoom origin-center"
                sizes="100vw"
                priority
              />
            ) : unit.videoPlaybackId ? (
              <Image
                src={`https://img.youtube.com/vi/${unit.videoPlaybackId}/maxresdefault.jpg`}
                alt={unit.titleEn}
                fill
                className="object-cover animate-slow-zoom origin-center"
                sizes="100vw"
                priority
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-charcoal-900 via-noir to-charcoal-800 animate-slow-zoom origin-center" aria-hidden="true" />
            )}
            {/* Scrim overlays */}
            <div className="absolute inset-0 bg-noir/40" aria-hidden="true" />
            <div className="absolute inset-0 bg-gradient-to-t from-noir via-noir/40 to-transparent" aria-hidden="true" />

            {/* Video play button */}
            <button
              type="button"
              onClick={() => setIsVideoOpen(true)}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center h-20 w-20 rounded-full border-2 border-ivory/30 bg-noir/40 backdrop-blur-sm text-ivory hover:border-gold-500 hover:bg-noir/60 transition-all duration-300 cursor-pointer"
              aria-label="Play video"
            >
              <Play className="size-8 ml-1" />
            </button>

            {/* Title at bottom left */}
            <div className="relative z-10 px-6 pb-16 lg:px-16 lg:pb-20">
              <StaggerChildren interval={150} animation="fade-up" className="space-y-3">
                <p className="text-gold-500 tracking-[0.2em] uppercase text-xs font-body">
                  Residence {unit.unitNumber} of 18
                </p>
                <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-ivory leading-tight">
                  {unit.titleEn}
                </h1>
              </StaggerChildren>
            </div>
          </>
        )}
      </section>

      {/* ── Headline Band ── */}
      {sellingPoint && (
        <HeadlineBand
          theme={sellingPoint.themeEn}
          headline={sellingPoint.headlineEn}
        />
      )}

      {/* ── 2. Story Section ── */}
      <section className="py-20 bg-ivory">
        <div className="mx-auto max-w-3xl px-6 lg:px-16">
          <ScrollReveal animation="fade-up">
            <div className="h-px w-16 bg-gold-500 mb-10" />
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={100}>
            <h2 className="font-heading text-2xl md:text-3xl font-semibold text-noir mb-8">
              The Story
            </h2>
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={200}>
            <p className="font-body text-base leading-[1.85] text-charcoal-600 mb-10">
              {unit.storyEn || unit.descriptionEn}
            </p>
          </ScrollReveal>

          {/* Pull quote */}
          <ScrollReveal animation="fade-in" delay={300}>
            <blockquote className="border-l-2 border-gold-500 pl-8 my-12">
              <p className="font-heading text-xl md:text-2xl italic text-charcoal-700 leading-relaxed">
                &ldquo;Where architecture meets the landscape in harmony.&rdquo;
              </p>
            </blockquote>
          </ScrollReveal>
        </div>
      </section>

      {/* ── 3. Gallery ── */}
      <section className="py-20 bg-ivory">
        <div className="mx-auto max-w-6xl px-6 lg:px-16">
          <ScrollReveal animation="fade-up">
            <h2 className="font-heading text-2xl font-semibold text-noir mb-8">Gallery</h2>
          </ScrollReveal>
          <ScrollReveal animation="scale-in">
            <ImageGallery images={[]} columns={3} />
          </ScrollReveal>
        </div>
      </section>

      {/* ── 5. Floor Plan ── */}
      <section className="py-20 bg-pearl">
        <div className="mx-auto max-w-6xl px-6 lg:px-16">
          <ScrollReveal animation="fade-up">
            <h2 className="font-heading text-2xl font-semibold text-noir mb-8">Floor Plan</h2>
          </ScrollReveal>
          <ScrollReveal animation="scale-in">
            <div className="flex items-center justify-center rounded-sm border border-charcoal-200 bg-charcoal-100 py-24 shadow-card">
              <div className="text-center">
                <Maximize className="mx-auto size-10 text-charcoal-300" aria-hidden="true" />
                <p className="mt-3 font-body text-sm text-charcoal-400 tracking-wide">
                  Floor plan available upon request
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── 6. Floating CTA ── */}
      <FloatingCta title={unit.titleEn} slug={unit.slug} />

    </div>
  );
}
